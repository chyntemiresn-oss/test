'use client';

import Link from 'next/link';
import { useCartStore } from '@/lib/store';

const navItems = [
  { href: '/catalog', label: 'Каталог' },
  { href: '/wishlist', label: 'Избранное' },
  { href: '/orders', label: 'Заказы' },
  { href: '/admin', label: 'Админка' },
];

export function SiteHeader() {
  const itemsCount = useCartStore((state) => state.items.reduce((acc, item) => acc + item.qty, 0));

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-semibold">
          Nordic Store
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-slate-900">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/cart"
          className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium"
        >
          Корзина ({itemsCount})
        </Link>
      </div>
    </header>
  );
}
