# Nordic Store — production-ready e-commerce

Современный интернет-магазин на Next.js (App Router) с TypeScript, Prisma и PostgreSQL. Проект включает каталог, карточку товара, корзину, оформление заказа, админ-панель, отзывы, wishlist, оплату Stripe и email-уведомления.

## Почему Zustand

Для локального UI-состояния (корзина/избранное) выбран Zustand: он проще Redux Toolkit для небольших глобальных сторов, не требует бойлерплейта и идеально подходит для App Router с React Server Components.

## Стек

- **Frontend:** Next.js App Router, TypeScript, TailwindCSS
- **State:** Zustand
- **Backend:** Next.js API Routes + Prisma + PostgreSQL (Docker)
- **Auth:** NextAuth (Credentials + Google OAuth), роли USER/ADMIN
- **Payments:** Stripe (test mode) + webhooks
- **Images:** mock загрузка (локально или S3-compatible)
- **Email:** nodemailer (Ethereal/mock)
- **Validation:** zod

## Быстрый старт

```bash
cp .env.example .env
npm install
```

### Postgres (Docker)

```bash
docker compose up -d
```

### Prisma

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

### Запуск

```bash
npm run dev
```

Откройте http://localhost:3000

## Stripe

1. Создайте аккаунт Stripe и возьмите тестовые ключи.
2. Заполните `STRIPE_SECRET_KEY`, `STRIPE_PUBLIC_KEY`, `STRIPE_WEBHOOK_SECRET` в `.env`.
3. Запустите webhook listener:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Тестовая карта: `4242 4242 4242 4242`, любой будущий срок, CVC любой.

## Auth

- Credentials + Google OAuth.
- Админ создается сидом:
  - email: `admin@example.com`
  - password: `Admin123!`

## Email (mock)

Можно использовать Ethereal:

```bash
npx nodemailer ethereal
```

Укажите полученные значения в `.env`.

## Команды

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run format
npm run prisma:seed
npm run test
npm run test:e2e
```

## Архитектура

- `app/(store)` — клиентские страницы магазина
- `app/admin` — админ-панель
- `app/api` — API маршруты (checkout, Stripe, upload, reviews)
- `prisma/` — схема БД + seed данные
- `lib/` — утилиты, валидация, конфиг

## Миграции и сиды

`npm run prisma:migrate` создаёт миграции.
`npm run prisma:seed` добавляет категории, бренды, товары и админа.

## Безопасность

- Zod-валидация входных данных.
- Rate limit на чувствительные маршруты.
- Роли пользователей (USER/ADMIN).

## Примечания

- Без ключей Stripe/Google проект работает в mock-режиме.
- Изображения берутся из Unsplash для демо.
