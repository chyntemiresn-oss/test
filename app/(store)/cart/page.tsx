'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/format';

export default function CartPage() {
  const { items, updateQty, removeItem } = useCartStore();
  const total = items.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-6 py-10">
      <h1 className="text-3xl font-semibold">Корзина</h1>
      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-slate-500">
          Корзина пуста. Перейдите в каталог, чтобы выбрать товары.
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="relative h-24 w-24 overflow-hidden rounded-xl">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-semibold">{item.name}</h3>
                    <p className="text-sm text-slate-500">{formatPrice(item.price)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min={1}
                      value={item.qty}
                      onChange={(event) => updateQty(item.id, Number(event.target.value))}
                      className="w-16 rounded-lg border border-slate-200 px-2 py-1 text-sm"
                    />
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-xs text-rose-500"
                    >
                      Удалить
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="text-lg font-semibold">Итого</h2>
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>Товары</span>
              <span>{formatPrice(total)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>Доставка</span>
              <span>Бесплатно</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-semibold">
              <span>К оплате</span>
              <span>{formatPrice(total)}</span>
            </div>
            <Link
              href="/checkout"
              className="block rounded-full bg-brand-600 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Перейти к оформлению
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
