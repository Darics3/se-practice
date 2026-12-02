# Agent Instructions — Smart Campus

## 1. Purpose

This project is a Smart Campus Room Availability Checker. It allows students to check whether a fictional room is available for a requested start time and duration. The application displays an availability decision, a reason code and an explanation.

## 2. Architecture

- `src/main.tsx` — React application entry point.
- `src/App.tsx` — user interface and form controls.
- `src/availability.ts` — deterministic availability rules and validation.
- `src/booking.ts` — booking-related functions.
- `src/bookingLogic.ts` — booking result mapping.
- `src/sampleData.ts` — fictional room and booking data.
- `src/explain.ts` — availability explanation handling.
- `src/types.ts` — TypeScript types.
- `src/*.test.ts` — automated tests.

Keep business rules separate from presentation.

## 3. Setup

Use Node.js and npm. From the `sis-05/project` directory:

1. Run `npm ci` to install locked dependencies.
2. Run `npm run dev` to start the local application.
3. Open the local address displayed by Vite.

Use fictional data only.

## 4. Safe Commands

The following commands are allowed:

- `npm ci` — install dependencies from the lockfile.
- `npx vitest run` — run all automated tests.
- `npm run lint` — check code quality.
- `npm run typecheck` — check TypeScript.
- `npm run build` — create a production build locally.
- `npm run dev` — start the local development server.
- `npm audit` — inspect dependency vulnerabilities without modifying packages.

## 5. Coding Conventions

- Use TypeScript and React.
- Keep availability calculations deterministic.
- Do not mutate existing booking data.
- Keep validation separate from UI rendering.
- Use clear function names and explicit types.
- Preserve the existing public interfaces unless a reviewed change requires otherwise.
- Keep the six existing availability reason codes unchanged.

## 6. Test Expectations

Before proposing a completed change:

1. Run `npx vitest run`.
2. Run `npm run lint`.
3. Run `npm run typecheck`.
4. Run `npm run build`.
5. Check that the existing acceptance criteria still hold.

Report actual outputs and any failing tests. Never invent successful results.

## 7. Forbidden Actions

The agent must NEVER:

1. Commit, expose or generate real secrets, credentials, API keys or personal data.
2. Deploy to production or publish the application without explicit human approval.
3. Run destructive commands such as `rm -rf`, `git reset --hard` or database deletion commands.
4. Change, install, remove or upgrade dependencies without explicit review and approval.

Additional requirements:

- Do not modify files during a read-only risk review.
- Do not automatically apply `npm audit fix` or `npm audit fix --force`.
- Do not merge pull requests without human approval.
- Show proposed changes and diffs for review before accepting them.
- Never read, copy, expose, share, or commit secrets, passwords, API keys, tokens, or credentials.
