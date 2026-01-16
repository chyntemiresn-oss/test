'use client';

import { useState } from 'react';
import { useCartStore } from '@/lib/store';
import { formatPrice } from '@/lib/format';
import { useToast } from '@/components/toast-provider';

export default function CheckoutPage() {
  const { items, clear } = useCartStore();
  const total = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const [loading, setLoading] = useState(false);
  const { notify } = useToast();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    const payload = {
      shippingName: formData.get('shippingName'),
      shippingCity: formData.get('shippingCity'),
      shippingLine1: formData.get('shippingLine1'),
      shippingLine2: formData.get('shippingLine2'),
      shippingZip: formData.get('shippingZip'),
      items: items.map((item) => ({ productId: item.id, quantity: item.qty })),
    };

    const response = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      clear();
      notify('Заказ оформлен! Проверьте email для подтверждения.');
    } else {
      notify('Не удалось оформить заказ', 'error');
    }
    setLoading(false);
  };

  return (
    <div className="mx-auto grid max-w-5xl gap-6 px-6 py-10 lg:grid-cols-[2fr_1fr]">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <h1 className="text-3xl font-semibold">Оформление заказа</h1>
          <p className="text-sm text-slate-500">Введите адрес доставки и выберите метод оплаты.</p>
        </div>
        <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4">
          <input
            name="shippingName"
            placeholder="ФИО получателя"
            required
            className="rounded-lg border border-slate-200 px-3 py-2"
          />
          <input
            name="shippingCity"
            placeholder="Город"
            required
            className="rounded-lg border border-slate-200 px-3 py-2"
          />
          <input
            name="shippingLine1"
            placeholder="Улица, дом"
            required
            className="rounded-lg border border-slate-200 px-3 py-2"
          />
          <input
            name="shippingLine2"
            placeholder="Квартира/офис (необязательно)"
            className="rounded-lg border border-slate-200 px-3 py-2"
          />
          <input
            name="shippingZip"
            placeholder="Индекс"
            required
            className="rounded-lg border border-slate-200 px-3 py-2"
          />
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <h2 className="text-lg font-semibold">Оплата</h2>
          <p className="text-sm text-slate-500">
            Stripe (тестовый режим). После отправки заказа мы создадим платежный интент.
          </p>
        </div>
        <button
          type="submit"
          disabled={loading || items.length === 0}
          className="w-full rounded-full bg-brand-600 px-4 py-3 text-sm font-semibold text-white disabled:opacity-50"
        >
          {loading ? 'Создаем заказ...' : 'Подтвердить заказ'}
        </button>
      </form>
      <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4">
        <h2 className="text-lg font-semibold">Ваш заказ</h2>
        {items.length === 0 ? (
          <p className="text-sm text-slate-500">Корзина пуста.</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex items-center justify-between text-sm">
              <span>
                {item.name} × {item.qty}
              </span>
              <span>{formatPrice(item.price * item.qty)}</span>
            </div>
          ))
        )}
        <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-semibold">
          <span>Итого</span>
          <span>{formatPrice(total)}</span>
        </div>
      </aside>
    </div>
  );
}
