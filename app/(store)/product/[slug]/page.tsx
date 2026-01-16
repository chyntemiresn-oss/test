import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import { formatPrice } from '@/lib/format';
import { AddToCart } from '@/components/add-to-cart';

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: { reviews: { include: { user: true } }, brand: true, category: true },
  });

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-12 text-center">
        <h1 className="text-2xl font-semibold">Товар не найден</h1>
      </div>
    );
  }

  const finalPrice = Math.round(product.price * (1 - product.discount / 100));

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="grid gap-4">
          <div className="relative aspect-square overflow-hidden rounded-3xl">
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.images.map((image) => (
              <div key={image} className="relative aspect-square overflow-hidden rounded-2xl">
                <Image src={image} alt={product.name} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            {product.brand.name} · {product.category.name}
          </p>
          <h1 className="text-3xl font-semibold">{product.name}</h1>
          <p className="text-slate-600">{product.description}</p>
          <div className="flex items-center gap-4">
            <p className="text-2xl font-semibold">{formatPrice(finalPrice)}</p>
            {product.discount > 0 && (
              <p className="text-sm text-slate-400 line-through">{formatPrice(product.price)}</p>
            )}
          </div>
          <AddToCart id={product.id} name={product.name} price={finalPrice} image={product.images[0]} />
          <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
            В наличии: {product.stock} шт. · Доставка за 1-2 дня по Москве
          </div>
        </div>
      </div>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold">Отзывы</h2>
          {product.reviews.length === 0 ? (
            <p className="text-sm text-slate-500">Отзывов пока нет. Станьте первым!</p>
          ) : (
            <div className="space-y-4">
              {product.reviews.map((review) => (
                <div key={review.id} className="rounded-2xl border border-slate-100 p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{review.user.name ?? review.user.email}</span>
                    <span className="text-amber-500">★ {review.rating}</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-semibold">Похожие товары</h2>
          <p className="text-sm text-slate-500">
            Подборка составлена на основе категории и бренда.
          </p>
        </div>
      </section>
    </div>
  );
}
