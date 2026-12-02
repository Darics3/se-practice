
import { describe, expect, test } from 'vitest';
import { intervalsOverlap } from './overlap';

describe('R2 shared overlap logic', () => {
  test.each([
    {
      name: 'overlapping bookings',
      start: 600, end: 660,
      otherStart: 630, otherEnd: 690,
      expected: true,
    },
    {
      name: 'touching at the end',
      start: 600, end: 660,
      otherStart: 660, otherEnd: 720,
      expected: false,
    },
    {
      name: 'touching at the start',
      start: 660, end: 720,
      otherStart: 600, otherEnd: 660,
      expected: false,
    },
    {
      name: 'one interval inside another',
      start: 600, end: 720,
      otherStart: 630, otherEnd: 660,
      expected: true,
    },
    {
      name: 'completely separate bookings',
      start: 600, end: 660,
      otherStart: 720, otherEnd: 780,
      expected: false,
    },
  ])(
    '$name',
    ({ start, end, otherStart, otherEnd, expected }) => {
      expect(
        intervalsOverlap(start, end, otherStart, otherEnd),
      ).toBe(expected);
    },
  );
});
