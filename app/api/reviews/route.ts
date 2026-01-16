import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { reviewSchema } from '@/lib/validation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function POST(request: Request) {
  const payload = await request.json();
  const data = reviewSchema.parse(payload);

  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Требуется авторизация' }, { status: 401 });
  }

  const orderItem = await prisma.orderItem.findFirst({
    where: { productId: data.productId, order: { userId: session.user.id } },
    include: { order: true },
  });

  if (!orderItem) {
    return NextResponse.json({ error: 'Товар не был куплен' }, { status: 403 });
  }

  const review = await prisma.review.create({
    data: {
      productId: data.productId,
      rating: data.rating,
      comment: data.comment,
      userId: session.user.id,
    },
  });

  return NextResponse.json(review);
}
