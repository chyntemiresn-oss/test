import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { productQuerySchema } from '@/lib/validation';
import { ProductCard } from '@/components/product-card';

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const query = productQuerySchema.parse(searchParams);
  const take = 9;
  const skip = (query.page - 1) * take;

  const where = {
    AND: [
      query.q ? { name: { contains: query.q, mode: 'insensitive' as const } } : {},
      query.category ? { category: { slug: query.category } } : {},
      query.brand ? { brand: { slug: query.brand } } : {},
      query.minPrice ? { price: { gte: query.minPrice } } : {},
      query.maxPrice ? { price: { lte: query.maxPrice } } : {},
      query.inStock ? { stock: { gt: 0 } } : {},
    ],
  };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      take,
      skip,
      include: { brand: true, reviews: true },
      orderBy:
        query.sort === 'price_asc'
          ? { price: 'asc' }
          : query.sort === 'price_desc'
          ? { price: 'desc' }
          : query.sort === 'new'
          ? { createdAt: 'desc' }
          : { reviews: { _count: 'desc' } },
    }),
    prisma.product.count({ where }),
  ]);

  const totalPages = Math.ceil(total / take);

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Каталог</h1>
          <p className="text-sm text-slate-500">Найдено товаров: {total}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          {['popular', 'price_asc', 'price_desc', 'new'].map((sort) => (
            <Link
              key={sort}
              href={`/catalog?sort=${sort}`}
              className={`rounded-full border px-4 py-2 ${
                query.sort === sort ? 'border-brand-600 text-brand-600' : 'border-slate-200'
              }`}
            >
              {sort === 'popular'
                ? 'Популярные'
                : sort === 'price_asc'
                ? 'Цена ↑'
                : sort === 'price_desc'
                ? 'Цена ↓'
                : 'Новинки'}
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 text-sm">
          <h2 className="text-base font-semibold">Фильтры</h2>
          <div className="space-y-1">
            <p className="text-xs uppercase text-slate-400">Категории</p>
            <Link href="/catalog?category=sneakers" className="block text-slate-600">
              Кроссовки
            </Link>
            <Link href="/catalog?category=bags" className="block text-slate-600">
              Сумки
            </Link>
            <Link href="/catalog?category=accessories" className="block text-slate-600">
              Аксессуары
            </Link>
          </div>
          <div className="space-y-1">
            <p className="text-xs uppercase text-slate-400">Бренды</p>
            <Link href="/catalog?brand=urban-step" className="block text-slate-600">
              Urban Step
            </Link>
            <Link href="/catalog?brand=nova-bag" className="block text-slate-600">
              Nova Bag
            </Link>
            <Link href="/catalog?brand=pulse-gear" className="block text-slate-600">
              Pulse Gear
            </Link>
          </div>
          <div className="space-y-1">
            <p className="text-xs uppercase text-slate-400">Наличие</p>
            <Link href="/catalog?inStock=true" className="block text-slate-600">
              В наличии
            </Link>
          </div>
        </aside>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-slate-500">
              Товары не найдены. Попробуйте изменить фильтры.
            </div>
          ) : (
            products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                slug={product.slug}
                price={product.price}
                discount={product.discount}
                images={product.images}
                brand={product.brand.name}
                rating={
                  product.reviews.length
                    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) /
                      product.reviews.length
                    : 4.7
                }
              />
            ))
          )}
        </div>
      </div>

      <div className="flex justify-center gap-2 text-sm">
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
          <Link
            key={page}
            href={`/catalog?page=${page}`}
            className={`rounded-full border px-3 py-1 ${
              page === query.page ? 'border-brand-600 text-brand-600' : 'border-slate-200'
            }`}
          >
            {page}
          </Link>
        ))}
      </div>
    </div>
  );
}
