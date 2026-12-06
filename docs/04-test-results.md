# Automated test results

Local release files, Chromium 158.0.8127.88.

| ID | Test | Covers | Result |
|---|---|---|---|
| T-01 | Each page links to all five pages of its language | NFR-02, AC-14 | Pass |
| T-02 | Language selector opens the same page, 45 switches | AC-01 | Pass |
| T-03 | lang, title, description and UTF-8 match the content file | AC-02 | Pass |
| T-04 | Name, role and language selector visible without scrolling | AC-03 | Pass |
| T-05 | Required content is present in each language | AC-04, AC-05, AC-06 | Pass |
| T-06 | Form shows errors in the page language and focuses the wrong field | AC-07 | Pass |
| T-07 | Valid form creates an encoded email and sends nothing to the site | AC-08 | Pass |
| T-08 | Keyboard: skip link first, works, and focus is visible | AC-09 | Pass |
| T-09 | Structure: landmarks, one h1, heading order, labels, unique ids | NFR-03 | Pass |
| T-10 | Text contrast is at least 4.5:1 on every page | NFR-03 | Pass |
| T-11 | Reduced motion switches the animation off | AC-10 | Pass |
| T-12 | No horizontal scrolling at 360, 768, 1024 and 1440 px | AC-11, NFR-01 | Pass |
| T-13 | Unknown address shows the three-language 404 page with working assets | AC-12 | Pass |
| T-14 | Release and source contain no phone, GPA, grades, student ID or secrets | AC-13 | Pass |
| T-15 | All local links, anchors and assets load; no third-party request or console error | AC-14, NFR-04, NFR-05 | Pass |
| T-16 | Content works without JavaScript; the form is replaced by a hint | NFR-08 | Pass |
| T-17 | Entry page uses the browser language and survives blocked storage | FR-02, NFR-08 | Pass |
| T-18 | Each page with assets is below 300 KB | NFR-06 | Pass |
| T-19 | Header links are at least 44 px high on a phone | NFR-02, NFR-03 | Pass |
