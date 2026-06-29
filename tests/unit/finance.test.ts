import { formatMarketCap } from '@/lib/agents/tools/finance';

describe('formatMarketCap', () => {
  it('formats trillions correctly', () => {
    expect(formatMarketCap(4170000000000)).toBe('$4.17T');
  });

  it('formats billions correctly', () => {
    expect(formatMarketCap(1500000000)).toBe('$1.50B');
  });

  it('formats millions correctly', () => {
    expect(formatMarketCap(7500000)).toBe('$7.50M');
  });

  it('handles fallbacks properly (0, NaN, undefined)', () => {
    expect(formatMarketCap(0)).toBe('N/A');
    expect(formatMarketCap(NaN)).toBe('N/A');
    expect(formatMarketCap(undefined as any)).toBe('N/A');
  });
});
