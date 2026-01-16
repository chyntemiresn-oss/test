import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/lib/format';

export default async function OrdersPage() {
  const orders = await prisma.order.findMany({
    take: 10,
    orderBy: { createdAt: 'desc' },
    include: { items: { include: { product: true } } },
  });

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-6 py-10">
      <h1 className="text-3xl font-semibold">История заказов</h1>
      {orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-slate-500">
          Пока нет заказов.
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-sm">
                <span>Заказ #{order.id.slice(0, 6)}</span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs">
                  {order.status.toLowerCase()}
                </span>
              </div>
              <div className="mt-3 space-y-2 text-sm text-slate-600">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <span>{item.product.name}</span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between text-sm font-semibold">
                <span>Итого</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
