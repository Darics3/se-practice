# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| GitHub Copilot | Copilot Fusion (exact underlying model not independently verified) | Implemented the code-based build using Prompt 1, added tests and helped compare both builds using Prompt 2. | app/src files, contract.test.ts, lab-report.md, lowcode/README.md |
| Google Sheets | Free plan; built-in AI not used | Created the low-code version using formulas and manually tested T1-T8. | Exported to lowcode/smart-campus-lowcode.xlsx |
| ChatGPT | GPT-6 | Helped explain errors, debug Google Sheets formulas, prepare the report and write the reflection. | Suggested changes to lab-report.md, AI_USAGE.md and lowcode/README.md |


**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** no
<!-- Name anything you accepted without reading. -->
I reviewed the main availability logic, fixed booking data and automated contract tests. I did not inspect every line of every modified file.

**The contract and T1–T8's expected results were committed before either build:** yes

**No booking rule was changed to make one build pass:** yes

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** no
Copilot prepared the comparison claims. Their supporting evidence has not all been independently checked by me.
**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
I used ChatGPT (GPT-6) for Google Sheets debugging, report preparation, security-check explanations and the reflection draft.
**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
I did not review every implementation detail in App.tsx, bookingLogic.ts and the compatibility changes. I verified the main booking rules and ran the automated tests. I also used AI-generated text in parts of the comparison and report. Development time was not measured, and this limitation is disclosed in the report.
Signed: Darkhan Izbassarov
Date:02-12-2026
