import { prisma } from '@/lib/prisma';

export default async function AdminCategoriesPage() {
  const [categories, brands] = await Promise.all([
    prisma.category.findMany(),
    prisma.brand.findMany(),
  ]);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-6 py-10">
      <div>
        <h1 className="text-3xl font-semibold">Категории и бренды</h1>
        <p className="text-sm text-slate-500">Управление справочниками магазина.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="text-lg font-semibold">Категории</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((category) => (
              <li key={category.id} className="flex items-center justify-between">
                <span>{category.name}</span>
                <span className="text-slate-400">{category.slug}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="text-lg font-semibold">Бренды</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {brands.map((brand) => (
              <li key={brand.id} className="flex items-center justify-between">
                <span>{brand.name}</span>
                <span className="text-slate-400">{brand.slug}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
