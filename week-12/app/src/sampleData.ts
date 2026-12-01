import type { Room, Booking } from './types';

export const rooms: Room[] = [
  {
    id: 'room-a-101',
    name: 'Room A-101',
    location: 'Fictional Campus',
    capacity: 12,
    blocked: false,
  },
];

export const bookings: Booking[] = [
  { id: 'B1', roomId: 'room-a-101', start: 600, end: 660, title: 'B1', bookedBy: 'Fictional booking' },
  { id: 'B2', roomId: 'room-a-101', start: 840, end: 900, title: 'B2', bookedBy: 'Fictional booking' },
];
