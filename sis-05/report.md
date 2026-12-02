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

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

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

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
