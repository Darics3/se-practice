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
| Low-code builder | Google Sheets (free plan) |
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
| Validation | `app/src/availability.ts` — `evaluateAvailability()` | Parses start and current times, validates whole positive duration and 24:00 limit, then applies the fixed rule order. |
| Availability calculation | `app/src/availability.ts` — `evaluateAvailability()` | Uses the fixed B1/B2 bookings and returns `isAvailable`, `reasonCode`, and a clear `message` without mutating bookings. |
| UI display | `app/src/App.tsx` | Presents start, duration, now, and blocked controls plus the Available/Unavailable result and fixed booking list. |

### 4.2 How to run it

```text
npm install
npm test
npm run typecheck
npm run build
npm run dev
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my local VS Code project (React + TypeScript, Vite). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Implemented the Smart Campus contract in app/src/availability.ts, with presentation in App.tsx.

Verified
npm test: 47 tests passed across 3 test files.
npm run typecheck: passed.
npm run build: passed.
Added T1–T8 contract coverage in contract.test.ts.

Limitations
Low-code build, desktop/narrow screenshots, and the remaining worksheet sections are incomplete.
Added an honest lowcode/README.md explaining the missing low-code implementation.
node_modules and dist were removed; dependencies require npm install before another local run.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/availability.ts` | Replaced legacy codes and added the exact six-contract reason codes and fixed rule order. | accept | It separates deterministic checks and preserves both legacy and contract output fields. |
| `app/src/booking.ts` | Adapted `canBook()` to the contract implementation. | accept | It keeps an existing API compatible while delegating to the deterministic checker. |
| `app/src/sampleData.ts` | Replaced the old campus rooms/bookings with Room A-101, B1 and B2. | accept | It supplies only the fictional fixed contract data. |
| `app/src/App.tsx` | Replaced end-time controls with start/duration/now/blocked controls and exact result fields. | accept | It presents the contract inputs and clear decision output responsively. |
| `app/src/contract.test.ts` | Added T1-T8 and edge tests. | accept | Tests cover the shared cases and booking immutability. |
| `app/src/types.ts` | Added contract fields to `CheckResult`. | accept | It allows exact `reasonCode` and `message` values to flow to presentation. |
| `app/src/bookingLogic.ts` | Updated presentation mapping to use exact contract fields. | accept | It removes legacy UI message mapping and avoids presentation deciding availability. |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

The code-based application was tested on desktop and mobile screens. The code-desktop.png screenshot shows Room A-101 with a successful availability check for 11:30-12:30. The code-narrow.png screenshot shows the same application at 390px width. The layout changes from two columns to one column on mobile, and the fields and result remain readable without horizontal scrolling.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets |
| Plan (must be a free one: say so) | Free Google account, no paid subscription |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | `smart-campus-lowcode.xlsx` — Excel export containing the Form and Bookings worksheets. `README.md` — implementation description. |


### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | `Form!B2` — editable start time in HH:MM format. |
| Duration control | `Form!B3` — editable duration in whole minutes. |
| Room-status control | `Form!B5` — yes/no input for roomBlocked. |
| Current-time control | `Form!B4` — editable current time, set to 09:00 for all tests. |
| Bookings data (where B1 and B2 live) | `Bookings!A2:C3` — B1 10:00–11:00 and B2 14:00–15:00. |
| Availability workflow (the rules, in order) | Formula in `Form!B7` checks invalid_time, past_time, too_long, room_blocked, overlap, then available. Touching bookings are allowed. |
| Expressions or scripts (paste each one) | `Form!B7` — LET formula for reasonCode; `Form!B8` — boolean formula for isAvailable; `Form!B9` — SWITCH formula for message. Full formulas are provided below the table. |


**Formula 1 — Form!B7 (reasonCode)**

```excel
=LET(s;IFERROR(ROUND(MOD(VALUE(B2);1)*1440);-1);n;IFERROR(ROUND(MOD(VALUE(B4);1)*1440);-1);d;IFERROR(VALUE(B3);-1);e;s+d;b1s;ROUND(MOD(Bookings!B2;1)*1440);b1e;ROUND(MOD(Bookings!C2;1)*1440);b2s;ROUND(MOD(Bookings!B3;1)*1440);b2e;ROUND(MOD(Bookings!C3;1)*1440);IF(OR(d<=0;d<>INT(d);s<0;n<0;e>1440);"invalid_time";IF(s<=n;"past_time";IF(d>120;"too_long";IF(LOWER(TRIM(TO_TEXT(B5)))="yes";"room_blocked";IF(OR(AND(s<b1e;e>b1s);AND(s<b2e;e>b2s));"overlap";"available"))))))
```

**Formula 2 — Form!B8 (isAvailable)**

```excel
=B7="available"
```

**Formula 3 — Form!B9 (message)**

```excel
=SWITCH(B7;"invalid_time";"Enter a valid time and a positive whole-minute duration.";"past_time";"Choose a start time later than now.";"too_long";"A booking can last at most 120 minutes.";"room_blocked";"Room A-101 is blocked.";"overlap";"Requested time overlaps an existing booking.";"available";"Room A-101 is available "&TEXT(B2;"hh:mm")&"-"&TEXT(B2+B3/1440;"hh:mm")&".";"Unknown result")
```

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| A standalone application with a separate form interface | I used a Google Sheets worksheet named Form. Users enter values in B2-B5, and formulas automatically display the results in B7-B9. |
| Prevent users with editing access from changing fixed bookings | I placed B1 and B2 on a separate Bookings worksheet. The availability formulas do not modify them, but the sheet is not protected from manual editing. |
| Independently verified Excel compatibility | I exported the workbook as smart-campus-lowcode.xlsx. The formulas were tested in Google Sheets, but the exported Excel version has not yet been tested. |


### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->
The availability calculation is real and uses Google Sheets formulas. All eight test cases were checked manually in Google Sheets and produced the expected results. The room and bookings are fictional, as required by the assignment. No real database, login system or payment functionality was implemented because these features are outside the contract. The exported Excel workbook has not been independently tested.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available; `available` | true; `available` (Vitest) | PASS | TRUE; `available` | PASS |
| T2 | 10:30, 60 min | Unavailable; `overlap` | false; `overlap` (Vitest) | PASS | FALSE; `overlap` | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable; `room_blocked` | false; `room_blocked` (Vitest) | PASS | FALSE; `room_blocked` | PASS |
| T4 | 11:30, 0 min | Validation error; `invalid_time` | `invalid_time` (Vitest) | PASS | FALSE; `invalid_time` | PASS |
| T5 | 11:30, 121 min | Validation error; `too_long` | `too_long` (Vitest) | PASS | FALSE; `too_long` | PASS |
| T6 | 08:00, 30 min | Validation error; `past_time` | `past_time` (Vitest) | PASS | FALSE; `past_time` | PASS |
| T7 | 13:00, 60 min (ends at B2 start) | Available; `available` | true; `available` (Vitest) | PASS | TRUE; `available` | PASS |
| T8 | Run T1-T7, then inspect bookings | B1 10:00-11:00 and B2 14:00-15:00 unchanged; `unchanged` | B1 and B2 unchanged (Vitest) | PASS | B1 and B2 unchanged (manual inspection) | PASS |



---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.


| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | Not timed | Not timed |
| Implementation | Not timed | Not timed |
| Debugging | Not timed | Not timed |
| Testing | Not timed | Not timed |

The time spent on each phase was not measured with a timer. Exact durations cannot be reported reliably. Therefore, no measured speed comparison is possible.



### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 0 |


### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Review Git diffs, inspect modified TypeScript files, run Vitest tests, typecheck and production build. | Inspect Google Sheets formulas, check the Form and Bookings worksheets, and manually repeat T1-T8. |
| How it is exported | Source files are committed to GitHub. Vite also generates a production build in the dist folder. | Download the Google Sheets workbook as an Excel (.xlsx) file and save it in lowcode/. |
| How it is version-controlled | Git commits on the week-12 branch, followed by a GitHub pull request for review. | The exported .xlsx file is committed to Git. Changes in Google Sheets must be exported again to update the repository copy. |


### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both implementations passed 8 out of 8 shared acceptance tests. The code-based version also passed all 47 automated tests. | measured |
| Debugging the Google Sheets overlap formula felt more difficult than expected because several corrections were needed before T2 passed. | impression |
| The exact development time was not measured, so I cannot reliably claim that either implementation was faster. | measured |


---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

|
| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Tested -5, abc and HTML input. | ok | ok | Code-based rejected -5 with invalid_time; browser rejected text input. Google Sheets returned invalid_time and FALSE for all three inputs. |
| Permissions and public sharing | Checked access to Google Sheets and local application. | n/a | ok | Code-based application was only run locally; public deployment was not tested. Google Sheets sharing was restricted to my account. |
| Secrets | Searched TypeScript source for API keys, environment variables and unsafe HTML insertion. | ok | n/a | PowerShell search returned no matches for the specified patterns. No credentials or external API keys were configured in Google Sheets. This was not a complete secrets audit. |
| Connector access | Reviewed the data sources used by both implementations. | n/a | n/a | The code-based checker uses fixed fictional data. Google Sheets uses the Form and Bookings worksheets in the same workbook. No external data connector was configured. |
| Dependency and platform updates (SCA) | Ran npm ci and npm audit on the locked project dependencies. | ok | n/a | A production-dependency npm audit using `npm audit --omit=dev` reported 0 vulnerabilities. Google manages Sheets platform updates; no independent platform vulnerability scan was performed. |
| Safe manual runtime checks (DAST) | Tested -5, abc and HTML payload on my own builds. | ok | ok | Code-based rejected negative duration and restricted text entry. Google Sheets returned invalid_time, FALSE and a readable error message. No script execution was observed. |


**Only my own builds and my own account were tested:** yes

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 PASS | 8/8 PASS | Vitest contract.test.ts passed all eight cases. Google Sheets T1-T8 were manually checked. |
| Build and repair time | 0 recorded minutes | 0 recorded minutes | Implementation and debugging were not timed; these zeros mean no measured time, not that build and repair took zero minutes. |
| Customization | React and TypeScript source can be edited directly. | Google Sheets formulas and cells can be modified. | Reviewed TypeScript source files and configured Sheets formulas B7-B9. |
| Security controls | Input validation works, but npm audit reported 24 vulnerabilities. | Formula validation works; Google Sheets access is restricted to the owner. | Section 8 security checks and npm audit results. |
| Versioning / portability | Git commits and source code; Vite production build. | Excel export; Google Sheets version history. | Git commit 39a2eb2 and lowcode/smart-campus-lowcode.xlsx. Excel compatibility was not verified. |
| Ongoing cost | Local application requires no paid hosting for testing; future hosting cost is unknown. | Free Google Sheets account; no subscription purchased. | Both implementations were tested without purchasing a subscription. |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The answer, unedited:

```text
Correctness: both builds report PASS for T1-T8 in the worksheet. The code-based result is backed by Vitest, type checking, and screenshots. The low-code result is backed by a Google Sheets screenshot and manual T1-T8 checks, while the Excel formula compatibility and independent automated rerun remain unverified. Maintainability: the code-based TypeScript separates evaluateAvailability() from App.tsx, so rule changes can be reviewed in Git and tested. The Sheets version puts the workflow in B7-B9 and is easy to inspect, but formula and workbook changes are harder to reuse in another environment. Portability: source and a Vite build travel through Git, while the XLSX export does not prove identical behavior outside Google Sheets. Cost: neither build required a paid subscription, but neither measured setup or repair time. Security: no secrets or external connectors were found in the reviewed local systems, and hostile inputs showed no script execution. The production npm dependency audit reported zero vulnerabilities. Google Sheets permissions remain restricted to the account, but formula editing, link sharing, workbook protection, and platform patching need settings evidence. Unsupported assumptions include that 8/8 manual low-code passes prove exported Excel compatibility, that an owner-only current sheet proves future permissions, and that a low-code platform is secure by construction.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both builds passed T1-T8. | Rechecked §6 and `contract.test.ts`; code results are Vitest results, while low-code T1-T8 were manually entered or inspected. | confirmed |
| The code-based implementation separates rules from presentation. | Inspected `app/src/availability.ts` and `app/src/App.tsx`; the latter calls the evaluator and does not calculate booking rules. | confirmed |
| The XLSX export proves identical behavior outside Google Sheets. | Inspected the XLSX archive and found Google-specific formula wrappers; no independent Excel execution was performed. | unsupported |
| Google Sheets remains secure because it is low-code. | Rechecked §8 and confirmed only owner sharing was inspected; platform controls and workbook protection were not verified. | unsupported |
| No production npm dependencies have vulnerabilities. | Ran `npm ci` and `npm audit --omit=dev`; the command reported 0 vulnerabilities. | confirmed |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->
**Recommended:** code-based

I recommend the code-based build. Both implementations report 8/8 PASS in §6, but only the code-based result has a 47-test Vitest suite, repeatable commands, Git review, and a single source of deterministic rules. The low-code build has useful rapid configuration and an export, yet Excel compatibility was not independently tested and manual T1-T8 checks are less repeatable. The exact build and repair times were not measured, so they do not justify a cost claim. Section 8 found no production dependency vulnerabilities in the code build, while Google Sheets sharing and platform controls remain outside this local review.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.


| Check | Why it stays |
| --- | --- |
| L7 | I did not measure the time spent on setup, implementation, debugging and testing. I reported "Not timed" rather than inventing measurements. Therefore, I cannot reliably compare development speed. |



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
For this practice, I built two versions of the Smart Campus room availability checker. I used GitHub Copilot for the TypeScript implementation and Google Sheets for the low-code version.

Copilot helped me implement the booking rules and create automated tests. The code-based version passed all 47 tests. However, I still checked the results myself.

The main problem happened in Google Sheets. Test T2 initially returned `available` instead of `overlap` because the formula referenced the wrong booking rows. After correcting the formula, the test passed. I also checked T7 to make sure adjacent bookings were allowed.

Both implementations passed 8/8 acceptance tests. I also tested invalid inputs and found 24 dependency vulnerabilities using npm audit.

I did not record development time, so I cannot reliably compare which approach was faster.
