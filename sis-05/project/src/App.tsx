import { FormEvent, useState } from 'react';
import { evaluateAvailability, minutesToTime, timeToMinutes } from './availability';
import { bookings, rooms } from './sampleData';

export default function App() {
  const [start, setStart] = useState('');
  const [durationMinutes, setDurationMinutes] = useState('');
  const [now, setNow] = useState('09:00');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [decision, setDecision] = useState<ReturnType<typeof evaluateAvailability> | null>(null);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const duration = Number(durationMinutes);
    setDecision(evaluateAvailability({
      start,
      durationMinutes: duration,
      now,
      roomBlocked,
      bookings,
    }));
  }

  const startMinutes = timeToMinutes(start);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-800">
      <div className="mx-auto max-w-3xl">
        <header className="mb-6">
          <p className="text-sm font-semibold text-teal-700">Smart Campus</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">Room Availability</h1>
          <p className="mt-1 text-sm text-slate-600">Room A-101 · Fictional campus data</p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="start" className="mb-1.5 block text-sm font-medium">Start time</label>
                <input
                  id="start"
                  type="time"
                  value={start}
                  onChange={(event) => setStart(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
                  required
                />
              </div>

              <div>
                <label htmlFor="duration" className="mb-1.5 block text-sm font-medium">
                  Duration (minutes)
                </label>
                <input
                  id="duration"
                  type="number"
                  step="1"
                  value={durationMinutes}
                  onChange={(event) => setDurationMinutes(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
                  required
                />
              </div>

              <div>
                <label htmlFor="now" className="mb-1.5 block text-sm font-medium">Current time (now)</label>
                <input
                  id="now"
                  type="time"
                  value={now}
                  onChange={(event) => setNow(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5"
                  required
                />
              </div>

              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={roomBlocked}
                  onChange={(event) => setRoomBlocked(event.target.checked)}
                />
                Room blocked
              </label>

              <button
                type="submit"
                className="w-full rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800"
              >
                Check availability
              </button>
            </form>

            {decision && (
              <div
                role="status"
                className={`mt-5 rounded-xl border p-4 ${
                  decision.isAvailable
                    ? 'border-emerald-200 bg-emerald-50'
                    : 'border-red-200 bg-red-50'
                }`}
              >
                <p className={`font-semibold ${decision.isAvailable ? 'text-emerald-800' : 'text-red-800'}`}>
                  {decision.isAvailable ? 'Available' : 'Unavailable'}
                </p>
                <p className="mt-1 text-sm">{decision.message}</p>
                <p className="mt-2 font-mono text-xs text-slate-600">{decision.reasonCode}</p>
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-slate-900">{rooms[0].name}</h2>
            <p className="mt-1 text-sm text-slate-500">{rooms[0].location}</p>

            <h3 className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Existing bookings
            </h3>
            <ul className="space-y-2">
              {bookings.map((booking) => (
                <li key={booking.id} className="flex justify-between rounded-lg bg-slate-50 px-3 py-2.5">
                  <span className="text-sm font-medium">{booking.title}</span>
                  <span className="font-mono text-xs">
                    {minutesToTime(booking.start)}-{minutesToTime(booking.end)}
                  </span>
                </li>
              ))}
            </ul>

            {startMinutes !== null && (
              <p className="mt-5 text-xs text-slate-500">
                Selected start: {minutesToTime(startMinutes)}
              </p>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
