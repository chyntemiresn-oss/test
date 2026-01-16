import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const [categories, brands] = await Promise.all([
    prisma.category.findMany(),
    prisma.brand.findMany(),
  ]);

  return NextResponse.json({ categories, brands });
}
