import Link from 'next/link';
import { ProductCard } from '@/components/product-card';
import { prisma } from '@/lib/prisma';

export default async function HomePage() {
  const products = await prisma.product.findMany({
    take: 3,
    orderBy: { createdAt: 'desc' },
    include: { brand: true, reviews: true },
  });

  return (
    <div>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Новая коллекция</p>
            <h1 className="text-4xl font-semibold text-slate-900 md:text-5xl">
              Стильный минимализм для города
            </h1>
            <p className="text-base text-slate-600">
              Отобранные кроссовки, сумки и аксессуары. Быстрая доставка, гарантия и безопасные
              платежи.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/catalog"
                className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white"
              >
                Перейти в каталог
              </Link>
              <Link
                href="/catalog?sort=popular"
                className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold"
              >
                Популярные товары
              </Link>
            </div>
          </div>
          <div className="rounded-3xl bg-slate-100 p-6">
            <div className="aspect-[4/3] rounded-2xl bg-[url('https://images.unsplash.com/photo-1521572163474-6864f9cf17ab')] bg-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-6 px-6 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Популярные товары</h2>
          <Link href="/catalog" className="text-sm text-brand-600">
            Смотреть все
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product) => (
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
                  : 4.8
              }
            />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-16 md:grid-cols-3">
        {[
          {
            title: 'Доставка 24/7',
            description: 'Курьерская доставка по Москве и пункты самовывоза по всей России.',
          },
          {
            title: 'Гарантия возврата',
            description: '14 дней на возврат товара, если что-то не подошло.',
          },
          {
            title: 'Безопасные платежи',
            description: 'Stripe тестовый режим, 3D Secure и защита данных клиентов.',
          },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-lg font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm text-slate-500">{item.description}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
