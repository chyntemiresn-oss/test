import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { checkoutSchema } from '@/lib/validation';
import { rateLimit } from '@/lib/rate-limit';
import { sendOrderEmail } from '@/lib/email';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? 'local';
  const limit = rateLimit(`checkout-${ip}`, 5, 60_000);
  if (!limit.ok) {
    return NextResponse.json({ error: 'Слишком много запросов' }, { status: 429 });
  }

  const payload = await request.json();
  const data = checkoutSchema.parse(payload);

  const products = await prisma.product.findMany({
    where: { id: { in: data.items.map((item) => item.productId) } },
  });

  if (products.length !== data.items.length) {
    return NextResponse.json({ error: 'Некоторые товары не найдены' }, { status: 400 });
  }

  const total = data.items.reduce((acc, item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) {
      return acc;
    }
    return acc + item.quantity * Math.round(product.price * (1 - product.discount / 100));
  }, 0);

  const session = await getServerSession(authOptions);

  const guestUser = await prisma.user.upsert({
    where: { email: session?.user?.email ?? 'guest@example.com' },
    update: {},
    create: { email: session?.user?.email ?? 'guest@example.com', name: session?.user?.name ?? 'Гость' },
  });

  const order = await prisma.order.create({
    data: {
      userId: guestUser.id,
      status: 'PENDING',
      total,
      shippingCity: data.shippingCity,
      shippingLine1: data.shippingLine1,
      shippingLine2: data.shippingLine2,
      shippingZip: data.shippingZip,
      shippingName: data.shippingName,
      items: {
        create: data.items.map((item) => {
          const product = products.find((p) => p.id === item.productId);
          return {
            productId: item.productId,
            quantity: item.quantity,
            price: product ? Math.round(product.price * (1 - product.discount / 100)) : 0,
          };
        }),
      },
    },
  });

  await sendOrderEmail(
    session?.user?.email ?? 'client@example.com',
    'Подтверждение заказа',
    `<p>Спасибо за заказ! Номер заказа: ${order.id}</p>`
  );

  return NextResponse.json({ orderId: order.id });
}
