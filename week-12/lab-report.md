# Week 12 — Lab report

**Name:** Izbassarov Darkhan
**Group:** Monday 16:00-19:00
**Date:** 01-12-2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | `week-11` |
| Baseline commit — Part 1, step 5 | `3a3d411` |
| Code-based stack (language, framework, test runner) | TypeScript, React, Vite, Vitest 2.1.9 |
| Low-code builder | To be selected in Part 4 |
| Assistant (tool) | To be recorded in Part 3 |
| Its exact model (with its version, or `not displayed`) | To be recorded in Part 3 |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |


---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `3a3d411` |
| The availability function (file and name) | `app/src/availability.ts` — `evaluateAvailability()`; `app/src/booking.ts` — `canBook()` |
| The booking data the page holds now | Athena Hall: Intro to CS, 09:00–10:00; Faculty Meeting, 13:00–14:00. |
| The behaviour I expect, in one sentence | The checker should accept valid future bookings and reject invalid, past, blocked or overlapping requests without modifying existing bookings. |


### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
Command: npx vitest run

RUN  v2.1.9 C:/Users/Asus/Documents/se-practice/week-12/app

✓ src/booking.test.ts (20)
✓ src/explain.test.ts (17)

Test Files  2 passed (2)
     Tests  37 passed (37)
  Start at  17:53:42
  Duration  1.90s (transform 150ms, setup 0ms, collect 191ms, tests 21ms, environment 1ms, prepare 2.54s)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
The screenshot evidence/baseline.png shows the original Week 11 Smart Campus Room Availability application before any Week 12 implementation changes. Athena Hall is selected, with a requested time of 11:00–12:00 and current time 09:00. The checker displays Available. The existing bookings are visible on the right side.
---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

As a student, I want to select a room, enter a future start time and booking duration, and receive an availability decision with a clear explanation, so that I can understand whether the room can be booked without changing existing reservations.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.


| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | The start-time field will be compared with the current-time input. If start <= now, display Unavailable with past_time. | The start-time control will be compared with the now control using the same rule and reason code. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | The duration input will accept whole minutes. Zero, negative and non-integer values return invalid_time; values above 120 return too_long. | A numeric duration control will apply the same validation and display invalid_time or too_long. |
| SC3 | Overlapping bookings are unavailable. | The availability function will check start < booking.end and end > booking.start for B1 and B2. Overlap returns overlap; touching is allowed. | The builder will compare the requested interval against both fixed bookings using the same strict overlap rule. |
| SC4 | Blocked room is unavailable. | A roomBlocked input will return room_blocked when set to yes, after earlier validation rules. | A Yes/No room-status control will produce room_blocked under the same conditions. |
| SC5 | Display a clear decision without changing existing bookings. | The UI will display isAvailable, reasonCode and message. Availability checks will not modify the fixed booking list. | The result section will display the same three outputs. B1 and B2 will remain unchanged after checking. |
| SC6 | Invalid input receives understandable feedback. | Invalid, past and overlong requests will display their reason codes and readable messages. | The low-code result section will show the same reason codes with clear validation messages. |


### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | String in `HH:MM` format, 00:00–23:59, same day. | Start Time input (`type="time"`). | Start-time control. |
| `durationMinutes` | Whole number of minutes, greater than 0 and at most 120 for a valid booking. | Numeric Duration (minutes) input. | Number input for duration in minutes. |
| `roomBlocked` | Boolean: yes or no. | Room Blocked checkbox or Yes/No control. | Yes/No toggle. |
| `now` | String in `HH:MM` format, 00:00–23:59; 09:00 for tests. | Current Time input. | Current-time control, default 09:00. |
| `bookings` | Fixed array: B1 10:00–11:00, B2 14:00–15:00; read-only. | Fixed booking data in the application. | Read-only bookings list or data table. |
| `isAvailable` | Boolean: true or false. | Read-only Available / Unavailable status. | Read-only availability result. |
| `reasonCode` | One of: `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available`. | Read-only reason code displayed beside the result. | Read-only reason-code field. |
| `message` | String: clear, understandable explanation of the decision. | Result message in the UI. | Text output showing the decision reason. |


---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available; `available` | | | | |
| T2 | 10:30, 60 min | Unavailable; `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable; `room_blocked` | | | | |
| T4 | 11:30, 0 min | Validation error; `invalid_time` | | | | |
| T5 | 11:30, 121 min | Validation error; `too_long` | | | | |
| T6 | 08:00, 30 min | Validation error; `past_time` | | | | |
| T7 | 13:00, 60 min (ends at B2 start) | Available; `available` | | | | |
| T8 | Run T1-T7, then inspect bookings | B1 10:00-11:00 and B2 14:00-15:00 unchanged; `unchanged` | | | | |


---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
