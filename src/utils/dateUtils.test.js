// src/utils/dateUtils.test.js

import { isToday, isThisWeek, isWithinRange } from './dateUtils';

describe('dateUtils', () => {
  it('isToday should return true for today and false for another day', () => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    expect(isToday(today)).toBe(true);
    expect(isToday(tomorrow)).toBe(false);
  });
  
  it('isWithinRange should correctly identify dates within a range', () => {
    const start = new Date('2025-01-01');
    const end = new Date('2025-01-10');
    const inside = new Date('2025-01-05');
    const outside = new Date('2025-01-15');

    expect(isWithinRange(inside, start, end)).toBe(true);
    expect(isWithinRange(outside, start, end)).toBe(false);
    expect(isWithinRange(start, start, end)).toBe(true);
  });
});