'use client';

import { useToast } from '@/components/toast-provider';
import { useCartStore } from '@/lib/store';

type AddToCartProps = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export function AddToCart({ id, name, price, image }: AddToCartProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { notify } = useToast();

  const handleAdd = () => {
    addItem({ id, name, price, qty: 1, image });
    notify('Товар добавлен в корзину');
  };

  return (
    <button
      onClick={handleAdd}
      className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white"
    >
      Добавить в корзину
    </button>
  );
}
