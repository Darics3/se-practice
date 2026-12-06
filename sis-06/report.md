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

I used GitHub Copilot Chat in VS Code in Ask mode for a read-only code review.

I provided the source files from the code-based Event Seat Request Checker: app.js, validation.js, logic.js, output.js, index.html, and README.md.

I explicitly instructed Copilot not to modify files, execute commands, or install packages.

After receiving the review, I ran `git status --short` in PowerShell. The output was empty, confirming that no tracked or untracked file changes were present.

I then independently investigated the findings using source inspection and Node.js commands. I did not automatically accept all AI suggestions.

What you sent, exactly:

```text
Act as a read-only software reviewer for my Event Seat Request Checker application.

Review the attached source files in five areas:
1. Correctness
2. Security
3. Maintainability
4. Testing
5. Failure handling

Identify at least 6 potential findings across these areas.

For each finding, provide:
- Finding ID (F1, F2, ...)
- Category
- Affected file and function
- Concrete evidence from the source
- Potential consequence
- Steps I can independently use to verify it
- Whether the finding is directly supported by the provided code or remains a hypothesis

Prioritize meaningful, reproducible issues that can be fixed with small, targeted changes.

Do not modify any files, execute commands, install packages, or claim tests were run. This is a strictly read-only review.

Do not invent vulnerabilities or successful test results. If the evidence is insufficient, explicitly say so.
```

The answer, pasted unedited:

```text
Findings
F1 — Missing DOM guards in form submission
Category: Failure handling
Affected file/function: app.js — module-level DOM lookups and submit listener
Evidence: form, requestedInput, availableInput, and requestsOpenInput are retrieved and used directly. Only event is handled; no check verifies that these elements exist.
Potential consequence: Loading app.js with a modified, incomplete, or incorrectly deployed HTML page causes a TypeError or prevents the submit handler from working.
Verification: Independently load a copy of app.js on a page without seat-form, or remove one field from index.html and open the page in a browser’s developer-tools console.
Support level: Directly supported. The lack of guards is visible in the source.
F2 — Exported validation function may reject or crash on malformed caller input
Category: Failure handling
Affected file/function: validation.js — validateInputs()
Evidence: validateInputs(input) immediately accesses input.requestedSeats. There is no check that input is an object or that required properties exist.
Potential consequence: Calling validateInputs(null), validateInputs(undefined), or a non-object argument throws rather than returning an INVALID result.
Verification: In a separate JavaScript environment, call validateInputs(null) or validateInputs({}) and inspect whether it throws or returns a structured result.
Support level: Hypothesis for external callers; direct for the missing guard. Normal app.js usage provides an object, so browser behavior is not necessarily affected.
F3 — Form element mismatch can occur silently
Category: Maintainability
Affected file/function: app.js and index.html
Evidence: app.js selects elements by four hard-coded IDs, while index.html defines those IDs separately. There is no shared contract or automated check connecting them.
Potential consequence: Renaming or removing an ID in the HTML breaks the JavaScript without an immediate build-time or test failure.
Verification: Independently rename one HTML ID and compare the browser behavior with the source references in app.js.
Support level: Directly supported. The duplicated ID contract is explicit.
F4 — Missing stylesheet reference
Category: Maintainability
Affected file/function: index.html — stylesheet declaration
Evidence: index.html links ./style.css, but style.css is not included in the provided file set or mentioned in the README project structure.
Potential consequence: A deployment of only the supplied files will show unstyled HTML, or the browser will request a missing resource.
Verification: Inspect the browser network tab or served directory for /style.css and confirm whether an HTTP error is returned.
Support level: Directly supported by the provided source set; runtime absence would require deployment inspection.
F5 — Result output can fail silently
Category: Failure handling
Affected file/function: output.js — showResult()
Evidence: If either result-status or result-message is missing, showResult() returns immediately without fallback feedback or an error.
Potential consequence: The initial NOT CHECKED text remains visible even after a request is processed, misleading the user about whether a result was generated.
Verification: Independently render output.js in a page lacking one of the two output elements, call showResult() with an accepted result, and observe the unchanged page.
Support level: Directly supported.
F6 — Validation and output rules are duplicated across modules
Category: Maintainability
Affected file/function: validation.js, logic.js, and output.js
Evidence: Allowed ranges, status strings, and several message strings are repeated in different files rather than centralized.
Potential consequence: Changing a range or message in one module may leave the HTML, validation, logic, or output behavior inconsistent.
Verification: Independently change one validation message or boundary and check whether every user-facing location still matches the feature contract.
Support level: Directly supported.
F7 — No automated test code or runnable test suite is included
Category: Testing
Affected file/function: Not function-specific; project-wide test coverage
Evidence: The README refers to T1-T10 in report.md, but no test runner, test file, package script, or test harness is present in the provided code set.
Potential consequence: Regressions can be merged without any repeatable automated verification.
Verification: Confirm whether the project supports a test command or contains test files; none are listed in the README or tagged source.
Support level: Directly supported by the provided files.
F8 — Reported test coverage has boundary gaps and may be unverifiable
Category: Testing
Affected file/function: Validation behavior in validation.js
Evidence: The common test table does not include decimal requested values, available-seat values above 100, text values, or whitespace cases, although the acceptance criteria mention non-integer input. The report claims T1-T10 passed, but no execution artifacts or test implementation are attached.
Potential consequence: Critical parser branches may remain untested, and the recorded PASS results cannot be independently reproduced from the provided files.
Verification: Independently enter 1.5, 2.5, 101, abc, and whitespace-wrapped numeric strings and compare the displayed result with the documented contract.
Support level: Coverage gap is directly supported. Whether the reported tests were actually run is hypothesis/unsupported from this source-only review.
F9 — Client-side only logic is not suitable as an enforcement boundary
Category: Security
Affected file/function: logic.js — checkSeatRequest()
Evidence: The entire decision occurs in browser JavaScript. Any user can modify the inputs or call checkSeatRequest() with arbitrary values in developer tools. The README explicitly states that this is fictional and does not reserve seats.
Potential consequence: The checker cannot enforce availability or admission rules if adapted for real reservations without server-side validation and authoritative capacity storage.
Verification: Open the page, use browser developer tools, and call checkSeatRequest() directly with chosen values to confirm that the function is client-controlled.
Support level: Directly supported implementation fact; consequence is a hypothesis outside the explicitly fictional scope.
Summary
The strongest findings are the missing DOM guards, silent output fallback, missing stylesheet, lack of runnable automated tests, and incomplete parser-test coverage. No clear XSS issue is visible because the output code uses textContent rather than HTML injection.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).


| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | F1: Missing DOM guards | failure handling | Inspected app.js and tested with missing DOM elements in Node.js. | confirmed | app.js threw TypeError when the form was missing. |
| 2 | F2: Malformed input crashes validation | failure handling | Called validateInputs(null) in Node.js before fixing the issue. | confirmed | validation.js threw TypeError when input was null. |
| 3 | F3: Hard-coded HTML IDs | maintainability | Compared element IDs in index.html and app.js. | plausible | The files depend on matching IDs, but a separate deployment failure was not reproduced. |
| 4 | F4: Missing stylesheet | maintainability | Ran Test-Path on code/style.css. | unsupported | style.css exists. Copilot incorrectly reported that the stylesheet was missing. |
| 5 | F5: Silent output failure | failure handling | Inspected output.js and called showResult with missing output elements. | confirmed | output.js returned without displaying feedback. |
| 6 | F6: Repeated status strings | maintainability | Inspected validation.js, logic.js and output.js. | confirmed | Confirmed by inspecting code/validation.js, code/logic.js and code/output.js. Status values are repeated across modules. |
| 7 | F7: Missing automated test files | testing | Reviewed the application files and the documented manual test suite. | plausible | T1-T10 were executed, but no persistent automated application test suite was identified. |
| 8 | F8: Missing parser boundary cases | testing | Compared the T1-T10 table with validation.js rules. | confirmed | Confirmed by comparing the T1-T10 test cases in section 5 with the validation rules in code/validation.js. Decimal and text inputs were not explicitly included in the original test suite. |
| 9 | F9: Client-side decisions | security | Inspected logic.js and the application architecture. | confirmed | logic.js runs in the browser without server-side reservation enforcement. |



### 6.3 The first fix

**Finding:** #1 — Missing DOM guards in form submission.

**What I changed, and why:**
I modified `code/app.js` to check whether all four required HTML elements exist before registering the submit event listener.

Previously, the application directly called `form.addEventListener()` without checking whether `form` was null. This caused an unhandled TypeError when the required form was missing.

Now, the application logs a clear error message if any required element is missing, instead of attempting to use a null reference.

The fix was saved in commit `294f8c8`.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/app.js b/sis-06/code/app.js
index 198fa2a..f206f5f 100644
--- a/sis-06/code/app.js
+++ b/sis-06/code/app.js
@@ -7,20 +7,27 @@ const requestedInput = document.getElementById("requested-seats");
 const availableInput = document.getElementById("available-seats");
 const requestsOpenInput = document.getElementById("requests-open");

-form.addEventListener("submit", (event) => {
-  // Prevent the page from reloading
-  event.preventDefault();
+// Check that all required HTML elements exist before using them.
+if (!form || !requestedInput || !availableInput || !requestsOpenInput) {
+  console.error(
+    "Event Seat Request Checker: required form elements are missing."
+  );
+} else {
+  form.addEventListener("submit", (event) => {
+    // Prevent the page from reloading
+    event.preventDefault();

-  // 1. Collect the user's input
-  const input = {
-    requestedSeats: requestedInput.value,
-    availableSeats: availableInput.value,
-    requestsOpen: requestsOpenInput.value,
-  };
+    // 1. Collect the user's input
+    const input = {
+      requestedSeats: requestedInput.value,
+      availableSeats: availableInput.value,
+      requestsOpen: requestsOpenInput.value,
+    };

-  // 2. Check the request using business logic
-  const result = checkSeatRequest(input);
+    // 2. Check the request using business logic
+    const result = checkSeatRequest(input);

-  // 3. Display the decision
-  showResult(result);
-});
+    // 3. Display the decision
+    showResult(result);
+  });
+}
```

The re-test (the real output, or the T-cases run again and their results):

```text
Command:
node --input-type=module -e "globalThis.document={getElementById:()=>null}; try { await import('./code/app.js'); console.log('PASS: no unhandled exception'); } catch(e) { console.log('FAIL:',e.message); }"

Actual output:
Event Seat Request Checker: required form elements are missing.
PASS: no unhandled exception

Additional checks:
node --check .\code\app.js — passed without errors.
git diff --check — passed without errors.
```

### 6.4 The second fix

**Finding:** #2 — Malformed input causes a TypeError in validateInputs().

**What I changed, and why:**
I modified `code/validation.js` to check whether the input is a valid object before accessing its properties.

Previously, calling `validateInputs(null)` caused a TypeError because the function immediately accessed `input.requestedSeats`.

I added a guard that rejects null, undefined, primitive values and arrays. Instead of throwing an exception, the function now returns an INVALID result with the existing validation message.

This improves failure handling without changing the normal seat request rules.

The fix was saved in commit `e367759`.

The diff (`git diff`), or `not feasible` and why:

```diff
diff --git a/sis-06/code/validation.js b/sis-06/code/validation.js
index 47c4244..c4e8680 100644
--- a/sis-06/code/validation.js
+++ b/sis-06/code/validation.js
@@ -20,6 +20,15 @@ function parseInteger(value) {
 }

 export function validateInputs(input) {
+
+  // Reject missing or malformed input objects safely.
+  if (input === null || typeof input !== "object" || Array.isArray(input)) {
+    return {
+      valid: false,
+      status: "INVALID",
+      message: "Choose 1 to 4 seats.",
+    };
+  }
   const requestedSeats = parseInteger(input.requestedSeats);

   if (requestedSeats === null || requestedSeats < 1 || requestedSeats > 4) {
diff --git a/sis-06/code/validation.js b/sis-06/code/validation.js
index c4e8680..dbe07eb 100644
--- a/sis-06/code/validation.js
+++ b/sis-06/code/validation.js
@@ -22,7 +22,7 @@ function parseInteger(value) {
 export function validateInputs(input) {

   // Reject missing or malformed input objects safely.
-  if (input === null || typeof input !== "object" || Array.isArray(input)) {
+  if (input == null || typeof input !== "object" || Array.isArray(input)) {
     return {
       valid: false,
       status: "INVALID",
```

The re-test (the real output, or the T-cases run again and their results):

```text
Command: node --check .\code\validation.js
Result: Passed without errors.

validateInputs(null):
{ valid: false, status: 'INVALID', message: 'Choose 1 to 4 seats.' }

validateInputs(undefined):
{ valid: false, status: 'INVALID', message: 'Choose 1 to 4 seats.' }

validateInputs({}):
{ valid: false, status: 'INVALID', message: 'Choose 1 to 4 seats.' }

Regression tests:
T1: { status: 'ACCEPTED', message: 'Seat request accepted.' }
T9: { status: 'REJECTED', message: 'Requests are closed.' }

git diff --check: Passed without errors.
```

**Post-fix regression testing:**

After implementing fixes F1 and F2, I reran all ten common test cases using Node.js and the actual `checkSeatRequest()` function.

```text
T1: PASS - ACCEPTED
T2: PASS - ACCEPTED
T3: PASS - ACCEPTED
T4: PASS - INVALID
T5: PASS - INVALID
T6: PASS - INVALID
T7: PASS - ACCEPTED
T8: PASS - REJECTED
T9: PASS - REJECTED
T10: PASS - INVALID
TOTAL: 10/10 PASS
```

For T7, I called the function twice with the same inputs and checked that the input object remained unchanged.

All expected statuses and messages matched the actual results.

This regression test verifies the JavaScript business logic. It does not replace a complete browser UI retest.


---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Input validation rules, seat request decisions, status messages, JavaScript source code, and Google Sheets formulas in B6 and B7. The application uses fictional event data and does not store real reservations. |
| Trust boundaries | User-entered values are untrusted and must be validated before the JavaScript application makes a decision. Google Sheets input cells are separated from formula-based output cells. The Google Sheets file is accessible only to my account. |
| Attack surfaces | HTML input fields, the requests-open dropdown, JavaScript functions that accept input objects, editable spreadsheet cells, spreadsheet sharing settings, and exported project files. |
| Likely misuse | Entering invalid numbers or malicious HTML-like strings, changing available seat counts, overwriting spreadsheet formulas, sharing editing access unintentionally, or treating the educational checker as a real reservation system. |


### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | I inspected validation.js and output.js to check input validation and safe output handling. | ok | Six malformed-input tests returned INVALID (6/6 PASS). The application uses textContent to display results. |
| Injection or XSS | I checked the JavaScript files for dangerous DOM operations and tested HTML-like input strings. | ok | A PowerShell search found no innerHTML, eval(), document.write or new Function usage. Two HTML/XSS-like payloads were rejected as INVALID. |
| Permissions | I inspected the client-side application's capabilities and the Google Sheets access settings. | ok | The spreadsheet is accessible only to my account. The JavaScript checker has no privileged operations or real booking access. It does not provide production authorization. |
| Public sharing | I checked the Google Sheets sharing configuration. | ok | General access is restricted. The sheet is available only to me, and public editing is not enabled. |
| Secrets | I searched JavaScript, HTML, CSS and Markdown files for common credential-related keywords. | ok | The PowerShell search for api_key, secret, password, token and authorization returned no matches. This limited search does not guarantee that all possible secrets are absent. |


### 7.3 SAST, DAST and SCA


| Method | What I checked | Result | Evidence |
| --- | --- | --- | --- |
| SAST | Inspected JavaScript source files for potentially dangerous operations such as innerHTML, eval(), document.write and new Function. | ok | PowerShell Select-String search returned no matches. output.js uses textContent for displaying results. |
| DAST | Executed six malformed-input tests against my own JavaScript business-logic function. | ok | HTML-like payloads, decimals, text values, capacity above 100 and an invalid open-status value all returned INVALID. Result: 6/6 PASS. This was function-level dynamic testing, not a full browser penetration test. |
| SCA | Inspected the code directory for common dependency manifest and lock files. | n/a | No package.json, package-lock.json, yarn.lock, pnpm-lock.yaml, requirements.txt or pyproject.toml files were found. The application uses vanilla JavaScript without declared third-party packages. |


### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

I used GitHub Copilot Chat in Ask mode for the code review. I provided six project files and explicitly instructed the assistant not to modify files, execute commands, or install packages. After the review, I verified that `git status --short` showed no changes.

A prompt-injection risk could arise if an AI assistant treats malicious instructions inside source files or documentation as commands. I treated Copilot's findings as suggestions and checked them independently.

My Event Seat Request Checker does not send user-entered form data to an AI model, so its normal input fields are not a direct prompt-injection entry point.


---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes


| Phase | Code-Based (minutes) | Low-Code (minutes) |
| --- | --- | --- |
| Setup | Not recorded | Not recorded |
| Implementation | Not recorded | Not recorded |
| Debugging | Not recorded | Not recorded |
| Testing | Not recorded | Not recorded |

**Measurement note:** I did not record the duration of each phase during the original development. Therefore, I cannot report accurate historical times. I have marked these values as not recorded instead of presenting estimates as measurements.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.


| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 10/10 PASS | 10/10 PASS | Section 5 contains the same ten tested cases for both implementations. |
| Customization | Rules can be changed in validation.js and logic.js. | Rules are changed through formulas in B6 and B7. | The JavaScript source files and exported spreadsheet show the two configurations. |
| Maintainability | Source changes are tracked through Git commits and diffs. | Formula changes require spreadsheet editing and re-exporting. | Commits 294f8c8 and e367759 document two JavaScript fixes. The Google Sheets FALSE formula also required correction. |
| Security controls | Input validation and textContent are used. | Restricted sharing and formula-based input checks are used. | Section 7 documents six invalid-input tests, source inspection and restricted Sheets access. |
| Portability and versioning | Standard HTML, CSS and JavaScript files are version-controlled in Git. | An XLSX export is available, but Excel formula compatibility was not independently verified. | code/ contains the source files; lowcode/event-seat-checker.xlsx contains the spreadsheet export. |
| Cost | No paid subscription was used. | A free Google account was used. | The implementation used vanilla JavaScript and free Google Sheets. |



### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->
I would select the Code-Based JavaScript approach for the Event Seat Request Checker. Both implementations passed all 10 functional tests, but JavaScript provides better control over the source code and its changes. The application separates validation, business logic, and output into different files, making maintenance easier. During the AI review, I fixed two confirmed issues and documented both changes using Git commits. Google Sheets also worked correctly, but its formulas are harder to review through Git, and Excel compatibility has not been verified. Therefore, JavaScript is my preferred approach for future development and maintenance.
---

## 9. Task 8 — final engineering decision

### 9.1 Summary


| | |
| --- | --- |
| Confirmed defects | F1: Missing DOM element guards in app.js caused a TypeError. F2: validateInputs(null) caused a TypeError. F5: showResult() can silently return when output elements are missing. Google Sheets initially handled FALSE incorrectly. |
| Fixes | F1 was fixed in commit 294f8c8 by adding DOM element checks. F2 was fixed in commit e367759 by validating the input object. The Google Sheets FALSE issue was fixed using UPPER(TO_TEXT(B4)). Post-fix JavaScript tests: 10/10 PASS. |
| Remaining limitations | No real reservations, database, authentication, or server-side capacity enforcement. Excel export compatibility has not been verified. Original development times were not recorded. |
| Residual security risks | Client-side decisions cannot enforce real bookings. F5 remains unresolved. Users with Google Sheets editing access could overwrite formulas. Comprehensive browser-level security testing has not been performed. |


### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->
I selected Ready with conditions because the application works correctly for educational demonstrations. Both JavaScript and Google Sheets passed all 10 functional tests. The JavaScript implementation also passed 10 regression tests after fixing issues F1 and F2. However, the application is not suitable for real reservations because it lacks server-side validation and a database. The remaining issue F5 may prevent users from seeing results when output elements are missing. Before using the application for real events, I would fix F5 and implement secure server-side booking logic.
---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->
<!-- Write your reflection below this line -->
During this assignment, I learned that AI can help with software development, but its suggestions should always be checked. ChatGPT helped me understand the requirements and build two versions of the Event Seat Request Checker. I also used GitHub Copilot to review my JavaScript code.

Copilot identified nine potential issues. Some were useful because I could reproduce them myself. For example, the application crashed when HTML elements were missing, and validateInputs(null) caused a TypeError. I fixed both problems and saved them in separate Git commits.

However, Copilot also claimed that style.css was missing. I checked the project and discovered that the file actually existed. This showed me that AI can make mistakes even when its explanations sound convincing.

Both JavaScript and Google Sheets passed all ten functional tests. I also discovered a problem with the FALSE value in Google Sheets and corrected the formula. After the JavaScript fixes, all ten regression tests passed again.

One mistake I made was not recording development time. Next time, I would measure each phase from the beginning.
**Next improvement:**I would add automated tests to detect problems earlier and make future changes safer.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | GitHub Copilot Chat (Ask mode), December 6, 2026 |
| Exact model | [INSERT THE EXACT MODEL SHOWN IN COPILOT] |
| Prompt (summary) | I asked Copilot to perform a strictly read-only review of the Event Seat Request Checker. The review covered correctness, security, maintainability, testing, and failure handling. I requested at least six findings with evidence and verification steps, without modifying any files. The full original prompt is recorded in section 6.1. |
| Output I used | Copilot produced nine candidate findings (F1-F9). I investigated its suggestions and selected F1 (missing DOM guards) and F2 (malformed input handling) for correction. |
| Problems I found in it | Copilot incorrectly claimed that style.css was missing (F4). I verified that the file existed. Some other findings described potential risks rather than reproduced failures, so they required independent investigation. |
| Changes I made | I added checks for missing HTML elements in app.js and an input-object guard in validation.js. The fixes were saved in separate commits 294f8c8 and e367759. |
| Verification sources | PowerShell Test-Path confirmed style.css exists. Node.js tests reproduced F1 and F2 before the fixes and confirmed the corrected behaviour. Git status confirmed the original AI review made no file changes. Post-fix regression tests passed 10/10. |


### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT, December 6, 2026 |
| Exact model | GPT-6 |
| Prompt (summary) | I shared the contents of validation.js and logic.js while investigating finding F2. I needed to fix the TypeError caused by validateInputs(null) without breaking the existing validation rules. |
| Output I used | ChatGPT suggested checking whether input is null, a non-object value, or an array before accessing input.requestedSeats. It also provided Node.js commands for testing the correction. |
| Problems I found in it | The suggested code alone did not prove that the defect was fixed or that existing behaviour was preserved. It required actual execution and regression testing. |
| Changes I made | I added the input-object guard to validation.js and kept the original seat validation rules. I saved the fix in commit e367759. |
| Verification sources | node --check validation.js completed without errors. validateInputs(null), validateInputs(undefined), and validateInputs({}) returned INVALID without exceptions. T1 returned ACCEPTED, T9 returned REJECTED, and the complete post-fix business-logic regression suite passed 10/10. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.


| Check | Why it stays |
| --- | --- |
| L13 | I did not measure the time spent on setup, implementation, debugging and testing for the two implementations. The original development times cannot be reconstructed accurately. I reported them as "Not recorded" in section 8.1 rather than inventing measurements. |
