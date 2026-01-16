import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '@/lib/format';

export type ProductCardProps = {
  id: string;
  name: string;
  slug: string;
  price: number;
  discount: number;
  images: string[];
  brand: string;
  rating: number;
};

export function ProductCard({ name, slug, price, discount, images, brand, rating }: ProductCardProps) {
  const finalPrice = Math.round(price * (1 - discount / 100));
  return (
    <Link href={`/product/${slug}`} className="group rounded-2xl border border-slate-200 bg-white">
      <div className="relative aspect-square overflow-hidden rounded-2xl">
        <Image
          src={images[0]}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-2 p-4">
        <p className="text-xs uppercase tracking-wide text-slate-400">{brand}</p>
        <h3 className="text-sm font-semibold text-slate-900">{name}</h3>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-900">{formatPrice(finalPrice)}</p>
            {discount > 0 && (
              <p className="text-xs text-slate-400 line-through">{formatPrice(price)}</p>
            )}
          </div>
          <span className="text-xs text-amber-500">★ {rating.toFixed(1)}</span>
        </div>
      </div>
    </Link>
  );
}
