'use client';

import { signIn } from 'next-auth/react';

export default function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col justify-center gap-6 px-6 py-10">
      <div>
        <h1 className="text-3xl font-semibold">Вход</h1>
        <p className="text-sm text-slate-500">Используйте учетные данные или Google.</p>
      </div>
      <form
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6"
        onSubmit={async (event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          await signIn('credentials', {
            email: formData.get('email'),
            password: formData.get('password'),
            callbackUrl: '/',
          });
        }}
      >
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="w-full rounded-lg border border-slate-200 px-3 py-2"
        />
        <input
          name="password"
          type="password"
          placeholder="Пароль"
          required
          className="w-full rounded-lg border border-slate-200 px-3 py-2"
        />
        <button type="submit" className="w-full rounded-full bg-brand-600 px-4 py-3 text-sm font-semibold text-white">
          Войти
        </button>
      </form>
      <button
        onClick={() => signIn('google')}
        className="rounded-full border border-slate-200 px-4 py-3 text-sm font-semibold"
      >
        Войти через Google
      </button>
    </div>
  );
}
