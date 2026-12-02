# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.


| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| GitHub Copilot Chat | Fusion (`mai-code-2-flash`) | Read-only risk review (Task 4), identification of ten potential findings | None. The review did not modify files. |
| ChatGPT (web) | GPT-6 | Help with AGENTS.md, pattern assessment, risk classification, risk register, readiness audit and report structure | Suggested content for `project/AGENTS.md` and `report.md`; I applied edits manually. |
| ChatGPT (web) | GPT-6 | Guidance for R1 and R2 mitigations, regression tests and verification commands | Suggested changes to `availability.ts`, `bookingLogic.ts`, `contract.test.ts`, `overlap.ts` and `overlap.test.ts`; I applied edits manually. |
| ChatGPT (web) | GPT-6 | Assistance drafting the AI evidence appendix and a reflection draft | `report.md` was edited manually. |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no
Some findings were assessed using AI-assisted analysis without a separate independent check for every finding.
**Every change to `project/` was reviewed by me as a diff before I accepted it:** no
<!-- Name anything you accepted without reading. -->
I inspected the R1 diff and obtained the R2 diff, but I cannot confirm that I independently reviewed every changed line.
**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
<!-- Say which. The brief asks you to disclose a pasted file. -->
I pasted it into GitHub Copilot Chat.
**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:**  no
I have not completed a separate repository-wide check for sensitive information.

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
I used AI-generated wording for parts of the risk register, readiness audit and report before independently verifying every claim. I also used AI guidance for the R1 and R2 fixes, but verified those changes with automated tests and build checks.

Signed: Darkhan Izbassarov
Date: 02-12-2026
