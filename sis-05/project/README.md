
# Smart Campus — Room Availability Checker

## Purpose
This project is a small educational application for checking room availability. It uses a fictional room, A-101, and is not a production booking system.

## Technology
- React
- TypeScript
- Vite
- Vitest
- ESLint

## Setup
Install Node.js and npm, then run:

```bash
npm ci
```

## Verification
Run the automated tests:

```bash
npx vitest run
```

Check code quality and TypeScript:

```bash
npm run lint
npm run typecheck
```

Create a production build:

```bash
npm run build
```

## Project Structure
- `src/availability.ts` — booking availability decisions and time validation.
- `src/bookingLogic.ts` — booking helper functions.
- `src/overlap.ts` — shared interval-overlap calculation.
- `src/App.tsx` — application interface.
- `src/*.test.ts` — regression and contract tests.
- `AGENTS.md` — repository instructions for AI coding assistants.
- `package.json` — scripts and dependencies.
- `package-lock.json` — dependency lockfile.

## Booking Rules
Bookings must start in the future, have a valid duration of at most 120 minutes, and must not overlap existing bookings. Adjacent intervals are allowed. Blocked rooms cannot be booked.

## Limitations
This is a classroom demonstration. It does not provide server-side booking authorization. Dependency warnings and security advisories require review before any real deployment.
