import { describe, expect, test } from 'vitest';
import { evaluateAvailability, type TimeSlot } from './availability';

const now = '09:00';
const bookings: TimeSlot[] = [
  { id: 'B1', start: 600, end: 660 },
  { id: 'B2', start: 840, end: 900 },
];

function check(start: string, durationMinutes: number, roomBlocked = false) {
  return evaluateAvailability({
    start,
    durationMinutes,
    now,
    roomBlocked,
    bookings,
  });
}

describe('Smart Campus availability contract', () => {
  test('T1 valid free interval', () => {
    const result = check('11:30', 60);
    expect(result.isAvailable).toBe(true);
    expect(result.reasonCode).toBe('available');
  });

  test('T2 overlap with an existing booking', () => {
    const result = check('10:30', 60);
    expect(result.isAvailable).toBe(false);
    expect(result.reasonCode).toBe('overlap');
  });

  test('T3 blocked room', () => {
    const result = check('11:30', 60, true);
    expect(result.isAvailable).toBe(false);
    expect(result.reasonCode).toBe('room_blocked');
  });

  test('T4 duration is zero', () => {
    const result = check('11:30', 0);
    expect(result.reasonCode).toBe('invalid_time');
  });

  test('T5 duration is 121 minutes', () => {
    const result = check('11:30', 121);
    expect(result.reasonCode).toBe('too_long');
  });

  test('T6 past start time', () => {
    const result = check('08:00', 30);
    expect(result.reasonCode).toBe('past_time');
  });

  test('T7 adjacent interval is allowed', () => {
    const result = check('13:00', 60);
    expect(result.isAvailable).toBe(true);
    expect(result.reasonCode).toBe('available');
  });

  test('T8 bookings remain unchanged after checks', () => {
    const before = bookings.map((booking) => ({ ...booking }));
    check('11:30', 60);
    check('10:30', 60);
    check('11:30', 60, true);
    check('11:30', 0);
    check('11:30', 121);
    check('08:00', 30);
    check('13:00', 60);
    expect(bookings).toEqual(before);
  });

  test('duration must be a whole number', () => {
    expect(check('11:30', 60.5).reasonCode).toBe('invalid_time');
  });

  test('booking ending after 24:00 is invalid', () => {
    expect(check('23:30', 60).reasonCode).toBe('invalid_time');
  });

  test.each([
    { label: 'negative start', start: -1, now: 540 },
    { label: 'negative current time', start: 600, now: -1 },
    { label: 'current time after 24:00', start: 600, now: 1500 },
  ])('R1 invalid numeric time: $label', ({ start, now }) => {
    const result = evaluateAvailability({
      start,
      durationMinutes: 30,
      now,
      roomBlocked: false,
      bookings: [],
    });

    expect(result.reasonCode).toBe('invalid_time');
  });
});
