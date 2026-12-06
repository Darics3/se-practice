# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.


| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT (web) | GPT-6 | Code-based implementation guidance, Google Sheets formulas, debugging, testing commands, report drafting and explanations | Suggested changes to code/app.js, code/validation.js and report.md. I applied the local edits myself. |
| GitHub Copilot Chat | Copilot Fusion (underlying model not disclosed) | Read-only code review across correctness, security, maintainability, testing and failure handling | None during the review |


**The low-code platform's built-in AI:** not used:
<!-- Say what it generated, and what you changed afterwards. -->
Google Sheets was configured manually with AI-assisted guidance.
**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes

**The eight test cases in report.md §5 were written before I built either version:** yes

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** yes

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** no

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
I used AI guidance for the nested formulas in Google Sheets. I independently tested their outputs using T1–T10, but I have not separately audited every formula expression. I also used AI assistance to draft several report sections. Some findings and conclusions still require my own review and wording.
My repository includes the student identification needed for the academic submission, but no real booking records, payment details or production credentials were used.
Signed: Darkhan Izbassarov
Date: 06-12-2026
