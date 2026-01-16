import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { productQuerySchema } from '@/lib/validation';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const params = Object.fromEntries(searchParams.entries());
  const query = productQuerySchema.parse(params);

  const products = await prisma.product.findMany({
    take: 12,
    orderBy: { createdAt: 'desc' },
    include: { brand: true, category: true },
  });

  return NextResponse.json({
    filters: query,
    products,
  });
}
