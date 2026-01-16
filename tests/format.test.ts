import { describe, expect, it } from 'vitest';
import { formatPrice } from '@/lib/format';

describe('formatPrice', () => {
  it('formats rubles', () => {
    expect(formatPrice(1299900)).toContain('12');
  });
});
