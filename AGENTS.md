# Instructions for AI coding assistants

**Scope:** static personal website, five pages in three languages. No login, database, analytics, framework or third-party request.

**Read first:** `docs/01-requirements.md`, `docs/02-content-privacy.md`, `docs/03-design.md`.

**Commands:** `node build.mjs`, then `python3 tests/check.py`.

**Conventions**
- Edit text only in `content/`. Change all three languages together and keep the keys identical.
- Edit structure in `src/template.mjs`. Never edit `dist/` by hand.
- Escape every text value with `esc()`. No inline script or style; the Content Security Policy blocks them.
- The content must work without JavaScript. Wrap storage access in try/catch.
- Use only facts supplied by the author. Do not invent achievements, numbers or dates.
- Never add a phone number, GPA, grades, student ID, home address, teammates' names or passwords.

**Done means:** the build succeeds, every test passes, AC-01 to AC-13 in `docs/01-requirements.md` hold, and the author has read changed text in all three languages.
