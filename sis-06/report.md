# SIS #06 — Report

**Name:** Darkhan Izbassarov
**Group:** Monday 16:00-19:00
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup


| | |
| --- | --- |
| Application (name, and what it does in one line) | Event Seat Request Checker — checks whether a fictional event seat request can be accepted. |
| The feature (one line) | Validate a request for 1–4 seats against the number of available seats and return a decision. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | HTML, CSS, JavaScript (vanilla, no framework) |
| Low-code platform and plan | Google Sheets — free Google account |
| Assistant (tool) | ChatGPT (web) |
| Exact model (with its version, or `not displayed`) | GPT-6 |
| Environment (OS, browser, editor, runtime versions) | Windows, Google Chrome, Visual Studio Code, Node.js v24.14.0, Python 3.13.1 |


---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->
The intended user is an organizer of a small fictional event who needs to check whether a requested number of seats fits the remaining capacity. Without a consistent rule, the organizer may accept requests that exceed capacity or reject valid requests. This project addresses that problem with a single feature: Event Seat Request Checker.

The checker takes the number of requested seats, the number of seats currently available, and whether requests are open for the event. A user may request from one to four seats. The feature validates the inputs and returns a clear decision and explanatory message. Requests are accepted only when the event is open, the input values are valid, and enough seats are available.

The scope includes input validation, availability checking, clear feedback for rejected or invalid requests, and repeatable results for identical inputs. The same feature will be implemented twice: as a small HTML and JavaScript application and as a Google Sheets solution using formulas. Both versions will use identical sample data and test cases.

The application is only a decision checker. It does not reserve seats, reduce stored capacity, authenticate users, send notifications, process payments, or handle real attendee information. All data is fictional.
### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.


| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | When requests are open, a request for 1–4 seats is accepted if enough seats are available. | normal | Request 2 seats when 5 are available. Expect ACCEPTED. |
| AC2 | A request exceeding available seats is rejected with "Not enough seats". | failure | Request 4 seats when only 2 are available. Expect REJECTED. |
| AC3 | A request for 0, more than 4, or a non-integer number of seats is rejected as invalid. | invalid input | Enter 0, 5 and 1.5. Expect INVALID. |
| AC4 | An empty, negative or non-integer available-seat value produces a validation error. | invalid input | Enter -1 or leave available seats empty. Expect INVALID. |
| AC5 | When event requests are closed, a valid request is rejected even if enough seats are available. | failure | Request 2 seats, 10 available, requests closed. Expect REJECTED. |
| AC6 | Checking the same request twice produces the same result and does not reduce available capacity. | normal | Check 2 seats twice with 5 available. Expect identical results and unchanged capacity. |


### 2.3 Feature contract


| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `requestedSeats`: integer from 1 to 4. `availableSeats`: integer from 0 to 100. `requestsOpen`: boolean (`true` or `false`). Empty values, text instead of numbers, decimals and numbers outside the allowed ranges are invalid. |
| Outputs | Two fields: `status` (`ACCEPTED`, `REJECTED`, or `INVALID`) and `message` explaining the decision. The checker does not change available seats. |
| Rules | 1. Validate requestedSeats. 2. Validate availableSeats. 3. Validate requestsOpen. 4. If requests are closed, return REJECTED. 5. If requestedSeats exceeds availableSeats, return REJECTED. 6. Otherwise, return ACCEPTED. Validation errors take priority over booking decisions. Repeated checks with unchanged inputs return identical results. |
| Error feedback | Invalid requestedSeats: `Choose 1 to 4 seats.` Invalid availableSeats: `Enter a valid available seat count (0-100).` Invalid requestsOpen: `Select whether requests are open.` Closed event: `Requests are closed.` Insufficient seats: `Not enough seats.` Successful request: `Seat request accepted.` |


Example data, at least three rows:


| # | Input | Expected result |
| --- | --- | --- |
| 1 | requestedSeats=2, availableSeats=5, requestsOpen=true | ACCEPTED — Seat request accepted. |
| 2 | requestedSeats=4, availableSeats=2, requestsOpen=true | REJECTED — Not enough seats. |
| 3 | requestedSeats=0, availableSeats=5, requestsOpen=true | INVALID — Choose 1 to 4 seats. |
| 4 | requestedSeats=2, availableSeats=10, requestsOpen=false | REJECTED — Requests are closed. |
| 5 | requestedSeats=4, availableSeats=4, requestsOpen=true | ACCEPTED — Seat request accepted. |
| 6 | requestedSeats=2, availableSeats=-1, requestsOpen=true | INVALID — Enter a valid available seat count (0-100). |


---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validation.js` — `validateInputs()` | Validates requested seats (1-4), available seats (0-100), and requestsOpen. Returns clear INVALID messages for incorrect inputs. |
| Core logic | `code/logic.js` — `checkSeatRequest()` | Checks whether requests are open and whether enough seats are available. Returns ACCEPTED, REJECTED or INVALID without changing capacity. |
| User-facing output | `code/output.js` — `showResult()` | Displays the status and message using textContent. Applies different colors to accepted, rejected and invalid results. |


### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
From the se-practice repository:

cd sis-06/code
python -m http.server 8000

Open in Google Chrome:
http://localhost:8000

Stop the server:
Ctrl+C

No npm installation or third-party dependencies are required.
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

**Screenshot:** `evidence/code-demo.png`

The screenshot shows the Event Seat Request Checker running locally at http://localhost:8000 in Google Chrome.

Test T1 was executed with requestedSeats=2, availableSeats=5 and requestsOpen=true.

Observed result: ACCEPTED — Seat request accepted.

The application was also tested against T2-T10. All ten code-based test cases passed, including boundary values, invalid input, repeated requests and rejected requests.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | I provided the SIS #06 README to ChatGPT and asked it to follow the assignment requirements. ChatGPT helped prepare the JavaScript implementation with separate validation, logic and output modules. | I wanted to follow the required task order and keep the implementation simple and understandable. |
| 2 | edit | I corrected the AI-assisted test table in report.md section 5. The initial table had incorrect column placement for T1-T3. I replaced it with a correctly structured table containing the expected results, actual observations and verdicts. | Test evidence must be recorded in the correct columns to make the comparison with the low-code version accurate. |
| 3 | decision | I kept the application as a seat request checker rather than a real reservation system. Repeated requests do not change the available seat count. I also kept the implementation dependency-free. | This preserves the agreed feature contract, makes repeated requests predictable and allows a direct comparison with Google Sheets. |


---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | free Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | no — Google Sheets built-in AI was not used. ChatGPT provided guidance for the formulas and setup. |
| Export in `lowcode/` | `lowcode/event-seat-checker.xlsx` — Microsoft Excel export of the Google Sheets implementation. |


### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | B2 contains requestedSeats, B3 contains availableSeats, and B4 is a dropdown with TRUE and FALSE. B2 and B3 use plain text formatting to support invalid-input testing. |
| Rules | The sheet validates requestedSeats (integer 1-4), availableSeats (integer 0-100), and requestsOpen (TRUE or FALSE). Invalid inputs take priority. Closed requests are rejected, insufficient capacity is rejected, and valid requests are accepted. |
| Outputs | B6 calculates the status: ACCEPTED, REJECTED or INVALID. B7 calculates the explanatory message. Both cells update automatically when inputs change. |
| Sample data | B2=2, B3=5, B4=TRUE produces ACCEPTED and "Seat request accepted." Only fictional data is used. |
| Expressions | B6 and B7 contain Google Sheets formulas using IF, OR, REGEXMATCH, TO_TEXT, VALUE and IFERROR. The formulas implement the same validation order and output messages as the JavaScript version. |


### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Google Sheets represents dropdown values TRUE and FALSE as Boolean values. My first formula compared FALSE with the text "false", which incorrectly returned ACCEPTED for a closed event. | I updated B6 to compare `UPPER(TO_TEXT(B4))` with "TRUE" and "FALSE". I reran T9 and observed REJECTED — Requests are closed. |
| Google Sheets does not provide the same form interface as the HTML application. Users edit spreadsheet cells directly. | I created clearly labelled input cells B2-B4 and separate calculated output cells B6-B7. Both implementations follow the same feature contract. |
| CSV export does not preserve the complete formula-based implementation. | I exported the spreadsheet as `lowcode/event-seat-checker.xlsx` to retain formulas. Compatibility after opening the export in Excel has not yet been independently tested. |
| Users with editing access could accidentally overwrite formulas in B6 or B7. | I kept input and output cells separate. Protecting formula cells would be a useful future improvement. |


### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

The event data is fictional, but the Google Sheets calculations are real and were executed during testing.

No T1-T10 result was manually fabricated or simulated. Each result was produced by the formulas in B6 and B7.

The application does not create real reservations, update capacity, authenticate users or process payments. These features are intentionally outside the scope of the agreed contract.

The Excel export has been saved, but its behaviour after opening in Microsoft Excel has not yet been verified.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | requestedSeats=2, availableSeats=5, requestsOpen=true | ACCEPTED — Seat request accepted. | ACCEPTED — Seat request accepted. | PASS | ACCEPTED — Seat request accepted. | PASS |
| T2 | boundary | requestedSeats=1, availableSeats=1, requestsOpen=true | ACCEPTED — Seat request accepted. | ACCEPTED — Seat request accepted. | PASS | ACCEPTED — Seat request accepted. | PASS |
| T3 | boundary | requestedSeats=4, availableSeats=4, requestsOpen=true | ACCEPTED — Seat request accepted. | ACCEPTED — Seat request accepted. | PASS | ACCEPTED — Seat request accepted. | PASS |
| T4 | invalid | requestedSeats=0, availableSeats=5, requestsOpen=true | INVALID — Choose 1 to 4 seats. | INVALID — Choose 1 to 4 seats. | PASS | INVALID — Choose 1 to 4 seats. | PASS |
| T5 | invalid | requestedSeats=5, availableSeats=10, requestsOpen=true | INVALID — Choose 1 to 4 seats. | INVALID — Choose 1 to 4 seats. | PASS | INVALID — Choose 1 to 4 seats. | PASS |
| T6 | invalid | requestedSeats=2, availableSeats=-1, requestsOpen=true | INVALID — Enter a valid available seat count (0-100). | INVALID — Enter a valid available seat count (0-100). | PASS | INVALID — Enter a valid available seat count (0-100). | PASS |
| T7 | repeated | Check requestedSeats=2, availableSeats=5, requestsOpen=true twice | Both checks: ACCEPTED — Seat request accepted. Available seats remain 5. | Both checks: ACCEPTED — Seat request accepted. Available seats remained 5. | PASS | Both checks: ACCEPTED — Seat request accepted. Available seats remained 5. | PASS |
| T8 | error | requestedSeats=4, availableSeats=2, requestsOpen=true | REJECTED — Not enough seats. | REJECTED — Not enough seats. | PASS | REJECTED — Not enough seats. | PASS |
| T9 | error | requestedSeats=2, availableSeats=10, requestsOpen=false | REJECTED — Requests are closed. | REJECTED — Requests are closed. | PASS | REJECTED — Requests are closed. | PASS |
| T10 | invalid | requestedSeats=2, availableSeats=5, requestsOpen=empty | INVALID — Select whether requests are open. | INVALID — Select whether requests are open. | PASS | INVALID — Select whether requests are open. | PASS |


---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
