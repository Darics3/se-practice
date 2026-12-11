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
| Vibe-coding platform and plan (`free` and its name) | |
| Assistant (tool) | |
| Exact model (with its version, or `not displayed`) | |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | |
| Hosting (InfinityFree, the subdomain) | |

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
| Testing and HTTPS deployment | AC-01 to AC-06 | must | 2 | planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | 91082c1 | none | Defined requirements, acceptance criteria, Agile backlog, content and privacy rules. Opened PR #19. |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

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
├── Interests and Future Goals (#goals)
├── Contact and Message Validation (#contact)
└── Privacy Statement (#privacy)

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

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
