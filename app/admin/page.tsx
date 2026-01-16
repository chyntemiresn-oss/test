import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/lib/format';

export default async function AdminDashboard() {
  const [ordersCount, revenue] = await Promise.all([
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { total: true } }),
  ]);

  const topProducts = await prisma.product.findMany({
    take: 5,
    include: { orderItems: true },
  });

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-6 py-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Админ-панель</h1>
          <p className="text-sm text-slate-500">Обзор продаж и управление магазином.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/admin/products" className="rounded-full border border-slate-200 px-4 py-2 text-sm">
            Товары
          </Link>
          <Link href="/admin/categories" className="rounded-full border border-slate-200 px-4 py-2 text-sm">
            Категории
          </Link>
          <Link href="/admin/orders" className="rounded-full border border-slate-200 px-4 py-2 text-sm">
            Заказы
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs uppercase text-slate-400">Выручка</p>
          <p className="text-2xl font-semibold">{formatPrice(revenue._sum.total || 0)}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs uppercase text-slate-400">Заказы</p>
          <p className="text-2xl font-semibold">{ordersCount}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs uppercase text-slate-400">Top товары</p>
          <p className="text-2xl font-semibold">{topProducts.length}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-semibold">Топ товары</h2>
        <div className="mt-4 space-y-2 text-sm">
          {topProducts.map((product) => (
            <div key={product.id} className="flex items-center justify-between">
              <span>{product.name}</span>
              <span>{product.orderItems.length} продаж</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
