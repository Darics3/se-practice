# SIS #05 — Report

**Name:** Darkhan Izbassarov
**Group:** Monday 16:00-19:00
**Date:** 02-12-2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Smart Campus Room Availability Checker — checks whether a fictional campus room can be booked at a requested time. |
| Language and stack | TypeScript, React, Vite, Vitest, ESLint |
| Where it comes from (my own / Smart Campus / other: say what) | Smart Campus project from my Week 12 work, copied unchanged into sis-05/project/. |
| Baseline commit — the project brought in unchanged (§3 of the README) | `e629fa3` |
| Assistant (tool) | GitHub Copilot Fusion (mai-code-2-flash) |
| Exact model (with its version, or `not displayed`) | not displayed |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | My computer — Windows PowerShell, VS Code |


---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/index.html`, `project/src/main.tsx`, `project/src/App.tsx` — load and display the React application. |
| Modules | `project/src/availability.ts` — calculates availability and reason codes; `project/src/booking.ts` and `project/src/bookingLogic.ts` — booking logic; `project/src/sampleData.ts` — fictional rooms and bookings; `project/src/explain.ts` — availability explanations; `project/src/types.ts` — TypeScript types. |
| Dependencies (and where they are declared) | `project/package.json` lists dependencies and scripts; `project/package-lock.json` locks installed package versions. |
| Tests | `project/src/booking.test.ts` (20 tests), `project/src/contract.test.ts` (10 tests), `project/src/explain.test.ts` (17 tests). |
| Build / run scripts | `project/package.json` — `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`; Vitest runs with `npx vitest run`. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `npx vitest run` | test | yes | pass | 47/47 tests passed across 3 test files. |
| `npm run lint` | lint | yes | pass | ESLint completed, but warned that TypeScript 5.6.3 is outside the officially supported range. |
| `npm run typecheck` | type | yes | pass | TypeScript completed without errors. |
| `npm run build` | build | yes | pass | Vite 5.4.8 built successfully in 1.35s. Browserslist reported outdated data. |


### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text

Command: npx vitest run

RUN  v2.1.9 C:/Users/Asus/Documents/se-practice/sis-05/project

✓ src/booking.test.ts (20)
✓ src/contract.test.ts (10)
✓ src/explain.test.ts (17)

Test Files  3 passed (3)
     Tests  47 passed (47)
  Start at  17:10:50
  Duration  1.23s (transform 138ms, setup 0ms, collect 197ms, tests 28ms, environment 0ms, prepare 2.39s)
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | The project has 24 dependency vulnerabilities, including 3 critical and 12 high. | `npm ci` reported 24 vulnerabilities (2 low, 7 moderate, 12 high, 3 critical). | fact |
| 2 | The installed TypeScript version is outside the officially supported range of the ESLint TypeScript parser. | `npm run lint` warned that TypeScript 5.6.3 is not officially supported; supported range is >=4.7.4 and <5.6.0. | fact |
| 3 | The Browserslist compatibility database is outdated. | `npm run build` displayed: "Browserslist: caniuse-lite is outdated." | fact |


### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | A booking must start later than the current time. | Run `npx vitest run src/contract.test.ts`; T6 must return `past_time`. |
| AC2 | Booking duration must be a positive whole number and no longer than 120 minutes. | Run contract tests T4, T5 and the fractional-duration test. |
| AC3 | Overlapping bookings must be rejected, but adjacent bookings must be allowed. | Run T2 (`overlap`) and T7 (`available`). |
| AC4 | A blocked room must be unavailable. | Run T3; the reason must be `room_blocked`. |
| AC5 | Availability checks must not modify existing bookings and must return the correct decision and reason. | Run T1 and T8; verify `isAvailable`, `reasonCode` and unchanged bookings. |


---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Improved the existing AGENTS.md from the Smart Campus project. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | not sure, I pasted it |

I manually attached project/AGENTS.md to GitHub Copilot Chat. Copilot correctly identified all four forbidden actions without modifying files or running commands. This confirms that it understood the provided instructions, but does not prove that the file is loaded automatically.


### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `project/AGENTS.md` — `## 1. Purpose` |
| Architecture | `project/AGENTS.md` — `## 2. Architecture` |
| Setup | `project/AGENTS.md` — `## 3. Setup` |
| Safe commands | `project/AGENTS.md` — `## 4. Safe Commands` |
| Coding conventions | `project/AGENTS.md` — `## 5. Coding Conventions` |
| Test expectations | `project/AGENTS.md` — `## 6. Test Expectations` |
| Forbidden actions | `project/AGENTS.md` — `## 7. Forbidden Actions` |


---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->
In `project/src/availability.ts`, `AvailabilityDecision` contains both the legacy `code` field and the newer `reasonCode` field. The wrappers in `project/src/booking.ts` and `project/src/bookingLogic.ts` also translate the availability result for older interfaces. Supporting multiple result formats makes future changes harder because developers must keep the compatibility fields consistent.
### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->
I evaluated the Adapter pattern. A separate Adapter could translate the new availability decision into the legacy format. However, `canBook()` and `checkAvailability()` already perform this translation. Introducing another Adapter class or module would duplicate their responsibilities rather than solve the underlying problem.
### 4.3 My decision, before and after

**Decision:** not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

I decided not to introduce another design pattern. The existing wrappers are sufficient for the current project, and adding another abstraction would increase complexity without improving the application's behaviour.

**Before:** `evaluateAvailability()` returns the availability decision, while `canBook()` and `checkAvailability()` adapt its result for existing callers.

**After:** The structure remains unchanged. No refactoring was performed. A future cleanup could remove unnecessary legacy fields after all callers have migrated, but that change is outside this focused decision.
### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text

Command: npx vitest run

RUN  v2.1.9 C:/Users/Asus/Documents/se-practice/sis-05/project

✓ src/booking.test.ts (20)
✓ src/contract.test.ts (10)
✓ src/explain.test.ts (17)

Test Files  3 passed (3)
Tests       47 passed (47)
Start at    17:40:29
Duration    1.34s (transform 159ms, setup 0ms, collect 212ms, tests 36ms, environment 1ms, prepare 394ms)

Command: npm run lint

> vite-react-typescript-starter@0.0.0 lint
> eslint .

WARNING: You are currently running a version of TypeScript which is not officially supported by @typescript-eslint/typescript-estree.
SUPPORTED TYPESCRIPT VERSIONS: >=4.7.4 <5.6.0
YOUR TYPESCRIPT VERSION: 5.6.3

Command: npm run typecheck

> vite-react-typescript-starter@0.0.0 typecheck
> tsc --noEmit -p tsconfig.app.json

Command: npm run build

> vite-react-typescript-starter@0.0.0 build
> vite build

vite v5.4.8 building for production...
✓ 33 modules transformed.
dist/index.html                   0.72 kB
dist/assets/index-DepxWc5e.css    8.27 kB
dist/assets/index-Cc-XUy-p.js   147.65 kB
✓ built in 1.28s

Browserslist warning: caniuse-lite is outdated.
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->
I used GitHub Copilot in read-only chat mode and provided project files for inspection. The prompt explicitly prohibited file modifications, command execution, package installation and invented test results. After the review, I ran git status --short. The output was empty, confirming that the working tree had no changes.

What you sent, exactly:

```text
Act as a read-only software risk reviewer. Review the attached Smart Campus project files and propose at least 6 potential risks across at least 3 categories: correctness, maintainability, security, dependency, and agent operations.

For each finding, provide its category, affected file and function, concrete evidence, potential consequence, and a way I can independently verify it.

Prioritize risks that can be reproduced and fixed with targeted regression tests.

Do not modify any files, execute commands, install packages, or invent successful test results. Clearly distinguish confirmed evidence from hypotheses. Do not claim a risk is verified unless the supplied source directly supports it.
```

The answer, pasted unedited:

```text
 ## Findings

 ### 1. Numeric times bypass HH:MM range validation

- **Category:** Correctness
- **Affected file/function:** `availability.ts`, `timeToMinutes`
- **Evidence—confirmed:** The numeric branch accepts every finite number; it only rejects `NaN` and infinity. It does not require a numeric time to be between `0` and `1439`.
- **Consequence:** Numeric inputs such as `-10`, `1500`, or `1e9` may receive classifications other than `invalid_time`, even though strings require valid HH:MM ranges.
- **Independent verification:** Add focused tests:
  - `evaluateAvailability({ start: -1, durationMinutes: 30, now: 540, bookings: [] })`
  - `evaluateAvailability({ start: 1500, durationMinutes: 30, now: 540, bookings: [] })`
  - Both should return `invalid_time`; expected behavior must be explicitly approved first.

 ### 2. Too-long durations can receive a boundary-dependent reason code

- **Category:** Correctness
- **Affected file/function:** `availability.ts`, `evaluateAvailability`
- **Evidence—confirmed:** Out-of-range checking occurs before the `duration > 120` check. Therefore, a 121-minute duration at `11:30` returns `too_long`, but at `23:30` it returns `invalid_time` because the proposed end exceeds 1440.
- **Consequence:** The reason code depends on start time rather than consistently identifying that duration is the primary violation.
- **Regression test:** Add cases for 121-minute durations at `11:30` and `23:30`, plus a rule defining which violation should take precedence.

 ### 3. `past_time` takes precedence over `too_long`

- **Category:** Correctness
- **Affected file/function:** `availability.ts`, `evaluateAvailability`
- **Evidence—confirmed:** Past-start validation occurs before duration validation. A past start combined with a 121-minute duration returns `past_time`, not `too_long`.
- **Consequence:** Callers cannot reliably identify whether the duration or start-time constraint caused rejection.
- **Independent verification:** Test `start = "08:00"`, `now = "09:00"`, `durationMinutes = 121`, and document the intended precedence in a contract test.

 ### 4. Availability data can be mutated inconsistently across entry paths

- **Category:** Maintainability
- **Affected file/function:** `availability.ts`, overlap logic; `bookingLogic.ts`, `overlapsExisting`
- **Evidence—confirmed:** Overlap behavior is implemented in two places using different surrounding APIs. `evaluateAvailability` uses `findIndex`, while `overlapsExisting` uses `find`; neither currently delegates to a shared overlap helper.
- **Consequence:** Future edits could make direct availability checks and booking-result mapping disagree about boundary overlaps or malformed bookings.
- **Independent verification:** Add identical boundary cases to both functions’ contract tests, including touching intervals and overlapping intervals.

 ### 5. The UI can only evaluate one hard-coded room state

- **Category:** Correctness / maintainability
- **Affected file/function:** `App.tsx`, `App`; `App.tsx`, room display
- **Evidence—confirmed:** The component uses static `bookings`, displays `rooms[0]`, and exposes a local checkbox for `roomBlocked`. It has no room-selection or server-backed room state.
- **Consequence:** As data or room count changes, availability results may remain tied to Room A-101 rather than the room being displayed or managed.
- **Independent verification:** Modify the supplied source only as a future test setup and verify that selecting or changing room metadata does not alter the availability calculation; a UI test should cover room selection or absence of that feature.

 ### 6. Contract tests do not cover malformed numeric ranges or reason precedence

- **Category:** Maintainability
- **Affected file/function:** `contract.test.ts`, `Smart Campus availability contract`
- **Evidence—confirmed:** The supplied tests cover zero, fractional, 121-minute, past, overlap, blocked, adjacent, and mutation cases, but not numeric out-of-range values or combined-violation precedence.
- **Consequence:** The risks above may regress without a failing automated test.
- **Independent verification:** Add one table-driven test for numeric range, plus one test for `past_time`/\`too_long\` precedence and one for 24:00 boundary precedence.

 ### 7. Client-controlled blocked state and static bookings cannot ensure integrity

- **Category:** Security
- **Affected file/function:** `App.tsx`, `roomBlocked`; `App.tsx`, `handleSubmit`
- **Evidence—confirmed:** Blocking is a checkbox maintained entirely in React state, while availability and booking data are supplied by local module data and input fields.
- **Consequence:** This is not suitable as a security boundary. A real deployment would need authoritative server-side room and booking state; otherwise a user could control the local result.
- **Status:** Hypothesis for production exposure. **Confirmed** for current architecture.
- **Independent verification:** Trace a browser submission using changed checkbox state and confirm the decision changes only locally; then test against a server API if/when one exists.

 ### 8. Dependency reproducibility cannot be confirmed from the supplied metadata

- **Category:** Dependency
- **Affected file/function:** `package.json`, dependencies and devDependencies
- **Evidence—confirmed:** Package versions use caret ranges, such as React `^18.3.1` and Vite `^5.4.2`.
- **Hypothesis:** Without a supplied lockfile, `npm ci` may fail or resolve less predictably if no lockfile exists in the project. This remains unconfirmed by the source.
- **Consequence:** Repeated installs or CI runs may produce different dependency graphs.
- **Independent verification:** A reviewer can inspect the project directory for `package-lock.json` and, with no changes or installs, confirm whether an existing lockfile is valid. Do not run `npm ci` or `npm audit fix`; this is a read-only review.

 ### 9. A dependency update could escape review despite the agent restrictions

- **Category:** Agent operations
- **Affected file/function:** `AGENTS.md`, forbidden actions
- **Evidence—confirmed:** The instructions forbid dependency changes without explicit review and approval and prohibit `npm audit fix`/\`npm audit fix --force\`. This does not appear to be enforced by repository tooling in the supplied files.
- **Consequence:** An agent or contributor could interpret routine audit output as authorization to modify the dependency tree.
- **Independent verification:** Review any proposed diff before installation or modification; verify that `package.json` and the lockfile remain unchanged unless explicit approval is recorded.

 ### 10. Documentation says to run a build before completion, but no test-run outcome is supplied

- **Category:** Agent operations
- **Evidence—confirmed:** `AGENTS.md` requires Vitest, lint, typecheck, build, and acceptance-criteria checks. The supplied review includes no evidence that these checks passed.
- **Consequence:** Claiming the project is healthy or regression-free would be unsupported.
- **Independent verification:** Run the prescribed checks only after the review environment is authorized. Record actual exit statuses and failing output; do not report success based on source inspection.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Numeric times bypass range validation | correctness | Inspected `project/src/availability.ts`, lines 36-46 | confirmed | Numeric values are accepted if finite, while strings have explicit HH:MM range checks. Invalid numeric starts can receive an incorrect reason code. |
| 2 | Too-long duration has different errors near midnight | correctness | Inspected `evaluateAvailability()` and its validation order | unsupported | The contract intentionally checks invalid end times before duration over 120 minutes. This is expected priority, not a confirmed defect. |
| 4 | Overlap logic is duplicated | maintainability | Inspected `project/src/availability.ts` and `project/src/bookingLogic.ts` | confirmed | One function uses `findIndex`, while another uses `find` with a separate overlap expression. The current rules agree, but duplicated logic creates maintenance risk. |
| 6 | Some edge cases are missing from contract tests | maintainability | Reviewed `project/src/contract.test.ts` and the 47 passing tests | confirmed | Existing tests do not directly cover negative numeric starts or invalid numeric current times. |
| 7 | Room status is controlled locally | security | Reviewed the UI design and `project/src/App.tsx` | plausible | The current application is a fictional local checker. A real booking system would require server-side authority, but no production deployment was tested. |
| 8 | Missing dependency lockfile | dependency | Ran `Test-Path .\package-lock.json` and previously ran `npm ci` | unsupported | The lockfile exists and npm ci successfully installed 303 packages. Copilot's assumption about a missing lockfile was incorrect. |
| 9 | Agent restrictions lack automatic enforcement | agent operations | Reviewed `project/AGENTS.md` | plausible | The file forbids unapproved dependency changes, but automatic enforcement has not been independently verified. |
| 10 | No evidence of successful test runs | agent operations | Ran Vitest, ESLint, TypeScript checking and Vite build | unsupported | All 47 tests passed, and lint, typecheck and build completed successfully. Copilot did not have these results during its review. |


---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Numeric times lack range validation → invalid input is accepted or misclassified → incorrect availability decision. | `project/src/availability.ts` | `timeToMinutes()` accepts any finite number. Negative numeric start can return `past_time` instead of `invalid_time`. | confirmed | 2 | 3 | 6 | Validate numeric times and add regression tests. | Repo owner | Test negative start and current time before and after the fix. |
| R2 | maintainability | Overlap checks are duplicated → future changes may diverge → inconsistent booking decisions. | `project/src/availability.ts`, `project/src/bookingLogic.ts` | One function uses `findIndex`, another uses `find`; both implement overlap conditions separately. | confirmed | 2 | 2 | 4 | Reuse one overlap helper and test both entry paths. | Repo owner | Compare overlapping and adjacent cases for both functions. |
| R3 | maintainability | Missing numeric-range regression tests → future changes may go unchecked → defects remain undetected. | `project/src/contract.test.ts` | Existing contract tests do not cover negative numeric start or invalid numeric current time. | confirmed | 1 | 2 | 2 | Add focused boundary tests. | Repo owner | Run the new tests and the complete Vitest suite. |
| R4 | security | Local room status controls booking decisions → a real deployment could trust manipulated client state → incorrect authoritative results. | `project/src/App.tsx` | Room status is controlled by a local checkbox; no server-backed booking authority was verified. | plausible | 1 | 3 | 3 | Require server-side validation before production use. | Repo owner | Verify authoritative booking decisions if a backend is introduced. |
| R5 | agent operations | Agent restrictions exist only in documentation → unreviewed dependency changes may occur → unsafe or incompatible updates. | `project/AGENTS.md` | AGENTS.md forbids unapproved dependency changes; automated enforcement has not been verified. | plausible | 2 | 2 | 4 | Require human diff review and dependency approval. | Repo owner | Inspect package changes and review requirements before merge. |
| R6 | dependency | Vulnerable installed dependencies remain → affected tooling may be exposed under certain conditions → security or reliability problems. | `project/package-lock.json` | `npm ci` reported 24 vulnerabilities, including 3 critical. Actual exploitability was not established. | confirmed | 1 | 3 | 3 | Review advisories and plan approved dependency updates. | Repo owner | Run npm audit, inspect affected packages and repeat tests after approved updates. |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.


1. **R1 — Numeric time validation (6/9).** This is the highest confirmed risk. The numeric input branch does not check valid time boundaries. It may return an incorrect reason code. I will add a failing regression test first and then correct the validation.

2. **R2 — Duplicated overlap logic (4/9).** Both availability.ts and bookingLogic.ts implement overlap checks separately. They currently agree, but future modifications could cause inconsistent results. I will examine whether a shared helper can reduce this risk and add targeted verification.


---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `project/package.json` and `project/src/*.test.ts`. `npx vitest run` passed 47/47 tests. |
| 1b | Lint or type check | yes | `npm run lint` and `npm run typecheck` completed successfully. |
| 1c | Build or run from a clean copy | yes | The project was copied unchanged; after `npm ci`, `npm run build` completed successfully. |
| 1d | Pinned dependencies | yes | `project/package-lock.json` records resolved dependency versions. |
| 2a | README accurate | no | `project/README.md` is missing. The assignment README exists outside the application but does not document its setup. |
| 2b | Reproducible setup | no | Setup commands are in `AGENTS.md`, but there is no project README with complete setup instructions for a new contributor. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` includes seven sections and four forbidden actions. Copilot summarized the restrictions correctly. |
| 3a | CI | no | No CI workflow was included in the copied project. Automated checks on every push have not been demonstrated. |
| 3b | Logging an agent can read | yes | Vitest, ESLint, TypeScript and Vite provide readable command-line output and errors. |
| 3c | Security safeguards | no | Input validation exists and npm audit was run, but automated secret scanning was not demonstrated. |
| 3d | Review gate before merge | yes | `project/AGENTS.md` requires human approval before merging pull requests. Automated enforcement has not been verified. |


### 7.2 The level and the missing evidence

**Level:** 1 (0, 1, 2 or 3 — by the 80% rule)

Level 1: 4/4 requirements met (100%).

Level 2: 1/3 requirements met (33%). The 80% rule is not satisfied.

Level 3: Not reached because Level 2 is incomplete.

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- 2a: A project-specific README.md with accurate information about the application.
- 2b: Complete setup and testing instructions in the project README, verified from a clean environment.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**
I updated `project/src/availability.ts`, specifically `timeToMinutes()`. Numeric times must now be finite integers between 0 and 1439. I added three regression cases in `contract.test.ts`. I kept the existing validation priority unchanged and did not introduce unrelated refactoring or dependency changes.
The test that fails before the fix (or why a test is not feasible):

```text
Command: npx vitest run src/contract.test.ts -t "R1"

Before the fix:
R1 negative start: FAIL
R1 negative current time: FAIL
R1 current time after 24:00: FAIL
3 failed, 10 skipped

After the fix:
3 passed, 10 skipped

Full suite after the fix:
50 passed, 0 failed
Lint: completed with TypeScript version warning
Typecheck: passed
Build: passed with Browserslist warning
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/src/availability.ts b/sis-05/project/src/availability.ts
index 1eed146..c56ef5f 100644
--- a/sis-05/project/src/availability.ts
+++ b/sis-05/project/src/availability.ts
@@ -34,9 +34,15 @@ export type AvailabilityInput = {
 };

 export function timeToMinutes(time: number | string): number | null {
-  if (typeof time === 'number') {
-    return Number.isFinite(time) ? time : null;
-  }
+
+if (typeof time === 'number') {
+  return Number.isFinite(time) &&
+    Number.isInteger(time) &&
+    time >= 0 &&
+    time < 1440
+    ? time
+    : null;
+}

   const match = /^(\d{2}):(\d{2})$/.exec(time);
   if (!match) return null;
diff --git a/sis-05/project/src/contract.test.ts b/sis-05/project/src/contract.test.ts
index bb4f430..1f0ca11 100644
--- a/sis-05/project/src/contract.test.ts
+++ b/sis-05/project/src/contract.test.ts
@@ -76,4 +76,20 @@ describe('Smart Campus availability contract', () => {
   test('booking ending after 24:00 is invalid', () => {
     expect(check('23:30', 60).reasonCode).toBe('invalid_time');
   });
+
+  test.each([
+    { label: 'negative start', start: -1, now: 540 },
+    { label: 'negative current time', start: 600, now: -1 },
+    { label: 'current time after 24:00', start: 600, now: 1500 },
+  ])('R1 invalid numeric time: $label', ({ start, now }) => {
+    const result = evaluateAvailability({
+      start,
+      durationMinutes: 30,
+      now,
+      roomBlocked: false,
+      bookings: [],
+    });
+
+    expect(result.reasonCode).toBe('invalid_time');
+  });
 });
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

I replaced duplicated overlap conditions in availability.ts and bookingLogic.ts with one shared function in overlap.ts. I added five regression tests covering overlapping, adjacent, contained and separate intervals. I preserved existing booking behaviour and return values. I did not treat the missing-module error as proof of an incorrect booking calculation.

The test that fails before the fix (or why a test is not feasible):

```text
Command: npx vitest run src/overlap.test.ts

Before creating overlap.ts:
FAIL src/overlap.test.ts
Error: Failed to load url ./overlap
Test Files: 1 failed
Tests: no tests executed

This was a missing-module failure, not a failed behavioural assertion.

After creating overlap.ts:
5 tests passed.

After integration:
55 tests passed across 4 files.
Lint, typecheck and build completed.
```

The diff (`git diff`):

```diff
diff --git a/sis-05/project/src/availability.ts b/sis-05/project/src/availability.ts
index c56ef5f..f0f4ef5 100644
--- a/sis-05/project/src/availability.ts
+++ b/sis-05/project/src/availability.ts
@@ -1,3 +1,6 @@
+
+import { intervalsOverlap } from './overlap';
+
 export type TimeSlot = {
   start: number;
   end: number;
@@ -100,9 +103,10 @@ export function evaluateAvailability(input: AvailabilityInput): AvailabilityDeci
     return unavailable('room_blocked', 'Room A-101 is blocked.', 'blocked');
   }

+
   const conflictIndex = input.bookings.findIndex(
-    (booking) => start < booking.end && end > booking.start,
-  );
+  (booking) => intervalsOverlap(start, end, booking.start, booking.end),);
+
   if (conflictIndex !== -1) {
     const booking = input.bookings[conflictIndex];
     return unavailable(
diff --git a/sis-05/project/src/bookingLogic.ts b/sis-05/project/src/bookingLogic.ts
index bbc0605..ceb5f93 100644
--- a/sis-05/project/src/bookingLogic.ts
+++ b/sis-05/project/src/bookingLogic.ts
@@ -1,6 +1,8 @@
 import type { Room, Booking, CheckResult } from './types';
 import { evaluateAvailability } from './availability';

+import { intervalsOverlap } from './overlap';
+
 export function timeToMinutes(time: string): number | null {
   const match = /^(\d{2}):(\d{2})$/.exec(time);
   if (!match) return null;
@@ -30,14 +32,18 @@ export function formatDuration(min: number): string {
   return `${h} hr ${m} min`;
 }

+
 export function overlapsExisting(
   start: number,
   end: number,
   existing: Booking[],
 ): Booking | null {
-  return existing.find((b) => start < b.end && b.start < end) ?? null;
+  return existing.find(
+    (b) => intervalsOverlap(start, end, b.start, b.end),
+  ) ?? null;
 }

+
 export function checkAvailability(
   startMin: number,
   endMin: number,
diff --git a/sis-05/project/src/overlap.test.ts b/sis-05/project/src/overlap.test.ts
new file mode 100644
index 0000000..6189ff6
--- /dev/null
+++ b/sis-05/project/src/overlap.test.ts
@@ -0,0 +1,45 @@
+
+import { describe, expect, test } from 'vitest';
+import { intervalsOverlap } from './overlap';
+
+describe('R2 shared overlap logic', () => {
+  test.each([
+    {
+      name: 'overlapping bookings',
+      start: 600, end: 660,
+      otherStart: 630, otherEnd: 690,
+      expected: true,
+    },
+    {
+      name: 'touching at the end',
+      start: 600, end: 660,
+      otherStart: 660, otherEnd: 720,
+      expected: false,
+    },
+    {
+      name: 'touching at the start',
+      start: 660, end: 720,
+      otherStart: 600, otherEnd: 660,
+      expected: false,
+    },
+    {
+      name: 'one interval inside another',
+      start: 600, end: 720,
+      otherStart: 630, otherEnd: 660,
+      expected: true,
+    },
+    {
+      name: 'completely separate bookings',
+      start: 600, end: 660,
+      otherStart: 720, otherEnd: 780,
+      expected: false,
+    },
+  ])(
+    '$name',
+    ({ start, end, otherStart, otherEnd, expected }) => {
+      expect(
+        intervalsOverlap(start, end, otherStart, otherEnd),
+      ).toBe(expected);
+    },
+  );
+});
diff --git a/sis-05/project/src/overlap.ts b/sis-05/project/src/overlap.ts
new file mode 100644
index 0000000..7550851
--- /dev/null
+++ b/sis-05/project/src/overlap.ts
@@ -0,0 +1,9 @@
+
+export function intervalsOverlap(
+  start: number,
+  end: number,
+  otherStart: number,
+  otherEnd: number,
+): boolean {
+  return start < otherEnd && otherStart < end;
+}
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text

Command: npx vitest run

RUN v2.1.9

✓ src/booking.test.ts (20)
✓ src/contract.test.ts (13)
✓ src/explain.test.ts (17)
✓ src/overlap.test.ts (5)

Test Files  4 passed (4)
Tests       55 passed (55)
Duration    4.76s

Command: npm run lint
Result: Completed successfully.
Warning: TypeScript 5.6.3 is not officially supported
by the installed @typescript-eslint/typescript-estree version.

Command: npm run typecheck
Result: Completed successfully, no errors.

Command: npm run build
Result: Completed successfully.
Vite 5.4.8, 34 modules transformed, built in 1.98s.
Warning: Browserslist caniuse-lite data is outdated.
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

I did not run automated browser end-to-end tests because no browser E2E test configuration was demonstrated in this project. I also did not run a dedicated penetration test or secret scanner. The final verification covers the automated test suite, lint, TypeScript checking and production build.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 3 | 6 | 1 | 3 | 3 | Three R1 regression tests failed before the fix and passed after numeric time validation was corrected. The complete suite passed 55/55 tests. |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | Overlap checks now use the shared `intervalsOverlap()` helper. Five new tests passed, including adjacent interval cases. All 55 tests passed. |


**Remaining limitations and trade-offs:**

<!-- Write below this line -->

Both selected risks were mitigated, but they were not eliminated completely. R1 still depends on future code changes preserving the input validation. R2 uses one shared overlap function, reducing duplication, but future changes still require regression testing.

The project also retains the previously reported dependency vulnerabilities, the TypeScript tooling compatibility warning and outdated Browserslist data. These were not changed because dependency upgrades were outside the scope of the two targeted mitigations.

The application remains a local demonstration rather than a production booking service. The agent-readiness assessment remains Level 1.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Ask a background agent to review and extend regression test coverage for numeric time validation (R1) and booking overlaps (R2). The agent must preserve the current booking contract. |
| Isolation (branch or worktree) | Use a separate Git worktree on branch `agent/booking-tests`, created from `sis-05`. Never work directly on `main` or the reviewed branch. |
| Allowed files | Only `project/src/contract.test.ts` and `project/src/overlap.test.ts` may be modified. Other source files may be read but not changed. |
| Commands | Allow `git status`, `git diff`, `git diff --check`, `npx vitest run`, `npm run lint`, `npm run typecheck` and `npm run build`. Use existing dependencies. |
| Time limit | Maximum 20 minutes per task. Stop at the limit and report completed and unfinished work. |
| Prohibited operations | No access to secrets, no production deployment, no destructive commands, no dependency installation or upgrades without approval, and no autonomous push or merge. |
| Required artifacts | Produce a change summary, complete Git diff, actual test output, lint/typecheck/build results and notes about remaining R1/R2 risks. Report any failures without hiding them. |
| Human approval, failure and rollback | The repository owner reviews the diff and test results before accepting changes. On failure, stop and preserve logs. Reject the agent branch or revert its changes after human review; never modify `main` automatically. |


### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

I would allow this version only as a classroom demonstration, not as a production booking service. After mitigating R1 (numeric time validation) and R2 (duplicated overlap logic), all 55 automated tests passed. Lint, typecheck and production build also completed successfully, although tooling warnings remain.

R1's risk score decreased from 6 to 3, and R2's score decreased from 4 to 2. No remaining confirmed risk scores 6 or higher.

However, R6 records 24 dependency vulnerabilities reported by npm, and R4 identifies a plausible client-side trust limitation. Agent readiness remains at Level 1 because project documentation is incomplete.

Before a real release, the repository owner must review dependency advisories, document reproducible setup, introduce CI checks and verify server-side booking authority.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->
I used AI to help review my Smart Campus project, but I did not accept every suggestion without checking it. First, I established a baseline with 47 passing tests and prepared repository instructions in AGENTS.md. Then I asked Copilot to identify possible risks without modifying the files.

Copilot suggested ten findings. Some were useful, but others were incorrect or not actual defects. For example, it claimed that the dependency lockfile might be missing. I checked the repository and confirmed that package-lock.json existed. I also checked the validation order against the existing booking contract instead of changing it automatically.

The most useful finding was the numeric time validation issue. I added three regression tests and confirmed that they failed before fixing the code. After updating timeToMinutes(), all three passed. For the second mitigation, I replaced duplicated overlap conditions with one shared function. The first test run failed because the new module was missing, not because an existing booking calculation was wrong. After implementing the function, five new tests passed.

The final test suite had 55 passing tests. Lint, typecheck and build also completed, although some tooling warnings remained.

I learned that AI can identify useful problems and suggest improvements, but its findings must be verified using actual source code and test results. I also learned that AGENTS.md alone cannot enforce safety rules. Human review, limited permissions and clear approval requirements are still important. I would not release this application to production without addressing the remaining risks.
---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | GitHub Copilot Chat, 2 December 2026 |
| Exact model | Fusion (`mai-code-2-flash`) |
| Prompt (summary) | I asked Copilot to perform a read-only risk review of the Smart Campus application, using AGENTS.md and the selected source files. I requested at least six risks across three categories, with evidence and independent verification steps. I explicitly prohibited file changes, command execution and invented test results. |
| Output I used | Copilot returned ten candidate findings. I investigated the numeric time validation, duplicated overlap logic, missing test cases, client-side limitations and dependency claims. |
| Problems I found in it | Copilot suggested that the dependency lockfile might be missing, but `package-lock.json` existed. It also treated some validation-priority behaviour as a potential defect, although that order matched the existing contract. |
| Changes I made | I classified the findings as confirmed, plausible or unsupported in section 5.2. I used the confirmed findings to prepare risk IDs R1 and R2 and their mitigation plans. |
| How I verified it | I inspected availability.ts and bookingLogic.ts, checked that package-lock.json existed, and ran the project tests. Later, three R1 regression tests failed before the fix and passed after it. The final suite passed 55 tests. |


### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT, 2 December 2026 |
| Exact model | GPT-6 |
| Prompt (summary) | I shared the availability.ts validation code and the failing R1 test results, then requested guidance for correcting invalid numeric time handling without changing the booking contract. |
| Output I used | The assistant suggested checking that numeric times are finite integers within the range 0 to 1439 and adding three targeted regression cases. |
| Problems I found in it | The proposed change alone was not proof of correctness. It needed to be checked against the existing contract and all previous tests. |
| Changes I made | I updated timeToMinutes() in availability.ts and added three R1 cases to contract.test.ts. |
| How I verified it | Before the fix, all three R1 tests failed. After the fix, all three passed. The full suite passed 50 tests, and lint, typecheck and build completed. The fix was committed as 1aafb32. |


### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | ChatGPT, 2 December 2026 |
| Exact model | GPT-6 |
| Prompt (summary) | I provided the duplicated booking-overlap conditions from availability.ts and bookingLogic.ts and requested help replacing them with one shared function while preserving the existing behaviour. |
| Output I used | The assistant proposed intervalsOverlap() in a separate overlap.ts file, five test cases and changes to both existing callers. |
| Problems I found in it | The initial failing run was caused by a missing module. No tests executed, so it did not prove that the original overlap calculations were incorrect. |
| Changes I made | I created overlap.ts and overlap.test.ts. I replaced the duplicated overlap expressions in availability.ts and bookingLogic.ts with calls to the shared helper. |
| How I verified it | Five new overlap tests passed, including adjacent booking boundaries. The complete suite passed 55 tests. Lint, typecheck and build completed successfully. The change was committed as 80eb39e. |


### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
