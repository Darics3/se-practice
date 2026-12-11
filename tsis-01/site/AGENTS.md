# Site contribution guide

## Scope

This directory is the static, multilingual portfolio for TSIS #01. Keep changes limited to the standalone site source and its directly related documentation. Do not edit the TSIS report, design files, evidence, submission metadata, or tests as part of site work. Do not add a framework, package manager, external font, tracking, backend, or message storage.

## Commands

- Run locally: `py -m http.server 8000` (or `python -m http.server 8000`), then open `http://localhost:8000`.
- Check JavaScript syntax: `node --check app.js` and `node --check translations.js`.
- Check changed files: `git diff --check`.
- There is no build step or dependency installation.

## Conventions

- Keep HTML semantic, UTF-8, and accessible: meaningful landmarks, associated labels, keyboard access, visible focus, and translated accessible names.
- Keep presentation in `style.css`, behaviour in `app.js`, and all user-facing translations in `translations.js`.
- Use vanilla JavaScript and `textContent` for dynamic text. Do not use `innerHTML`.
- When adding visible copy, provide Kazakh, Russian, and English translations and update the initial English fallback in `index.html` where appropriate.
- Preserve the current section when switching language; update the document `lang`, page title, and description.
- Keep the contact demo local-only and prevent form submission or data collection.
- Avoid unsupported biographical claims and private personal information. Prefer system fonts and original CSS.
- Maintain responsive layouts at 375px, 768px, and 1440px; respect reduced-motion preferences.

## Acceptance criteria

- All main sections are reachable by keyboard-accessible navigation and work without horizontal overflow at 375px, 768px, and 1440px.
- Kazakh, Russian, and English cover all visible and accessible text, metadata, placeholders, and validation feedback; language changes preserve the current URL fragment.
- Message validation rejects empty/whitespace-only input and input above 500 characters, gives localized feedback, and sends or stores nothing.
- The site remains usable without JavaScript, with the local-demo limitation stated.
- No tracking, private details, credentials, frameworks, external fonts, or runtime dependencies are introduced.
- JavaScript syntax checks and `git diff --check` pass for modified files.
