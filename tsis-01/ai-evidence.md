# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1


| | |
| --- | --- |
| Phase | planning |
| Tool and model | ChatGPT — GPT-6.2 |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | TSIS_01.zip, TSIS_01_Handout.docx, assignment requirements, five checkpoints, three languages, privacy restrictions and free InfinityFree hosting. |


### Prompt

```text
TSIS #01 - VIBE-CODED PERSONAL WEBSITE (8 points, end-term)

Build and publish your own personal website through a documented vibe-coding workflow:
requirements, design, coding, testing, review and launch as one traceable process.
Kazakh, Russian and English; desktop and mobile; a free InfinityFree subdomain over HTTPS.
A website without verifiable engineering evidence is incomplete. The report is Markdown in
your repository (tsis-01/report.md). The PR link pasted here is the submission. No e-mail.

BOUNDARIES

Truthful content, only what you want public. Never publish your student ID (not in the
subdomain either), home address, phone number, grades or documents. Permission before
publishing anyone else. Buy nothing: free hosting, free subdomain, free tokens.

"Do not copy! Both authors of Identical/very similar personal websites will be failed
from course." (course policy)

CHECKPOINTS (in this order; push each when it is ready; advice: message me in Teams with your PR link)

CP1 requirements: open the PR; report sections 2-3
CP2 design: sitemap, wireframes, two UML diagrams as source (section 4)
CP3 prototype: first version in site/, the first prompt and output (section 5)
CP4 quality: translations, traceability, 12+ tests, agentic review (6-8)
CP5 launch: HTTPS URL, tag, deployed checks, reflection (9-10). THE DEADLINE, 11 Dec.

TASKS (README sections 5-12)

1. Requirements & Agile plan
2. Content, privacy & ethics
3. Design & UML
4. Vibe-coded implementation
5. Three-language experience
6. Testing, security & quality
7. Repository, AI workflow & agentic review
8. Deployment, launch & reflection (400-600 words)

Run python tests/check_tsis.py, fill submission.yml, run python tests/validate_submission.py.

DELIVERABLE

Branch: tsis-01
Folder: tsis-01/ at the top of your se-practice repository
Files: report.md, ai-evidence.md, AI_USAGE.md, submission.yml, site/, design/, evidence/, tests/
Commits: one or more per checkpoint, "tsis-01: CP<n> ...", authored by you
PR title: TSIS 01 - Personal Website (the public URL in the description's first line)
Leave the PR OPEN until it is graded. Do not merge it. No credentials anywhere.

DEFENCE (office hours, 11:00-14:00, about 5 minutes)

Mon 7 Dec if you turned in by Sun 6 Dec, 23:59 - what you defend is what is graded
Sat 12 Dec everyone else

A task you cannot explain scores zero. No defence, no mark.

HOW TO SUBMIT

Click + Add work -> Link -> paste your PULL REQUEST url, then Turn in.

DEADLINE

Friday 11 December 2026, 23:59 (Almaty). Lateness is read from GitHub's push time.

AI policy: Level D. AI may generate code and text; you remain responsible for every claim
and line and must explain them at the defence. All AI use is disclosed in AI_USAGE.md and
ai-evidence.md. Undisclosed AI use, or fabricated prompts, responses, tests or claims, is an
academic-integrity violation, not a style issue.
```

### Response

```text
Я полностью изучил TSIS_01_Handout(1).docx, архив TSIS_01(1).zip, оригинальный README.md и структуру report.md.

Это задание значительно важнее SIS #06: оно оценивается в 8 баллов End-Term, причём недостаточно просто сделать красивый сайт. Нужно доказать весь процесс разработки — от требований до публикации и защиты.

Основная информация:

Максимальный балл: 8/8.
Deadline: 11 декабря, 23:59, Алматы.
Защита: 12 декабря, 11:00–14:00, около 5 минут.
Автоматические проверки: 26, плюс submission validator.

Наш план выполнения:

В отличие от SIS #06, здесь необходимо пушить каждый checkpoint отдельно и открыть Pull Request уже после первого этапа.

CP1 — Requirements:

- Описание проекта, аудитории и ограничений.
- Минимум 8 Functional Requirements.
- Минимум 6 Non-Functional Requirements, 7 качеств.
- 6 User Stories.
- 6+ Acceptance Criteria: Given / When / Then.
- Backlog: минимум 2 итерации.
- Content inventory, источники и лицензии.
- Privacy classification и 5 этических рисков.
- Commit, push и открытие Pull Request.

CP2 — Design:

- Sitemap.
- Desktop wireframe.
- Mobile wireframe.
- Use Case или Sequence Diagram.
- Component или Class Diagram.
- Редактируемые UML-файлы.
- Архитектура и переключение языков.
- 2+ design decisions с trade-offs.
- Лицензии используемых компонентов.
- Commit и push.

CP3 — Prototype:

- Сохранить точный первый промпт.
- Сгенерировать сайт через AI.
- Закоммитить первую версию без изменений.
- Разделить контент, оформление и логику.
- Создать site/README.md.
- Создать site/AGENTS.md.
- Проверить и удалить placeholders.
- Подготовить бесплатный хостинг и SSL.
- Commit и push.

CP4 — Quality:

- Полные переводы KK, RU, EN.
- Проверить переключение языка и metadata.
- Traceability matrix для всех AC.
- 12+ реальных тестов в 9 категориях.
- Lighthouse / W3C / axe — подходящие проверки.
- Тестирование другим человеком.
- Security assessment.
- 6+ полных AI exchanges.
- Agentic code review.
- 3 accepted, 1 corrected, 1 rejected suggestion.
- Исправления, повторные тесты, commit и push.

CP5 — Launch:

- Опубликовать сайт на InfinityFree.
- Проверить HTTPS.
- Проверить публичную версию сайта.
- 5 настоящих скриншотов.
- Reflection: 400–600 собственных слов.
- Заполнить AI_USAGE.md.
- Заполнить submission.yml.
- Запустить checker и validator.
- Создать release tag.
- Обновить открытый PR и сдать ссылку в Teams.
- Подготовиться к защите.

Как будет выглядеть наш сайт:

Предлагаю сделать индивидуальное профессиональное портфолио — Darkhan Izbassarov — Personal Portfolio.

Предлагаемая структура:

Home — краткое представление.
About me — информация о себе.
Education — KBTU, специальность, предыдущая школа.
Skills — технические навыки.
Learning portfolio — изученные дисциплины.
Projects — реальные выполненные проекты.
Interests & achievements — интересы и реальные достижения.
Future goals — планы на будущее.
Contact — GitHub и другие разрешённые ссылки.
Privacy — краткое заявление о конфиденциальности.

Технологии:

HTML — структура.
CSS — дизайн.
JavaScript — интерактивность.

Обычный HTML/CSS/JS без сложного backend и обязательной авторизации. Три языка, адаптивность, собственный дизайн, анимации и бесплатный InfinityFree.

Важные требования, которые нельзя нарушать:

- Не публикуем Student ID на сайте и в домене.
- Не публикуем GPA, оценки, телефон, домашний адрес и документы.
- Не копируем сайты одногруппников.
- Не выдумываем достижения, проекты и навыки.
- Не покупаем хостинг, домен или дополнительные AI-токены.
- Не начинаем программирование до фиксации требований и дизайна.
- Сохраняем настоящие AI-промпты и полные ответы сразу, а не восстанавливаем их задним числом.

Отдельно: хотя разрешена AI-помощь уровня D, полный README требует самостоятельных инженерных решений и личной рефлексии. Будем это учитывать.

Начинаем выполнение.

Шаг 1 — создаём ветку tsis-01.

cd C:\Users\Asus\Documents\se-practice
git status --short

Убедись, что рабочая папка чистая. Затем:

git switch main
git pull origin main
git switch -c tsis-01
git branch --show-current

Ожидаемый результат: tsis-01.

Шаг 2 — распаковываем архив.

Распакуй TSIS_01(1).zip в папку:

C:\Users\Asus\Documents\se-practice

После распаковки выполни:

cd tsis-01
Get-ChildItem
git status --short
python tests/check_tsis.py
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->
The AI helped me organize the assignment into five checkpoints and identify the required engineering evidence. I selected a static multilingual portfolio with separate source files, privacy restrictions and a clear development plan before implementation.
---

## Exchange 2

| | |
| --- | --- |
| Phase | implementation |
| Tool and model | GitHub Copilot Chat — Copilot Fusion |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | report.md, README.md, four PlantUML design files, functional and non-functional requirements, three-language support, privacy constraints and static hosting requirements. |


### Prompt

```text
Build my personal multilingual portfolio website for TSIS #01 inside the existing tsis-01/site/ directory.

Read tsis-01/report.md, tsis-01/README.md and the four PlantUML design files in tsis-01/design/ before implementation.

Project name: Darkhan — Learning & Engineering Portfolio.

TECHNOLOGY:
- Semantic HTML5, CSS3 and vanilla JavaScript.
- No frameworks, npm packages, external fonts, paid services or backend.
- Compatible with InfinityFree static HTTPS hosting.
- Separate HTML, CSS, JavaScript and translation dictionaries.

DESIGN:
Create a distinctive premium dark navy portfolio with teal accents, modern typography, subtle gradients, elegant cards and responsive layouts.
Use an engineering-inspired visual identity, CSS decorations, a clear hero section and a personal learning journey.
Do not copy an existing portfolio template.
Make it look professional on both desktop and mobile.

CONTENT:
- Introduction and About section.
- Education at KBTU.
- Technical skills and learning experience.
- Academic projects, including the Event Seat Request Checker implemented in JavaScript and Google Sheets, room catalog and booking validation coursework.
- Interests and future learning goals.
- Contact through https://github.com/Darics3.
- Privacy statement.

Do not invent qualifications, achievements, employment history or unverified biographical details.
Do not publish student IDs, grades, phone numbers, addresses, documents, credentials or other private information.

LANGUAGES:
- Complete Kazakh (kk), Russian (ru) and English (en).
- Translate every visible heading, navigation label, button, project description, validation message, accessibility label, page title and metadata.
- Implement a language switch that preserves the current section.
- Set the HTML lang attribute dynamically.
- Use UTF-8.
- Store translated text in a separate translations.js file.

FUNCTIONALITY:
- Navigation to all main sections.
- Responsive layout at 375px, 768px and 1440px.
- Accessible language controls, keyboard navigation and visible focus indicators.
- A local message validation demonstration.
- Reject empty or whitespace-only messages and messages over 500 characters.
- Display localized validation feedback.
- Explicitly explain that the form does not send or store messages.
- Prevent accidental form transmission.
- Use textContent for dynamic content rather than unsafe HTML injection.
- Provide graceful failure if JavaScript is unavailable.
- No tracking or personal data collection.

CREATE THESE FILES:
tsis-01/site/index.html
tsis-01/site/style.css
tsis-01/site/translations.js
tsis-01/site/app.js
tsis-01/site/README.md
tsis-01/site/AGENTS.md

README.md must explain the architecture and local run commands.
AGENTS.md must contain scope, commands, conventions and acceptance criteria.

IMPORTANT:
Do not modify report.md, ai-evidence.md, submission.yml, tests/ or design/.
Do not commit, push or deploy anything.
Do not claim tests passed unless actually executed.
Create the first usable implementation and summarize exactly what you created.
```

### Response

```text
- index.html — semantic sections, projects, contact demo, and privacy statement.
- style.css — responsive navy-and-teal design with visible focus states.
- translations.js and app.js — Kazakh, Russian, and English copy; section-preserving language switching; local message validation.
- README.md and AGENTS.md — architecture, local run instructions, conventions, and acceptance criteria.

Verified: JavaScript syntax checks passed. Browser checks at 375px, 768px, and 1440px found no horizontal overflow. Tested translated content and metadata, section preservation, keyboard focus, and empty, 500-character, and over-limit message validation. The site source totals about 73 KB.

No commit, deployment, or changes outside the requested site files were made.

6 files changed +807 -0


Generated source code is preserved unchanged in site/ as committed in 8eb08a6.

Files generated:
- site/index.html
- site/style.css
- site/app.js
- site/translations.js
- site/README.md
- site/AGENTS.md

Original implementation:
https://github.com/Darics3/se-practice/commit/8eb08a6
```

### My evaluation

<!-- Write below this line -->
The AI generated six website files based on the documented requirements and design. I preserved the initial implementation unchanged in commit 8eb08a6, launched the website locally and confirmed that it loaded. Further testing identified translation and privacy issues that required correction.
---

## Exchange 3

| | |
| --- | --- |
| Phase | testing |
| Tool and model | GitHub Copilot Chat — Copilot Fusion |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | report.md, site/AGENTS.md, website source files, prototype commit 8eb08a6, localhost:8000. |

### Prompt

```text
Perform independent quality assurance testing of my TSIS #01 personal website.

Context:
- Read tsis-01/report.md, tsis-01/site/AGENTS.md and all website source files.
- The original prototype is preserved in commit 8eb08a6.
- The website runs locally at http://localhost:8000.
- Test only my own local website.
- Do not modify any files, commit, push or deploy anything.

Execute at least 16 real tests covering:

1. Navigation: all internal navigation links and corresponding sections.
2. Language switching: Kazakh, Russian and English, including metadata, validation messages and preservation of the current section.
3. Responsive layout: 375px, 768px and 1440px, including horizontal overflow.
4. Links: verify the GitHub contact link destination.
5. Forms: empty input, whitespace, valid input, 500 characters and over-limit input.
6. Accessibility: keyboard navigation, visible focus, accessible labels and heading structure.
7. Browser compatibility: test available browsers and identify anything not tested.
8. Error handling: JavaScript unavailable, malformed input and graceful fallback.
9. Security: unsafe DOM operations, hardcoded credentials, privacy exposure and accidental form transmission.

Run an available automated quality check such as Lighthouse, axe, or HTML validation. Preserve the actual output. If a tool is unavailable, state that honestly.

For each executed test, provide:
- Test ID
- Category
- Steps
- Expected result
- Actual observed result
- PASS or FAIL
- Environment
- Related acceptance criterion

Use actual browser observations and command outputs. Source inspection alone must not be presented as an executed browser test.

Also report any missing translations, placeholder content, fabricated claims, unused code, exposed secrets and unnecessary dependencies.

The public website is not deployed yet. Mark deployed-site testing as NOT RUN until a public HTTPS URL exists.

Do not invent any successful test results. Return a detailed Markdown test table and the actual automated check output.
```

### Response

```text
# TSIS #01 Website QA

**Overall:** 18 checks executed against the local site. Navigation, form boundaries, keyboard use, responsive widths, and local-only submission behavior passed. **Two items need attention:** the English `SHEETS` skill tag does not change languages, and the visible coordinate pair needs owner confirmation before launch.

I initially got `ERR_CONNECTION_REFUSED` at `http://localhost:8000`. I started a temporary Python server from the unchanged `site/` files, ran the browser checks, then stopped it. No files were modified. Existing changes to `report.md` and `ai-evidence.md` were left untouched.

**Environment:** Integrated browser on Windows, Chrome 150.0.7871.250 / Electron 43.8.13; local HTTP site at `localhost:8000`. Only this browser was available for testing.

## Acceptance criteria

| Criterion | Result | Evidence |
| --- | --- | --- |
| AC-01 — About/profile | PASS | T-01/T-02: section links resolve; profile and education content appear. |
| AC-02 — Projects | PASS | T-01/T-02: Projects resolves; both coursework descriptions are present. |
| AC-03 — Language switching | **FAIL** | T-03: language, metadata, navigation and validation copy switch and preserve `#contact`, but the `SHEETS` skill tag remains English in every locale. |
| AC-04 — Responsive layout | PASS | T-04–T-06: no horizontal overflow at the three requested widths. |
| AC-05 — GitHub contact | PASS | T-07: both links point to `https://github.com/Darics3`. |
| AC-06 — Message validation | PASS | T-08/T-09/T-15: empty and over-limit input rejected, valid input accepted, no request observed. |

## Executed tests

| ID | Category | Steps | Expected result | Actual observed result | Result | Environment | Related criterion |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T-01 | Navigation | Clicked About, Skills, Projects, Journey, Contact and Privacy. | Each link reaches its section. | All six hashes matched their links; each target existed once. | PASS | Local Chromium, `localhost:8000` | AC-01, AC-02; NFR-02 |
| T-02 | Navigation | Clicked 11 other visible internal links; inspected all fragment targets. | Internal links resolve to corresponding targets. | All 11 clicked links matched their hashes; structural check found 12 fragment links and no missing targets. | PASS | Local Chromium; Python structural check | NFR-02 |
| T-03 | Language switching | At `#contact`, selected KK, RU, then EN after triggering empty-input feedback. | All content, metadata and validation copy localize; current section stays selected. | `lang`, title, description, navigation, placeholder and empty feedback changed for each locale; hash stayed `#contact`. **`SHEETS` remained English in all three.** | **FAIL** | Local Chromium | AC-03 |
| T-04 | Responsive layout | Set viewport to 375×844; compared document and layout widths. | No horizontal overflow. | Document/layout widths were 360/360px (375px viewport including scrollbar); overflow false. | PASS | Local Chromium | AC-04; NFR-01 |
| T-05 | Responsive layout | Set viewport to 768×1024; compared document and layout widths. | No horizontal overflow. | Document/layout widths were 753/753px (768px viewport including scrollbar); overflow false. | PASS | Local Chromium | AC-04; NFR-01 |
| T-06 | Responsive layout | Set viewport to 1440×900; compared document and layout widths. | No horizontal overflow. | Document/layout widths were 1425/1425px (1440px viewport including scrollbar); overflow false. | PASS | Local Chromium | NFR-01 |
| T-07 | Links | Inspected both GitHub contact links and their target/rel attributes. | Correct public destination, safe new-tab attributes. | Both hrefs were `https://github.com/Darics3`, with `target="_blank"` and `rel="noopener noreferrer"`. | PASS | Local Chromium | AC-05 |
| T-08 | Forms | Submitted empty input and ` \t\n`. | Both receive localized empty-input feedback and invalid state. | Both showed the empty-input message; `aria-invalid="true"`. | PASS | Local Chromium | AC-06 |
| T-09 | Forms | Submitted a valid message, exactly 500 characters, then 501 characters. | Valid and 500-character inputs pass; over-limit input fails. | 23 and 500 characters were accepted; 501 was rejected. Counter and `aria-invalid` matched each case. | PASS | Local Chromium | AC-06 |
| T-10 | Error handling | Entered literal `<img src=x onerror=alert(1)>` and checked it. | Treat input as text; do not create markup. | It was accepted as sample text; no image appeared in feedback (`renderedImgCount=0`). | PASS | Local Chromium | FR-07; NFR-05 |
| T-11 | Accessibility | Tabbed through controls; used Enter on the About link and a language button. | Controls are keyboard reachable, focus is visible, activation works. | Teal solid focus was visible; Enter navigated to `#about` and activated the Russian button. | PASS | Local Chromium | NFR-03 |
| T-12 | Accessibility | Inspected accessible names, labels and heading levels in the browser. | Interactive elements are named; heading hierarchy is coherent. | 19 interactive controls; no unlabeled controls found. One h1; headings use levels 1–3 without skipped levels. | PASS | Local Chromium | NFR-03 |
| T-13 | Browser compatibility | Loaded the site and watched for page/console errors. | Available browser loads the site without runtime errors. | Chrome 150 / Electron 43 on Windows loaded it; no console or page errors. Other browsers were not available. | PASS\* | Integrated Chromium | Browser compatibility |
| T-14 | Error handling | Blocked both site JavaScript files, then reloaded. | Static portfolio and GitHub contact remain usable if scripts fail to load. | Both scripts were blocked; static content and GitHub link remained available. The `<noscript>` notice did not appear because browser JavaScript remained enabled. | PASS\* | Local Chromium; scripts intercepted | Graceful fallback |
| T-15 | Security | Monitored requests while validating a valid message; inspected form structure. | Validation causes no transmission or form submission. | Zero requests during validation; zero forms; textarea outside a form; button type was `button`. | PASS | Local Chromium | AC-06; FR-07; NFR-04 |
| T-16 | Security / privacy | Reviewed visible location details and privacy-related content. | No private location detail is exposed without approval. | The page visibly shows `43°14' N / 76°56' E`. Its geographic meaning and privacy suitability are unverified; confirm or remove before launch. | **FAIL — verify** | Local Chromium | NFR-04 |
| T-17 | Security | Scanned runtime source for unsafe DOM sinks, transmission/storage APIs, credential and private-data patterns. | No unsafe injection, collection, storage or embedded credentials. | No matching patterns in the runtime source. This was a source scan, not a specialist secret scanner. | PASS | Windows workspace; source review | NFR-04, NFR-05 |
| T-18 | Automated check | Parsed `index.html`; checked nesting, duplicate IDs and fragment targets. | No structural errors, duplicate IDs or missing fragment targets. | Parser errors `[]`, duplicate IDs `[]`, missing targets `[]`; see output below. This is **not** full HTML5 conformance validation. | PASS | Python stdlib `HTMLParser` | NFR-02, NFR-07 |
| T-19 | Error handling | Attempted to create a separate browser context with JavaScript disabled. | Exercise the actual no-JavaScript fallback. | **Not run:** the integrated browser rejected a new context because of its session-storage affinity restriction. T-14 only tests failed script loads, not a true JS-disabled browser. | NOT RUN | Integrated browser limitation | Graceful fallback |
| T-20 | Deployed-site | Checked for a public HTTPS URL and attempted deployed testing. | Test only after a public HTTPS deployment exists. | No public HTTPS URL exists; no deployed-site testing performed. | NOT RUN | Not applicable | NFR-05 |

\* T-13 verifies only the available Chromium environment; T-14 verifies static-content resilience to script-load failure, not true JavaScript-disabled behavior.

## Automated check output

A full validator/Lighthouse/axe run was not available. The local structural check below used Python's standard library; it must not be interpreted as HTML5 conformance validation.

Other actual command output:

## Content, privacy and dependency findings

- **Translations:** No missing keys were found for `data-i18n`, accessible labels or placeholders. The visible skill chip `SHEETS` remains English in KK/RU/EN. `JS` and `HTML · CSS` are technical abbreviations.
- **Placeholder content:** No Lorem ipsum/TODO/TBD-style filler was observed. The sample-message placeholder and “work in progress” description appear intentional.
- **Claims:** No obvious invented employment, award or professional-experience claims were observed. The KBTU and coursework claims are owner-provided and were not independently verified.
- **Privacy:** No student ID, phone number, home address, grades or credentials were found by the source scan. The visible coordinate pair needs owner confirmation before public launch.
- **Unused code:** No unmatched CSS selector candidates were found by a heuristic check. No unused runtime code was identified; the empty `.gitkeep` in the already-populated site directory is redundant.
- **Dependencies/secrets:** No dependency manifest or runtime package dependency was found; no hardcoded credential pattern was detected. No specialized secret scanner was available.
- **Human review:** No second-person manual user test was performed.
- **Files:** The source reviewed was `index.html`, `app.js`, `translations.js`, `style.css`, `README.md`, and `AGENTS.md`.

**Deployed-site testing: NOT RUN** until a public HTTPS URL exists.
```

### My evaluation

<!-- Write below this line -->
The AI testing report identified useful problems in language switching and privacy. The untranslated SHEETS label and the visible coordinates require attention before deployment. I will verify these findings, correct the relevant source files and repeat the affected tests. I will not count unavailable browser tests or deployed-site tests as successful.
---

## Exchange 4

| | |
| --- | --- |
| Phase | debugging |
| Tool and model | GitHub Copilot Chat — Copilot Fusion |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | QA results from Exchange 3, site/index.html, site/translations.js, site/app.js, failed tests T-03 and T-16, privacy and multilingual requirements. Preserve the original design and functionality. |


### Prompt

```text
Fix the two issues identified during the TSIS #01 quality assurance testing.

1. Fix T-03: the SHEETS skill label must be correctly localized in Kazakh, Russian and English. Use the existing translation dictionary and language-switching mechanism.

2. Fix T-16: remove the decorative geographic coordinates from the hero section in all language versions. They are unnecessary and have not been approved for publication.

Preserve the existing visual design, functionality and architecture.

Modify only the necessary files inside site/. Do not modify the assignment checker, report.md, ai-evidence.md or submission.yml.

After the changes, rerun T-03 and T-16 in the browser. Also check that navigation, responsive layout and message validation still work.

Provide the exact files changed, the reason for each change, actual test results and any remaining limitations.

Do not commit, push or deploy anything. Do not fabricate results.
```

### Response

```text
The updated page now shows `КЕСТЕЛЕР`, `ТАБЛИЦЫ`, and `SHEETS` on the same preserved section, with no coordinate text or coordinate elements in the browser. The navigation, requested viewport checks, and validation boundaries also worked; I’m confirming the final diff and stopping the temporary server.

`Verify no coordinate remnants, confirm changed files, and stop local servergit --no-pager diff --check -- site\index.html sit...`

Fixed both QA findings. Only these files inside `site/` changed:

| File | Change |
| --- | --- |
| `index.html` | Bound the skill tag to the existing translation mechanism; removed both hero coordinate elements. |
| `translations.js` | Added the tag translations: Kazakh `КЕСТЕЛЕР`, Russian `ТАБЛИЦЫ`, English `SHEETS`. |
| `style.css` | Removed styling used only by the deleted coordinates. |

 ### Browser results

| Check | Actual observation | Result |
| --- | --- | --- |
| T-03 — Language switching | At `#contact`, KK/RU/EN displayed `КЕСТЕЛЕР` / `ТАБЛИЦЫ` / `SHEETS`; each updated the document language and metadata, and the URL remained `#contact`. | PASS |
| T-16 — Coordinates | In all three locales, the page showed no coordinate text and had zero coordinate elements; the hero monogram remained. A source scan also found no coordinate values or related classes in `site/`. | PASS |
| Navigation | All six main links matched their fragment targets and brought the target into view. | PASS |
| Responsive layout | At 375, 768 and 1440px, document width equaled layout width; no horizontal overflow. | PASS |
| Message validation | Empty and whitespace-only input were rejected; valid and 500-character messages accepted; 501 characters rejected. No request was observed during validation. | PASS |

JavaScript syntax checks and `git diff --check` passed. The browser was Chromium 150 / Electron 43 on Windows. The temporary local server was stopped after testing.

No commit, push or deployment was made. `report.md` and `ai-evidence.md` remain modified in the worktree but were not changed during this task. Other browsers, a true JavaScript-disabled context, and deployed-site testing remain untested.
```

### My evaluation

<!-- Write below this line -->
The AI addressed both issues identified during the initial quality assurance stage. Localizing the SHEETS label improves multilingual consistency, while removing unnecessary coordinates improves privacy. The reported regression tests indicate that existing functionality was preserved. I still need to inspect the Git diff and independently verify the changes before approving them for deployment.
---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | GitHub Copilot Chat — Copilot Fusion |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | `site/app.js`, `site/translations.js`, the existing portfolio requirements and localization behavior; preserve functionality, translations, visual design and privacy; no external dependencies; run syntax checks and browser regression tests. |

### Prompt

```text
Perform a small, meaningful refactoring of the TSIS #01 personal portfolio website.

Inspect site/app.js and site/translations.js for duplicated logic, unnecessarily complex functions and maintainability problems.

Select one justified improvement based on the actual source code. Preserve all existing functionality, translations, visual design and privacy protections.

Do not introduce external dependencies or new features.

Run JavaScript syntax checks and relevant browser regression tests after the refactoring.

Explain:

The original maintainability problem.
The files and functions changed.
The before and after code.
Why the refactoring improves maintainability.
Actual verification results and remaining limitations.
Modify only necessary files inside site/.
Do not modify report.md, ai-evidence.md, submission.yml or assignment tests.
Do not commit, push or deploy.
Do not fabricate findings or test results.
If no meaningful refactoring is needed, explain why instead of making unnecessary changes.
```

### Response

```text
I’ll inspect the current JavaScript and translation dictionary first, then choose a narrowly scoped refactor only if the source shows a concrete maintainability issue. I’ll preserve the existing site changes and run syntax plus browser regressions without touching assignment files.

Read
Completed with input: {
  "path": "C:\\Users\\Asus\\Documents\\se-practice\\tsis-01\\site\\app.js"
}

Read , lines 1 to 75
Completed with input: {
  "path": "C:\\Users\\Asus\\Documents\\se-practice\\tsis-01\\site\\translations.js",
  "view_range": [
    1,
    75
  ]
}

Read , lines 76 to 147
Completed with input: {
  "path": "C:\\Users\\Asus\\Documents\\se-practice\\tsis-01\\site\\translations.js",
  "view_range": [
    76,
    147
  ]
}

Ran terminal command: git status --short; git --no-pager diff -- site\app.js site\translations.js

The concrete maintainability issue is three near-identical loops in `setLanguage`: each reads a translation key, checks that the key exists, then updates a different DOM target. I’ll centralize the repeated lookup/guard in one small helper while keeping text, ARIA, and placeholder updates explicit.

Edit

Ran terminal command: $site = Join-Path (Get-Location) 'site'; $proc = Start-Process -FilePath 'python' -ArgumentList '-m','http.server','8000','--bind','0.0.0.0','--directory',$site -PassThru -WindowStyle Hidden; Start-Sleep -Seconds 2; $response = Invoke-WebRequest -Uri 'http://127.0.0.1:8000/app.js' -UseBasicParsing; if ($response.Content -notmatch 'updateLocalizedElements') { throw 'Served app.js did not contain the refactor.' }; Write-Output "http.server pid=$($proc.Id); /app.js status=$([int]$response.StatusCode); refactorVisible=$($response.Content -match 'updateLocalizedElements')"

Ran terminal command: node --check 'site\app.js'; if ($LASTEXITCODE -eq 0) { Write-Output 'node --check site\app.js: PASS' } else { exit $LASTEXITCODE }; node --check 'site\translations.js'; if ($LASTEXITCODE -eq 0) { Write-Output 'node --check site\translations.js: PASS' } else { exit $LASTEXITCODE }; git --no-pager diff --check -- site\app.js; if ($LASTEXITCODE -eq 0) { Write-Output 'git diff --check -- site\app.js: PASS' } else { exit $LASTEXITCODE }; Write-Output 'Site JavaScript diff:'; git --no-pager diff -- site\app.js; Write-Output 'Site worktree status:'; git status --short -- site

Read Terminal
Completed with input: {
  "shellId": "22",
  "delay": 5
}

Reloaded `Browser`

Ran Playwright code
Completed with input: await page.emulateMedia({reducedMotion:'reduce'});await page.locator('.main-nav a[href="#contact"]').click();await page.locator('#message-input').fill('');await page.locator('#validate-message').click();const outcomes=[];for(const lang of ['kk','ru','en']){await page.locator(`[data-language="${lang}"]`).click();outcomes.push(await page.evaluate(()=>({lang:document.documentElement.lang,skillTag:document.querySelector('.skill-card:nth-child(3) .skill-tag').textContent.trim(),navLabel:document.querySelector('.main-nav a[href="#contact"]').textContent.trim(),languageGroup:document.querySelector('.language-switch').getAttribute('aria-label'),placeholder:document.querySelector('#message-input').getAttribute('placeholder'),feedback:document.querySelector('#demo-feedback').textContent,pressed:document.querySelector(`[data-language="${document.documentElement.lang}"]`).getAttribute('aria-pressed'),hash:location.hash,title:document.title,description:document.querySelector('meta[name="description"]').content})));}return outcomes;

Ran Playwright code
Completed with input: const results=[];for(const lang of ['kk','ru','en']){await page.locator(`[data-language="${lang}"]`).click();results.push(await page.evaluate(()=>({lang:document.documentElement.lang,coordinateTextFound:/43°14|76°56/.test(document.body.innerText),coordinateElements:document.querySelectorAll('.hero-coordinate,.coordinate-top,.coordinate-bottom').length,heroVisualVisible:!!document.querySelector('.hero-visual')&&getComputedStyle(document.querySelector('.hero-visual')).display!=='none',heroMonogram:document.querySelector('.hero-monogram').textContent.trim()})));}return results;

Ran Playwright code
Completed with input: await page.emulateMedia({reducedMotion:'reduce'});const navigation=[];for(let i=0;i<await page.locator('.main-nav a').count();i++){const a=page.locator('.main-nav a').nth(i),href=await a.getAttribute('href');await a.click();navigation.push(await page.evaluate(sel=>{const el=document.querySelector(sel),r=el.getBoundingClientRect();return {href:sel,hash:location.hash,targetInViewport:r.bottom>0&&r.top<innerHeight};},href));}const layout=[];for(const [width,height] of [[375,844],[768,1024],[1440,900]]){await page.setViewportSize({width,height});layout.push(await page.evaluate(()=>({viewport:innerWidth,clientWidth:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth})));}await page.locator('.main-nav a[href="#contact"]').click();const requests=[];page.on('request',r=>requests.push(r.url()));const input=page.locator('#message-input'),button=page.locator('#validate-message'),validation=[];for(const [caseName,value] of [['empty',''],['whitespace',' \t\n'],['valid','refactor regression'],['exact500','x'.repeat(500)],['over501','x'.repeat(501)],['malformed','<img src=x onerror=alert(1)>']]){await input.fill(value);await button.click();validation.push({case:caseName,count:(await page.locator('#message-count').innerText()).trim(),feedback:(await page.locator('#demo-feedback').innerText()).trim(),ariaInvalid:await input.getAttribute('aria-invalid'),renderedImages:await page.locator('#demo-feedback img').count()});}return {navigation,layout,validation,requestsDuringValidation:requests};

The browser regression found horizontal overflow at 375px and 768px, despite navigation and validation passing. I’m identifying the overflowing element before concluding whether this is caused by the refactor or by the current page/test state; I won’t change unrelated files.

Ran Playwright code
Completed with input: const results=[];for(const [width,height] of [[375,844],[768,1024]]){await page.setViewportSize({width,height});await page.waitForTimeout(100);results.push(await page.evaluate(()=>({requested:innerWidth,client:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,bodyScroll:document.body.scrollWidth,offenders:[...document.querySelectorAll('body *')].map(e=>{const r=e.getBoundingClientRect();return {tag:e.tagName,className:typeof e.className==='string'?e.className:'',id:e.id,text:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,60),left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width)};}).filter(e=>e.right>document.documentElement.clientWidth+1||e.left< -1).sort((a,b)=>b.right-a.right).slice(0,12)})));}return results;

Ran Playwright code
Completed with input: const results=[];for(const [width,height] of [[375,844],[768,1024],[1440,900]]){await page.setViewportSize({width,height});await page.waitForTimeout(150);results.push(await page.evaluate(()=>({viewport:innerWidth,layoutWidth:document.documentElement.clientWidth,documentWidth:document.documentElement.scrollWidth,bodyWidth:document.body.scrollWidth,overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth})));}return results;

The overflow report was transient: after allowing the responsive layout to settle, all three viewport checks showed matching document/body/layout widths and no overflow. Navigation targets and the full validation boundary cases also passed; I’m recording the final scoped status and stopping the test server.

Ran terminal command: node --check 'site\app.js'; if ($LASTEXITCODE -eq 0) { Write-Output 'node --check site\app.js: PASS' } else { exit $LASTEXITCODE }; node --check 'site\translations.js'; if ($LASTEXITCODE -eq 0) { Write-Output 'node --check site\translations.js: PASS' } else { exit $LASTEXITCODE }; git --no-pager diff --check -- site\app.js; if ($LASTEXITCODE -eq 0) { Write-Output 'git diff --check -- site\app.js: PASS' } else { exit $LASTEXITCODE }; Write-Output 'Changes in app.js:'; git --no-pager diff --stat -- site\app.js; Write-Output 'Current pre-existing and task worktree status:'; git status --short; $server = Get-Process -Id 6328 -ErrorAction SilentlyContinue; if ($server) { Stop-Process -Id 6328; Write-Output 'Stopped temporary HTTP server PID 6328' } else { Write-Output 'Temporary HTTP server already stopped' }

## Refactoring

The maintainability issue was duplicated translation handling in `setLanguage`: three loops each selected elements, read a dictionary key, checked it with `hasOwnProperty`, and then applied the value to text, an ARIA label, or a placeholder. Keeping those checks in sync would be error-prone.

**Changed in this refactor:** `app.js` only.

Before, each loop repeated the key lookup and guard:

js
document.querySelectorAll("[data-i18n]").forEach(function (element) {
  var key = element.getAttribute("data-i18n");
  if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
    element.textContent = dictionary[key];
  }
});
// Equivalent lookup and guard repeated for aria-label and placeholder.


After, the lookup and guard are shared, while each call still states explicitly how its value is applied:

js
function updateLocalizedElements(keyAttribute, dictionary, updateElement) {
  document.querySelectorAll("[" + keyAttribute + "]").forEach(function (element) {
    var key = element.getAttribute(keyAttribute);
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      updateElement(element, dictionary[key]);
    }
  });
}

updateLocalizedElements("data-i18n", dictionary, function (element, value) {
  element.textContent = value;
});
updateLocalizedElements("data-i18n-aria", dictionary, function (element, value) {
  element.setAttribute("aria-label", value);
});
updateLocalizedElements("data-i18n-placeholder", dictionary, function (element, value) {
  element.setAttribute("placeholder", value);
});


This centralizes the repeated lookup and missing-key behavior without changing the existing translation dictionaries, DOM update methods, or privacy behavior.

## Verification

Browser tests ran against the locally served site in Chromium 150 / Electron 43 on Windows.

- **Language switching:** Kazakh, Russian, and English switched the content, metadata, ARIA labels, placeholder, and validation message. The current `#contact` section was preserved. **PASS**
- **Navigation:** All six main navigation links reached their matching targets; each target was in view. **PASS**
- **Responsive layout:** After allowing resize layout to settle, there was no horizontal overflow at 375px, 768px, or 1440px. **PASS** An immediate-after-resize sample briefly reported wider dimensions; the settled repeat passed.
- **Validation:** Empty and whitespace-only input were rejected; valid and exactly 500-character messages were accepted; 501 characters were rejected. A literal `<img ...>` remained text, with no image rendered. **PASS**
- **Privacy:** No network requests occurred during validation. **PASS**
- **Syntax and whitespace:** `node --check site\app.js`, `node --check site\translations.js`, and `git diff --check -- site\app.js` all passed.

The temporary server was stopped. No commit, push, or deployment was made.

**Limitations:** Only the integrated Chromium browser was tested; other browsers and deployed-site behavior were not tested. Existing worktree changes in `site/index.html`, `site/style.css`, `site/translations.js`, `report.md`, and `ai-evidence.md` predate this refactor and were left untouched.
```

### My evaluation

<!-- Write below this line -->
The AI identified duplicated localization logic in three separate loops and extracted it into a reusable updateLocalizedElements function. I inspected the Git diff and confirmed that the existing dictionary checks and safe DOM operations were preserved. Both JavaScript syntax checks passed. The refactoring improves maintainability without introducing dependencies or changing the website's intended behavior.
---

## Exchange 6

| | |
| --- | --- |
| Phase | review |
| Tool and model | GitHub Copilot Chat — Copilot Fusion |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | report.md, design documents, site/AGENTS.md, site/README.md, runtime source files, previous QA findings, debugging results, refactored localization logic and InfinityFree deployment requirements. Read-only review. |


### Prompt

```text
Perform an independent, read-only agentic review of my TSIS #01 multilingual personal portfolio before public deployment.

Read report.md, site/AGENTS.md, site/README.md, all runtime source files and the design documents.

Context:
- The original prototype is preserved in commit 8eb08a6.
- Previous QA identified two issues: untranslated SHEETS label and unnecessary geographic coordinates.
- Both issues have been corrected and retested.
- Localization logic has been refactored into updateLocalizedElements().
- The website must support Kazakh, Russian and English.
- Hosting will be on InfinityFree using HTTPS.
- No external dependencies, backend, paid services or private data are allowed.

Review:
1. Requirements and acceptance criteria coverage.
2. Code quality and maintainability.
3. Translation completeness.
4. Accessibility and responsive design.
5. Security and privacy.
6. Deployment readiness.
7. Error handling and graceful degradation.

Provide at least five specific, actionable recommendations grounded in the actual source code.

For each recommendation, include:
- ID
- File and relevant line or function
- Evidence
- Risk or benefit
- Proposed improvement
- Priority
- Verification method

Distinguish actual defects from optional improvements.

Do not modify any files.
Do not commit, push or deploy.
Do not invent defects or test results.
Return your findings as a Markdown table followed by a concise review summary.
```

### Response

```text
| ID / type | File and location | Evidence | Risk or benefit | Proposed improvement | Priority | Verification |
|---|---|---|---|---|---|---|
| R-01 — **Actual documentation/submission defect** | `report.md`, `report.md`, `report.md`, `report.md`, `report.md` | Setup fields, AC traceability, executed-test rows, automated-check output, manual user test, and reflection remain blank. | The report does not yet evidence requirements coverage or testing; readers cannot distinguish unrun tests from missing results. | Complete these sections using actual evidence. Explicitly label tests that were not run rather than leaving ambiguous blanks or implying success. | **High** | Check every required report field and AC has a result, evidence, and environment—or an explicit NOT RUN status. |
| R-02 — **Actual documentation inconsistency** | `report.md`, `index.html`, `index.html`, `wireframe-desktop.puml`, `wireframe-mobile.puml` | The report sitemap refers to `#goals`, while the website uses `#journey`. Both wireframes omit Skills, Journey, and Privacy from their navigation compared with the runtime site. | Design and implementation documentation can mislead reviewers and make traceability harder. | Update the sitemap and wireframes to reflect the current section IDs and navigation. | **Medium** | Confirm every documented fragment exists in the website and the wireframe navigation matches the current main navigation. |
| R-03 — **Actual error-handling gap (source-derived)** | `app.js`, `index.html`, `index.html`, `index.html` | If `translations.js` fails but `app.js` loads, the missing-dictionary guard returns before registering button and validation handlers. The buttons remain visible; the `<noscript>` message does not apply because JavaScript itself is enabled. | Visitors may see controls that appear usable but silently do nothing. This failure path was inferred from source; it was not reproduced in a browser during this review. | Give an explicit fallback when required scripts or dictionaries are unavailable—for example, disable affected controls and show a short explanation while keeping the static portfolio readable. | **Medium** | Block `translations.js` in a browser and confirm the page remains readable and clearly communicates which controls are unavailable. |
| R-04 — **Optional accessibility improvement** | `index.html`, `app.js` | The character count is `aria-live="polite"` and is updated on every input event. | Frequent announcements could interrupt or distract screen-reader users while typing. No screen-reader behavior was tested, so this is a risk to validate, not a confirmed user-impact defect. | Consider keeping the count available without announcing every keystroke, and use the existing feedback status for validation messages. | **Medium** | Test keyboard entry with a screen reader; confirm the count remains accessible and feedback is announced without excessive interruptions. |
| R-05 — **Optional specification clarification** | `app.js`, `README.md` | `Array.from(value).length` counts Unicode code points. The README describes a 500 “Unicode characters” limit, which could also be understood as user-perceived characters (grapheme clusters). | Some combining marks and joined emoji count as multiple code points despite appearing as one character. This is only a defect if the intended limit is grapheme-based. | State the intended counting unit. If the limit is meant to reflect visible characters, use grapheme-aware counting with a compatibility fallback. | **Medium** | Test 500/501 ordinary characters, combining sequences, and joined emoji against the documented rule. |
| R-06 — **Pre-deployment gate; not a current defect** | `report.md`, `report.md` | The public URL and deployed-site checks are blank. A public HTTPS host is not available to verify in this review. | HTTPS, deployed assets, and hosted behavior remain unverified; they should not be reported as passed. | Once a public HTTPS URL exists, run and record the deployment checks before treating launch readiness as verified. | **High before launch** | Check the HTTPS URL, certificate, direct asset loads, language switching, navigation, forms, and mobile layouts on the deployed site. |
| R-07 — **Optional regression-prevention improvement** | `app.js` | `updateLocalizedElements()` skips keys absent from a dictionary. The current source audit found all 101 markup translation keys present in Kazakh, Russian, and English; no current missing-key defect was found. | A future missing translation could silently leave fallback text in the page. | Add a lightweight, dependency-free consistency check for markup keys and dictionary key parity. | **Low** | Verify the check passes now and fails when a translation key is deliberately omitted in a local test fixture. |

### Review summary

The reviewed site is a small static implementation with a clear separation between HTML, CSS, and vanilla JavaScript. The translation-key audit found no missing markup keys in the three dictionaries. The report and design documentation need alignment and completion; the script-failure fallback and live character-count announcements merit attention. No obvious exposed credentials, unsafe HTML injection, backend transmission, or local data storage were found in the reviewed source. The GitHub profile is the intentional external contact destination.

This was a **read-only, source-based review**: no files were changed, and no browser, screen-reader, or deployed-site tests were run for this review. Semantic translation quality was not independently certified by a language reviewer. Public HTTPS behavior remains unverified until a deployed URL exists.
```

### My evaluation

<!-- Write below this line -->
The AI review identified seven recommendations concerning documentation, design consistency, error handling, accessibility, specification clarity, deployment readiness and translation testing. The source audit confirmed that all 101 markup translation keys were present in all three dictionaries. I will prioritize confirmed defects and evaluate optional recommendations according to project requirements, implementation risks and available evidence. I will not treat source inspection as proof of successful browser or deployment testing.
