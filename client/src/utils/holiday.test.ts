import { describe, expect, it } from 'vitest';
import { salonToday } from './dates';
import { isChristmasSeason } from './holiday';

describe('isChristmasSeason', () => {
  it('covers December 18 to 31 only', () => {
    expect(isChristmasSeason('2026-12-17')).toBe(false);
    expect(isChristmasSeason('2026-12-18')).toBe(true);
    expect(isChristmasSeason('2026-12-31')).toBe(true);
    expect(isChristmasSeason('2027-01-01')).toBe(false);
  });

  it('ends at midnight in New York, not in UTC', () => {
    expect(isChristmasSeason(salonToday(new Date('2027-01-01T04:59:00Z')))).toBe(true);
    expect(isChristmasSeason(salonToday(new Date('2027-01-01T05:00:00Z')))).toBe(false);
  });
});
