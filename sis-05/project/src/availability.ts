
import { intervalsOverlap } from './overlap';

export type TimeSlot = {
  start: number;
  end: number;
  id?: string;
};

export type ReasonCode =
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap'
  | 'available';

export type ExplanationReasonCode = ReasonCode;

export type AvailabilityDecision = {
  isAvailable: boolean;
  available: boolean;
  reasonCode: ReasonCode;
  code: 'available' | 'non-finite' | 'out-of-range' | 'invalid-order' | 'past' | 'too-long' | 'blocked' | 'overlap';
  message: string;
  conflictIndex?: number;
};

export type AvailabilityInput = {
  start: number | string;
  durationMinutes?: number;
  end?: number;
  now: number | string;
  roomBlocked?: boolean;
  blocked?: boolean;
  bookings: TimeSlot[];
};

export function timeToMinutes(time: number | string): number | null {

if (typeof time === 'number') {
  return Number.isFinite(time) &&
    Number.isInteger(time) &&
    time >= 0 &&
    time < 1440
    ? time
    : null;
}

  const match = /^(\d{2}):(\d{2})$/.exec(time);
  if (!match) return null;

  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;

  return hours * 60 + minutes;
}

export function minutesToTime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;
  return `${String(hours).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
}

export function evaluateAvailability(input: AvailabilityInput): AvailabilityDecision {
  const start = timeToMinutes(input.start);
  const now = timeToMinutes(input.now);
  const duration = input.durationMinutes ?? (
    typeof input.start === 'number' && typeof input.end === 'number'
      ? input.end - input.start
      : null
  );
  const blocked = input.roomBlocked ?? input.blocked ?? false;

  if (
    typeof duration !== 'number'
    || !Number.isFinite(duration)
    || !Number.isInteger(duration)
    || duration <= 0
  ) {
    return unavailable('invalid_time', 'Enter a duration from 1 to 120 minutes.', 'invalid-order');
  }

  if (start === null || now === null) {
    return unavailable('invalid_time', 'Enter valid start and current times in HH:MM format.', 'non-finite');
  }

  const end = start + duration;
  if (end > 1440) {
    return unavailable('invalid_time', 'Enter a duration from 1 to 120 minutes.', 'out-of-range');
  }

  if (start <= now) {
    return unavailable('past_time', 'Choose a start time later than now.', 'past');
  }

  if (duration > 120) {
    return unavailable('too_long', 'A booking can last at most 120 minutes.', 'too-long');
  }

  if (blocked) {
    return unavailable('room_blocked', 'Room A-101 is blocked.', 'blocked');
  }


  const conflictIndex = input.bookings.findIndex(
  (booking) => intervalsOverlap(start, end, booking.start, booking.end),);

  if (conflictIndex !== -1) {
    const booking = input.bookings[conflictIndex];
    return unavailable(
      'overlap',
      `Overlaps the booking ${minutesToTime(booking.start)}-${minutesToTime(booking.end)}.`,
      'overlap',
      conflictIndex,
    );
  }

  return {
    isAvailable: true,
    available: true,
    reasonCode: 'available',
    code: 'available',
    message: `Room A-101 is available ${minutesToTime(start)}-${minutesToTime(end)}.`,
  };
}

export function availabilityReason(input: AvailabilityInput): ReasonCode {
  return evaluateAvailability(input).reasonCode;
}

function unavailable(
  reasonCode: ReasonCode,
  message: string,
  code: AvailabilityDecision['code'],
  conflictIndex?: number,
): AvailabilityDecision {
  return {
    isAvailable: false,
    available: false,
    reasonCode,
    code,
    message,
    ...(conflictIndex === undefined ? {} : { conflictIndex }),
  };
}
