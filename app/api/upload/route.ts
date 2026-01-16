import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({
    url: '/uploads/mock-product.jpg',
    message: 'Mock upload successful. Configure S3 or local storage for production.',
  });
}
