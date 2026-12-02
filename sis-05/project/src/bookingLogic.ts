import type { Room, Booking, CheckResult } from './types';
import { evaluateAvailability } from './availability';

import { intervalsOverlap } from './overlap';

export function timeToMinutes(time: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(time);
  if (!match) return null;

  const h = Number(match[1]);
  const m = Number(match[2]);

  if (h < 0 || h > 23 || m < 0 || m > 59) return null;

  return h * 60 + m;
}

export function minutesToTime(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;

  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function formatDuration(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;

  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hr`;

  return `${h} hr ${m} min`;
}


export function overlapsExisting(
  start: number,
  end: number,
  existing: Booking[],
): Booking | null {
  return existing.find(
    (b) => intervalsOverlap(start, end, b.start, b.end),
  ) ?? null;
}


export function checkAvailability(
  startMin: number,
  endMin: number,
  room: Room | undefined,
  roomBookings: Booking[],
  currentTime: number,
): CheckResult {
  if (!room) {
    return {
      available: false,
      isAvailable: false,
      reasonCode: 'room_blocked',
      reason: 'Please select a room.',
      message: 'Please select a room.',
    };
  }

  const decision = evaluateAvailability({
    start: startMin,
    end: endMin,
    now: currentTime,
    blocked: room.blocked,
    bookings: roomBookings,
  });

  if (decision.available) {
    return {
      available: true,
      isAvailable: true,
      reasonCode: 'available',
      reason: decision.message,
      message: decision.message,
    };
  }
  return {
    available: false,
    isAvailable: false,
    reasonCode: decision.reasonCode,
    reason: decision.message,
    message: decision.message,
  };
}