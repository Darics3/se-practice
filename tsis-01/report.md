# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Darkhan
**Group:** Monday 16:00-19:00
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | GitHub Copilot Chat in VS Code (Copilot SDK) and ChatGPT are recorded in the AI evidence. Free-tier/subscription status was not verified. |
| Assistant (tool) | GitHub Copilot Chat and ChatGPT, as recorded in `ai-evidence.md`. |
| Exact model (with its version, or `not displayed`) | Exchange 1 records ChatGPT — GPT-6.2. Exchanges 2–6 record Copilot Fusion; its underlying model version is not displayed. |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Static HTML5, CSS3 and vanilla JavaScript; translations in `translations.js`; no framework or runtime package dependencies. |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (`kk`), Russian (`ru`) and English (`en`). |
| Hosting (InfinityFree, the subdomain) | Planned provider: InfinityFree static hosting. No public subdomain/URL is recorded or verified; no deployment has occurred. |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline


| | |
| --- | --- |
| Target audience | University students, teachers, potential employers and visitors interested in my education and projects. |
| User goals | Learn about my background, technical skills, academic projects and future goals, and find a safe contact method. |
| Scope | A multilingual personal portfolio presenting education, skills, projects, interests, career goals, contact information and privacy information. |
| Constraints | Free hosting, free AI development tools, HTTPS, Kazakh/Russian/English, desktop and mobile support. |
| Risks | Exposure of private information, inaccurate AI-generated content, incomplete translations, broken links and hosting limitations. |
| Exclusions | Real payments, personal documents, grades, student ID, private contact details, database and user authentication. |


### 2.2 Requirements

At least 8 functional requirements:


| ID | Functional requirement |
| --- | --- |
| FR-01 | Display an introduction and personal profile. |
| FR-02 | Present education, learning experience and technical skills. |
| FR-03 | Display truthful descriptions of selected academic projects. |
| FR-04 | Provide navigation between all main portfolio sections. |
| FR-05 | Allow visitors to switch between Kazakh, Russian and English without losing their current section. |
| FR-06 | Provide a safe contact method through a public GitHub profile. |
| FR-07 | Provide a local message validation demonstration with clear feedback and no data transmission. |
| FR-08 | Display interests, future goals and a privacy statement. |


At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.


| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | responsiveness | No horizontal overflow at viewport widths of 375px, 768px and 1440px. |
| NFR-02 | usability | Every main section is reachable through the navigation menu. |
| NFR-03 | accessibility | All interactive controls are keyboard accessible, labelled and have visible focus indicators. |
| NFR-04 | privacy | No student ID, phone number, home address, grades or private documents appear in the website source or URL. |
| NFR-05 | security | The public website uses HTTPS, validates form inputs and contains no embedded credentials. |
| NFR-06 | performance | The complete initial website source and assets remain below 1 MB. |
| NFR-07 | maintainability | HTML structure, CSS styling, JavaScript behaviour and translation content are maintained separately. |


### 2.3 User stories and acceptance criteria

At least 6 stories:


| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a visitor, I want to read the owner's profile so that I understand their background. |
| US-02 | As a potential employer, I want to explore projects and skills so that I understand the owner's experience. |
| US-03 | As a multilingual visitor, I want to change the language so that I can understand the website. |
| US-04 | As a mobile visitor, I want a responsive layout so that I can browse comfortably. |
| US-05 | As an interested visitor, I want a safe contact method so that I can reach the owner without exposing private information. |
| US-06 | As a visitor testing the message demonstration, I want clear validation feedback so that I understand whether my input is valid. |


At least one criterion per story, in Given / When / Then:


| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | The website is loaded | I navigate to the About section | The personal profile and education information are visible. |
| AC-02 | US-02 | The Projects section is available | I navigate to Projects | Truthful project descriptions and their relevant skills are displayed. |
| AC-03 | US-03 | I am viewing a portfolio section | I select KK, RU or EN | The content, navigation and metadata change language without leaving the current section. |
| AC-04 | US-04 | The website is open at 375px viewport width | I browse all sections | The content remains readable without horizontal overflow. |
| AC-05 | US-05 | The Contact section is visible | I select the GitHub contact link | The correct public GitHub profile opens without exposing private contact information. |
| AC-06 | US-06 | The local message form is visible | I submit empty or valid input | Empty input receives validation feedback and valid input receives a local confirmation explaining that no message was sent. |


### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).


| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Requirements and privacy baseline | FR-01 to FR-08 | must | 1 | planned |
| Sitemap, wireframes and UML | NFR-02, NFR-07 | must | 1 | planned |
| Portfolio structure and content | US-01, US-02 | must | 1 | planned |
| Responsive website layout | US-04, NFR-01 | must | 1 | planned |
| Three-language support | US-03, FR-05 | must | 2 | planned |
| Safe contact and validation | US-05, US-06 | must | 2 | planned |
| Accessibility and security review | NFR-03, NFR-04, NFR-05 | must | 2 | planned |
| Visual transitions and animations | NFR-02 | could | 2 | planned |
| Testing and HTTPS deployment | AC-01 to AC-06 | must | 2 | completed; deployed-site tests recorded in §7.2 |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | 91082c1 | none | Defined requirements, acceptance criteria, Agile backlog, content and privacy rules. Opened PR #19. |
| CP2 Design | 2026-12-11 | 9c71fa4 | none | Created desktop and mobile wireframes, use-case and component UML diagrams, sitemap and architecture documentation. |
| CP3 Prototype | 2026-12-11 | 8eb08a6 | none | Generated six website files using GitHub Copilot and committed the first AI output unchanged. |
| CP4 | 2026-12-11 | 8f82245 | none | Localization fixes, privacy improvements, refactoring, regression testing, agentic review and quality documentation. |
| CP5 | 2026-12-11 | 841e568 | none | Published the website on InfinityFree and committed desktop, mobile and three-language screenshot evidence. |
---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Personal introduction | planned | planned | planned | My own biography | Owner permission |
| Education and learning portfolio | planned | planned | planned | My academic experience | Owner permission |
| Technical skills | planned | planned | planned | My own learning experience | Owner permission |
| Project descriptions | planned | planned | planned | My own academic projects | Own descriptions |
| Interests and future goals | planned | planned | planned | My own interests and plans | Owner permission |
| Contact section | planned | planned | planned | My public GitHub profile | Owner permission |
| Privacy statement | planned | planned | planned | Original website content | Own content |
| Navigation and form labels | planned | planned | planned | AI-assisted original text | Reviewed by owner before release |


### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.


| Detail | Decision | Why |
| --- | --- | --- |
| Display name | public | Identifies the portfolio owner, subject to my approval. |
| University and major | public | Relevant to the academic portfolio. |
| Academic projects and skills | public | Demonstrates my actual learning experience. |
| GitHub profile | public | Provides a professional contact method. |
| Student ID | omitted | Private identifier. |
| Phone number and home address | omitted | Unnecessary personal information. |
| Grades and personal documents | omitted | Sensitive academic and personal information. |
| Other people's photographs and details | omitted | No permission is required when these are not published. |


### 3.3 Privacy and ethical risks


| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Private identifiers or contact details could become public. | I excluded student ID, phone number, address, grades and personal documents from the planned content. |
| Copyright | Images or website templates could be reused without permission. | I decided to use original styling and avoid unlicensed third-party images. |
| False claims | AI could invent achievements, qualifications or projects. | I will review every personal claim before publication. |
| Bias in generated text | AI translations could contain stereotypes or inaccurate descriptions. | I will review the language versions for accuracy and respectful wording. |
| Account security | Hosting credentials could be accidentally published. | I will keep credentials outside the repository and use HTTPS. |


### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

The website will provide a link to my public GitHub profile as a professional contact method. The local message validation demonstration will not send or store personal information. My private phone number, home address and personal documents will not be published.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home (index.html)
├── Introduction (#home)
├── About and Education (#about)
├── Technical Skills (#skills)
├── Selected Projects (#projects)
├── Learning Journey (#journey)
├── Contact and Message Validation (#contact)
└── Privacy Statement (#privacy)

Global navigation: About / Skills / Projects / Journey / Contact / Privacy
Home link: brand mark
Global language switch: KK / RU / EN
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.puml |
| Mobile | design/wireframe-mobile.puml |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case | design/use-case.puml |
| Structure | component | design/component.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | A static single-page website with semantic HTML sections, responsive CSS, a JavaScript UI controller and a separate translation dictionary. |
| Navigation | Anchor links connect the navigation menu to the corresponding page sections. The same navigation structure is available on desktop and mobile. |
| Language switching | JavaScript loads the selected Kazakh, Russian or English translation dictionary and updates visible text, validation messages, page title, metadata and the HTML lang attribute without changing the current section. |
| Storage | No database, authentication, message storage or personal data collection. The message form validates input locally without sending it to a server. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Use vanilla HTML, CSS and JavaScript. | React with a build system. | Fewer dependencies and simpler static deployment, but UI behaviour must be implemented manually. |
| 2 | Use a single-page website with a separate translation dictionary. | Separate HTML pages for every language. | Less duplicated markup and simpler language switching, but translation keys must remain consistent. |
| 3 | Provide GitHub contact and local message validation. | A backend contact form with email delivery. | Avoids storing visitor information and server credentials, but the demonstration cannot deliver messages. |
| 4 | Use original CSS and system fonts. | Download a portfolio template and external font library. | Reduces licence and dependency concerns, but requires designing the layout manually. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | No external website templates, CSS frameworks, downloaded fonts or third-party libraries are planned. | n/a |


---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** 8eb08a6

The exact initial prompt:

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

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | QA source review found no unused runtime code or unmatched CSS selector candidates. It noted the empty `site/.gitkeep` as redundant; no cleanup removal was made. |
| Placeholder text | No Lorem ipsum/TODO/TBD-style filler was observed. The sample-message placeholder and “work in progress” copy are intentional; neither was removed. |
| Fabricated claims | QA found no obvious fabricated employment, award or professional-experience claims. KBTU and coursework claims are owner-provided and were not independently verified; none were removed. |
| Exposed secrets | The QA source scan found no embedded credential patterns or listed private details. It was not a specialist secret scan; no secret removal was made. |
| Unnecessary packages | No dependency manifest or runtime package dependency was found. No packages were removed. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| About | navigation | Мен туралы | Обо мне | About |
| Skills | navigation | Дағдылар | Навыки | Skills |
| Projects | navigation | Жобалар | Проекты | Projects |
| Journey | navigation | Бағытым | Путь | Journey |
| Contact | navigation | Байланыс | Контакты | Contact |
| Privacy | navigation | Құпиялылық | Приватность | Privacy |
| Check message | button | Мәтінді тексеру | Проверить сообщение | Check message |
| Empty-input feedback | validation | Тексермес бұрын мәтін енгізіңіз. | Введите сообщение перед проверкой. | Please enter a message before checking. |
| Valid-input feedback | validation | Мәтін жарамды. Бұл — жергілікті демо; ештеңе жіберілген не сақталған жоқ. | Всё в порядке. Это локальная демонстрация; сообщение не отправлено и не сохранено. | Looks good. This is a local demonstration; nothing was sent or saved. |
| Over-limit feedback | validation | Мәтін 500 таңбалық шектен асып кетті. | Сообщение превышает ограничение в 500 символов. | This message is over the 500-character limit. |
| Page title | metadata | Дархан — Оқу және инженерия портфолиосы | Дархан — Портфолио обучения и инженерии | Darkhan — Learning & Engineering Portfolio |
| Page description | metadata | Дарханның оқу және инженерия портфолиосы: ҚБТУ-дағы білімі, техникалық дағдылары, оқу жобалары және келесі оқу мақсаттары. | Портфолио обучения и инженерии Дархана: учёба в КБТУ, технические навыки, учебные проекты и будущие цели обучения. | Darkhan's learning and engineering portfolio: education at KBTU, technical skills, academic projects and future learning goals. |
| About introduction | content | Мен — Дархан, ҚБТУ студентімін. Оқу тапсырмалары, тәжірибелер мен шағын жобалар арқылы технология негіздерін меңгеріп жүрмін. | Я Дархан, студент КБТУ. Формирую техническую базу через учебные задания, эксперименты и небольшие проекты. | I’m Darkhan, a student at KBTU building a foundation in technology through coursework, experiments and small projects. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Compared the HTML `data-i18n`, `data-i18n-aria` and `data-i18n-placeholder` keys with `translations.js` using a one-off Node consistency check; all 101 markup binding keys exist in each language. Browser tests checked localized content and metadata. No independent native-speaker linguistic review was performed. |
| How the switch keeps the visitor on the same page | `setLanguage()` updates content in place without navigating or changing the URL fragment. Browser tests switched KK/RU/EN at `#contact`; the fragment remained `#contact`. |
| `lang` attribute per language | `setLanguage()` sets `document.documentElement.lang` to `kk`, `ru` or `en`; browser observations confirmed each value after switching. |
| UTF-8 and Kazakh letters checked on the deployed site | `index.html` declares UTF-8 and Kazakh characters were displayed in the local Chromium browser. Deployed-site encoding remains unverified because no public HTTPS deployment exists. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | US-01; profile and education visible | T-01, T-02, T-23 | PASS |
| AC-02 | US-02; projects and relevant skills visible | T-01, T-02 | PASS |
| AC-03 | US-03; localized content, navigation and metadata without losing section | T-03 (initial FAIL), T-21 (retest PASS), T-24 | PASS |
| AC-04 | US-04; responsive layout without horizontal overflow | T-04, T-05, T-06, T-26 | PASS |
| AC-05 | US-05; correct public GitHub destination without private contact details | T-07, T-27 | PASS |
| AC-06 | US-06; local validation feedback and no transmission | T-08, T-09, T-15, T-25 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | Navigation | Clicked About, Skills, Projects, Journey, Contact and Privacy. | Each link reaches its section. Related: AC-01, AC-02; NFR-02. | All six hashes matched their links and each target existed once. | PASS | Local Chromium, `localhost:8000` |
| T-02 | Navigation | Clicked 11 other visible internal links and inspected fragment targets. | Internal links resolve to corresponding targets. Related: NFR-02. | All 11 clicks matched their hashes; structural check found 12 fragment links and no missing targets. | PASS | Local Chromium; Python structural check |
| T-03 | Language switching | At `#contact`, selected KK, RU, then EN after triggering empty-input feedback. | All content, metadata and validation copy localize; section is preserved. Related: AC-03. | `lang`, title, description, navigation, placeholder and empty feedback changed; hash stayed `#contact`. `SHEETS` remained English in every locale. | FAIL | Local Chromium |
| T-04 | Responsive layout | Set viewport to 375×844 and compared document/layout widths. | No horizontal overflow. Related: AC-04; NFR-01. | Document/layout widths were 360/360px (375px viewport including scrollbar); overflow false. | PASS | Local Chromium |
| T-05 | Responsive layout | Set viewport to 768×1024 and compared document/layout widths. | No horizontal overflow. Related: AC-04; NFR-01. | Document/layout widths were 753/753px (768px viewport including scrollbar); overflow false. | PASS | Local Chromium |
| T-06 | Responsive layout | Set viewport to 1440×900 and compared document/layout widths. | No horizontal overflow. Related: NFR-01. | Document/layout widths were 1425/1425px (1440px viewport including scrollbar); overflow false. | PASS | Local Chromium |
| T-07 | Links | Inspected both GitHub contact links and target/rel attributes. | Correct public destination and safe new-tab attributes. Related: AC-05. | Both hrefs were `https://github.com/Darics3`, with `target="_blank"` and `rel="noopener noreferrer"`. | PASS | Local Chromium |
| T-08 | Forms | Submitted empty input and ` \t\n`. | Both receive localized empty-input feedback and invalid state. Related: AC-06. | Both showed the empty-input message; `aria-invalid="true"`. | PASS | Local Chromium |
| T-09 | Forms | Submitted valid input, exactly 500 characters, then 501 characters. | Valid and 500-character inputs pass; over-limit input fails. Related: AC-06. | 23 and 500 characters were accepted; 501 was rejected. Counter and `aria-invalid` matched each case. | PASS | Local Chromium |
| T-10 | Error handling | Entered literal `<img src=x onerror=alert(1)>` and checked it. | Treat input as text; do not create markup. Related: FR-07; NFR-05. | It was accepted as sample text; no image appeared in feedback (`renderedImgCount=0`). | PASS | Local Chromium |
| T-11 | Accessibility | Tabbed through controls; used Enter on About and a language button. | Controls are keyboard reachable, focus is visible, and activation works. Related: NFR-03. | Teal solid focus was visible; Enter navigated to `#about` and activated Russian. | PASS | Local Chromium |
| T-12 | Accessibility | Inspected accessible names, labels and heading levels in the browser. | Interactive elements are named; heading hierarchy is coherent. Related: NFR-03. | 19 interactive controls; no unlabeled controls; one h1; heading levels 1–3 without skips. | PASS | Local Chromium |
| T-13 | Browser compatibility | Loaded the site and watched for page/console errors. | Available browser loads without runtime errors. | Chrome 150 / Electron 43 on Windows loaded it without console or page errors. Other browsers were unavailable. | PASS | Integrated Chromium |
| T-14 | Error handling | Blocked both site JavaScript files, then reloaded. | Static portfolio and GitHub contact remain usable if scripts fail. | Static content and GitHub link remained available. `<noscript>` did not appear because browser JavaScript remained enabled; this was not a true JavaScript-disabled test. | PASS | Local Chromium; scripts intercepted |
| T-15 | Security | Monitored requests during valid-message validation; inspected form structure. | Validation causes no transmission or form submission. Related: AC-06; FR-07; NFR-04. | Zero requests during validation; zero forms; textarea outside a form; button type was `button`. | PASS | Local Chromium |
| T-16 | Security / privacy | Reviewed visible location details and privacy-related content. | No unapproved private location detail is exposed. Related: NFR-04. | Hero showed `43°14' N / 76°56' E`; meaning and publication suitability were unverified. | FAIL | Local Chromium |
| T-17 | Security | Scanned runtime source for unsafe DOM sinks, transmission/storage APIs, credentials and private-data patterns. | No unsafe injection, collection, storage or embedded credentials. Related: NFR-04; NFR-05. | No matching patterns in runtime source. This was not a specialist secret scan. | PASS | Windows workspace; source review |
| T-18 | Automated check | Parsed `index.html`; checked nesting, duplicate IDs and fragment targets. | No parser errors, duplicate IDs or missing fragment targets. Related: NFR-02; NFR-07. | Parser errors `[]`, duplicate IDs `[]`, missing targets `[]`. This is not full HTML5 conformance validation. | PASS | Python stdlib `HTMLParser` |
| T-19 | Error handling | Attempted a separate browser context with JavaScript disabled. | Exercise actual no-JavaScript behavior. | NOT RUN: browser rejected a new context because of session-storage affinity. T-14 tested script-load failure, not JavaScript disabled. | NOT RUN | Integrated browser limitation |
| T-20 | Deployed-site | Initial pre-launch check for a public HTTPS URL. | Deployed testing begins once a public HTTPS site is available. | At that earlier check no public URL was available; deployment was subsequently completed and is tested in T-30–T-35. | NOT RUN | Initial pre-launch QA; superseded by deployed tests |
| T-21 | Language switching | Retested T-03 at `#contact`; selected KK, RU, then EN. | Skill tag, content and metadata localize and preserve the section. Related: AC-03. | Tag displayed `КЕСТЕЛЕР`, `ТАБЛИЦЫ`, `SHEETS`; document language and metadata updated; URL remained `#contact`. | PASS | Local Chromium, `localhost:8000` |
| T-22 | Security / privacy | Retested T-16 in all three locales after removing coordinates. | No unapproved coordinate detail is displayed. Related: NFR-04. | No coordinate text or coordinate elements in any locale; hero monogram remained. | PASS | Local Chromium, `localhost:8000` |
| T-23 | Navigation | After the sitemap/wireframe update, clicked all six main navigation links. | Each documented navigation link reaches its corresponding section. Related: AC-01; AC-02; NFR-02. | `#about`, `#skills`, `#projects`, `#journey`, `#contact`, `#privacy` each matched an existing target. | PASS | Local browser, `localhost:8765` |
| T-24 | Language switching | At `#contact`, selected KK, RU and EN; checked tag, metadata, `lang` and fragment. | Localized labels and metadata change without leaving the section. Related: AC-03. | All three languages showed the expected SHEETS label, localized title/description and matching `lang`; hash stayed `#contact`. | PASS | Local browser, `localhost:8765` |
| T-25 | Forms | Rechecked empty, whitespace, valid, 500-character and 501-character values. | Empty/whitespace and over-limit values fail; valid and limit values pass. Related: AC-06. | Empty and whitespace were rejected; valid and 500 accepted; 501 rejected. | PASS | Local browser, `localhost:8765` |
| T-26 | Responsive layout | Rechecked horizontal overflow at 375, 768 and 1440px. | No horizontal overflow. Related: AC-04; NFR-01. | `documentElement.scrollWidth` did not exceed `clientWidth` at any requested width. | PASS | Local browser, `localhost:8765` |
| T-27 | Links | Checked the contact link destination after the documentation and fallback changes. | GitHub destination remains the public profile. Related: AC-05. | Contact link remained `https://github.com/Darics3`. | PASS | Local browser, `localhost:8765` |
| T-28 | Error handling | Intercepted and aborted the `translations.js` request while allowing `app.js` to load. | Explain the failure, disable unavailable controls, and preserve static content and GitHub access. | Fallback status appeared; all language buttons, message input and validation button were disabled and visibly non-interactive; hero, privacy section and GitHub link remained. No JavaScript page error occurred; the blocked request produced the expected resource-load console error. | PASS | Local browser, `localhost:8765`; request intercepted |
| T-29 | Error handling | Loaded the site normally after fallback testing. | Fallback remains hidden and working controls stay enabled. | Fallback was hidden; language buttons, message input and validation button were enabled. | PASS | Local browser, `localhost:8765` |
| T-30 | Deployed-site / HTTPS | Opened the public website in Chromium over HTTPS and observed the navigation and page response. | Public URL uses HTTPS and loads without a certificate interstitial or page error. | `https://darkhan-portfolio.fwh.is` loaded in the browser over `https:`; main document returned HTTP 200 after host redirect; no page errors occurred. | PASS | Deployed site; integrated Chromium |
| T-31 | Deployed-site / language switching | At `#contact`, selected KK, RU and EN; checked `lang`, title, description, skill tag and hash. | All three languages update localized content and metadata while preserving the current section. | `kk` showed `КЕСТЕЛЕР`, `ru` showed `ТАБЛИЦЫ`, `en` showed `SHEETS`; each title, description and `lang` changed and the hash remained `#contact`. | PASS | Deployed site, HTTPS; integrated Chromium |
| T-32 | Deployed-site / navigation | Clicked About, Skills, Projects, Journey, Contact and Privacy. | Every main navigation link reaches its matching section. | All six targets existed once; each click set the matching hash (`#about`, `#skills`, `#projects`, `#journey`, `#contact`, `#privacy`). | PASS | Deployed site, HTTPS; integrated Chromium |
| T-33 | Deployed-site / assets | Loaded the page and inspected network responses for page/runtime assets. | Required HTML, stylesheet and JavaScript assets load successfully over HTTPS. | Main page and `style.css`, `translations.js`, `app.js` returned HTTP 200 over HTTPS; the host-injected `aes.js` request also returned 200. No failed page requests or page errors were observed. | PASS | Deployed site, HTTPS; integrated Chromium |
| T-34 | Deployed-site / forms | Checked empty, whitespace-only, valid, 500-code-point and 501-code-point messages; watched network requests. | Empty/whitespace and over-limit values are rejected; valid and limit values are accepted; validation remains local. | Empty and whitespace-only input were rejected; valid and 500 code points accepted; 501 rejected with localized feedback. Zero network requests occurred during validation; form count was 0 and the button type was `button`. | PASS | Deployed site, HTTPS; integrated Chromium |
| T-35 | Deployed-site / mobile responsiveness | Set viewport widths to 375, 768 and 1440px and compared document scroll width to client width. | No horizontal overflow at each width. | Overflow was false at all widths: 375px viewport/client/scroll widths 375/360/360; 768px 768/753/753; 1440px 1440/1425/1425. | PASS | Deployed site, HTTPS; integrated Chromium |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Node.js `node --check site\app.js` and `node --check site\translations.js` | JavaScript syntax for both runtime scripts. | PASS; both commands exited 0 with no syntax diagnostics. |
| One-off Node.js VM consistency check (no file or test infrastructure added) | All HTML `data-i18n`, `data-i18n-aria` and `data-i18n-placeholder` binding keys exist in each language dictionary; dictionary key sets match. | PASS; 101 unique markup binding keys, no missing keys in `kk`, `ru` or `en`, and dictionary key sets match. |
| `git diff --check` | Whitespace errors in the working diff. | PASS; exit 0 and no whitespace errors. Git emitted line-ending conversion warnings for modified working-copy files; these are not whitespace-check failures. |

```text
node --check site\app.js
node --check site\translations.js
(both produced no diagnostics; both exited 0)

@'
const fs = require('fs');
const vm = require('vm');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync('site/translations.js', 'utf8'), context);
const dictionaries = context.window.PORTFOLIO_TRANSLATIONS;
const html = fs.readFileSync('site/index.html', 'utf8');
const keys = [...html.matchAll(/\bdata-i18n(?:-aria|-placeholder)?="([^"]+)"/g)].map(match => match[1]);
const uniqueKeys = [...new Set(keys)].sort();
const languages = ['kk', 'ru', 'en'];
const missing = Object.fromEntries(languages.map(language => [language, uniqueKeys.filter(key => !Object.prototype.hasOwnProperty.call(dictionaries[language], key))]));
const keySets = languages.map(language => Object.keys(dictionaries[language]).sort().join('\n'));
const parity = keySets.every(set => set === keySets[0]);
console.log('HTML binding attributes:', keys.length);
console.log('Unique markup binding keys:', uniqueKeys.length);
for (const language of languages) console.log('Missing in ' + language + ':', JSON.stringify(missing[language]));
console.log('Dictionary key counts:', languages.map(language => language + '=' + Object.keys(dictionaries[language]).length).join(', '));
console.log('Dictionary key sets match:', parity);
const passed = languages.every(language => missing[language].length === 0) && parity;
console.log('Result:', passed ? 'PASS' : 'FAIL');
if (!passed) process.exitCode = 1;
'@ | node -
HTML binding attributes: 101
Unique markup binding keys: 101
Missing in kk: []
Missing in ru: []
Missing in en: []
Dictionary key counts: kk=107, ru=107, en=107
Dictionary key sets match: true
Result: PASS

git diff --check
warning: in the working copy of 'tsis-01/ai-evidence.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tsis-01/design/wireframe-desktop.puml', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tsis-01/design/wireframe-mobile.puml', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tsis-01/report.md', LF will be replaced by CRLF the next time Git touches it
git diff --check: PASS (exit 0; no whitespace errors)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.
| Developer (self-testing) | Tested language switching, navigation, responsive layout, message validation and GitHub links on the published website. | The initial QA identified an untranslated SHEETS label and unnecessary geographic coordinates. | Added the missing translations, removed the coordinates and verified the corrections through regression testing. |


No second-person manual user test has been performed; this remains pending.
Independent second-person usability testing was not completed before submission due to time constraints. This limitation is recorded in section 9.3.
### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | PASS — deployed URL loaded over HTTPS | Chromium loaded `https://darkhan-portfolio.fwh.is` over `https:`; main page and required runtime assets returned HTTP 200. No certificate interstitial or page error was observed. This is browser verification, not an external certificate audit. |
| Input validation | PASS — local and deployed behavior verified | Local and HTTPS deployed browser tests rejected empty and whitespace-only input and 501 code points; accepted valid input and 500 code points. A literal `<img ...>` remained text in the local test; deployed validation caused zero network requests. |
| Secret handling | No credentials found in reviewed source; scan limited | Exchange 3 source scan found no credential patterns or listed private data. No specialist secret scanner was available. |
| Authentication (`none`, or the threat model) | None; not applicable to this static public portfolio | No authentication or private user area exists in the source; there is no server-side account or session data. |
| Graceful failure | PASS for translation-file failure; true JavaScript-disabled mode NOT RUN | Blocking `translations.js` displayed an explanation, disabled language/message controls and retained static content and GitHub access. Exchange 3 T-19 could not create a JavaScript-disabled browser context. |
| Backup of source files | Git history available; no separate backup verified | CP1–CP5 commits are present in local Git history, including CP4 `8f82245` and CP5 `841e568`; current `HEAD` is `841e568`. A separate backup service was not verified. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The TSIS #01 handout/assignment requirements and acceptance criteria were supplied in Exchange 1; later prompts reiterated the multilingual, responsive, privacy and static-hosting requirements. |
| Repository map | Repository `Darics3/se-practice`; assignment under `tsis-01/` with `report.md`, `ai-evidence.md`, `AI_USAGE.md`, `submission.yml`, `site/`, `design/`, `evidence/` and `tests/`. |
| Constraints | Truthful public content; omit student ID, phone, address, grades, documents and credentials; Kazakh/Russian/English; responsive desktop/mobile; free/static hosting intended; no paid services, external dependencies, backend, tracking or private data; do not commit, push or deploy during QA/review work. Free AI/hosting subscription status was not verified. |
| Relevant files | Exchange 6 names `report.md`, `site/AGENTS.md`, `site/README.md`, all runtime source files (`index.html`, `app.js`, `translations.js`, `style.css`) and design documents. The review also received earlier QA/debugging results and prototype commit `8eb08a6`. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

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

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | R-01: Complete the report with traceable evidence and explicit NOT RUN states. | Accepted | Accurate documentation is needed to show what was tested and what remains pending. | Implemented in this report for Sections 1, 5.2, 6, 7 and 8. Section 9 remains pending deployment; Section 10 remains for the owner's reflection. |
| 2 | R-02: Align the sitemap and wireframes with the website's real section IDs and navigation. | Accepted | Stale `#goals` and incomplete wireframe navigation could mislead reviewers. | Implemented in `report.md` and both wireframes. Browser navigation check T-23 clicked all six main links and confirmed each target exists. |
| 3 | R-03: Provide an explicit fallback if `translations.js` fails to load. | Accepted | Visible controls must not appear usable when their handlers cannot initialize. | Implemented in `site/app.js`, `site/index.html` and `site/style.css`. T-28 blocked the translation request; notice appeared, interactive controls were disabled and static content/GitHub access remained. |
| 4 | R-04: Reduce live character-count announcements for screen readers. | Rejected | No actual screen-reader defect was confirmed; the owner chose to preserve the existing live count. | No change made to the count's `aria-live` behavior. Screen-reader behavior was not tested. |
| 5 | R-05: Clarify whether the 500-character limit counts code points or grapheme clusters. | Corrected | The existing implementation uses `Array.from(value).length`; the documented unit should match it without changing behavior. | `site/README.md` now says Unicode code points counted by `Array.from(value).length`; the algorithm is unchanged. Existing browser checks accepted 500 ASCII code points and rejected 501. |
| 6 | R-06: Verify HTTPS and deployed behavior before launch. | Accepted | The public host and certificate cannot be verified before an HTTPS URL exists; this remains a launch gate. | Accepted and pending deployment: no deployment or deployed-site test has occurred. Section 9 remains explicitly pending; no public URL, release commit, tag or launch date is claimed. |
| 7 | R-07: Add persistent translation-key parity testing. | Deferred | The owner deferred new testing infrastructure at this stage. | No test file or infrastructure was added. A one-off Node consistency check requested for Section 7.3 found 101 markup binding keys and no missing dictionary keys. |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://darkhan-portfolio.fwh.is |
| Final commit | `841e568` — CP5 launch commit; verified with `git show`. |
| Release tag | Planned: `tsis-01-release` — not created; `git tag --list tsis-01-release` returned no tag. |
| Launch date | 2026-12-11 |
| Hosting limitations | InfinityFree free hosting, as recorded for the project. The live site and its required assets responded successfully in the tested Chromium session; other provider limits were not tested. |
| Known limitations | Only integrated Chromium was used for deployed tests. A second-person user test and true JavaScript-disabled browser test remain unperformed. The planned release tag has not been created; Section 10 remains for the owner's reflection. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | T-31 verified Kazakh, Russian and English content, metadata and `lang` at `#contact`; fragment preserved. |
| Every navigation path | PASS | T-32 clicked all six main navigation links; every hash matched an existing section. |
| Every asset (images, fonts, styles) | PASS | T-33 required page, CSS and JavaScript assets returned HTTP 200; no external font/image assets are used. Host-injected `aes.js` also returned 200. |
| Every form | PASS | T-34 checked empty, whitespace, valid, 500 and 501 code points; validation sent no requests. |
| Mobile layout | PASS | T-35 no horizontal overflow at 375px, 768px or 1440px. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L11 | No second-person manual user test has been performed. |
| L15 | The 400–600 word reflection is intentionally left for the owner to write. |

Per instruction, `submission.yml` was not edited; its `known_fails` value remains unchanged and is not synchronized with this checker run.

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
The main objective of this assignment was to develop and deploy a personal portfolio website using AI-assisted software engineering practices. The website presents my education, technical skills, academic projects, interests and future learning goals. I selected HTML, CSS and JavaScript because they provide a simple and maintainable architecture without requiring a backend, database or external dependencies.

Before starting the implementation, I defined eight functional requirements, seven non-functional requirements, six user stories and six acceptance criteria. I also prepared a prioritized backlog, desktop and mobile wireframes, a use-case diagram and a component diagram. This planning stage established clear requirements and project boundaries before generating the website.

I used ChatGPT for planning and development guidance, while GitHub Copilot generated the initial implementation. The original AI-generated version was preserved in Git commit 8eb08a6. The website uses a dark navy background, teal accents and a personalized D monogram. HTML, CSS, JavaScript and translation dictionaries are stored in separate files to improve maintainability.

One of the most important features was multilingual support. The website supports English, Russian and Kazakh through centralized translation dictionaries. JavaScript updates the interface, page title, metadata and HTML language attribute while preserving the current navigation section.

During the initial quality assurance stage, 18 checks were executed. Two issues were identified. The SHEETS skill label remained in English regardless of the selected language, and unnecessary geographic coordinates were displayed on the homepage. I addressed these findings by adding the missing translations and removing the coordinates and their associated CSS rules. Subsequent browser tests reported that both issues were resolved.

Another improvement involved refactoring the localization logic. Three duplicated loops were replaced with a reusable function called updateLocalizedElements(). This reduced repetition while preserving the existing functionality and safe DOM operations. JavaScript syntax checks passed after the changes.

During the independent agentic review, four recommendations were accepted, one was corrected, one was rejected and one was deferred. An important improvement was adding graceful error handling when the translation script fails to load. I also clarified that the message length limit counts Unicode code points rather than visually perceived characters.

Privacy and security were considered throughout development. The website does not require authentication, a database or analytics. The message validation feature operates locally without transmitting or storing messages. GitHub serves as the external contact method.

The website was successfully deployed on InfinityFree using the public domain darkhan-portfolio.fwh.is. Desktop and mobile screenshots, together with screenshots of all three language versions, were collected as deployment evidence. The deployed-site testing reported successful navigation, language switching, message validation and responsive layouts.

The remaining limitations include restricted browser coverage, the absence of completed independent human usability testing and dependence on free hosting availability. Future improvements could include additional accessibility testing, automated translation consistency checks and usability feedback from other people.

Overall, this assignment demonstrated that AI can accelerate software development, but reliable results still require clear requirements, careful review, testing, privacy decisions, version control and accurate engineering documentation.