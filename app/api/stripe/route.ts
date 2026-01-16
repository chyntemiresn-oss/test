import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { rateLimit } from '@/lib/rate-limit';

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? 'local';
  const limit = rateLimit(`stripe-${ip}`, 10, 60_000);
  if (!limit.ok) {
    return NextResponse.json({ error: 'Слишком много запросов' }, { status: 429 });
  }

  const { amount } = await request.json();
  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency: 'rub',
    automatic_payment_methods: { enabled: true },
  });

  return NextResponse.json({ clientSecret: paymentIntent.client_secret });
}
