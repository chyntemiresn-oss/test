import { z } from 'zod';

export const productQuerySchema = z.object({
  q: z.string().optional(),
  page: z.coerce.number().min(1).default(1),
  sort: z.enum(['popular', 'price_asc', 'price_desc', 'new']).default('popular'),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  category: z.string().optional(),
  brand: z.string().optional(),
  inStock: z.coerce.boolean().optional(),
});

export const checkoutSchema = z.object({
  shippingName: z.string().min(2),
  shippingCity: z.string().min(2),
  shippingLine1: z.string().min(4),
  shippingLine2: z.string().optional(),
  shippingZip: z.string().min(4),
  items: z
    .array(
      z.object({
        productId: z.string(),
        quantity: z.number().min(1),
      })
    )
    .min(1),
});

export const reviewSchema = z.object({
  productId: z.string(),
  rating: z.number().min(1).max(5),
  comment: z.string().min(10),
});
