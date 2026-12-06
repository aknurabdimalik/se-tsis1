# Personal website of Aknur Abdimalik

A static personal website in Kazakh, Russian and English. Built for KBTU Software Engineering, TSIS #01.

## Commands
| Task | Command |
|---|---|
| Build `dist/` | `node build.mjs` (Node.js 18 or newer, no packages) |
| View locally | `python3 -m http.server 8123 -d dist`, then open http://localhost:8123 |
| Run tests | `python3 tests/check.py` (needs Playwright for Python with Chromium) |

## Structure
| Path | Purpose |
|---|---|
| `content/*.json` | All text, one file per language, identical keys |
| `src/template.mjs` | HTML structure of every page |
| `src/art.mjs` | Illustrations as SVG |
| `src/assets/` | CSS, JavaScript, favicon, fonts |
| `site.config.json` | Public address and contact links |
| `build.mjs` | Checks translations and writes `dist/` |
| `dist/` | Release files; upload its contents to `htdocs` |
| `docs/` | Requirements, privacy review, design, diagram sources, test results |
| `AGENTS.md` | Instructions for AI coding assistants |

## Deployment
Set `siteUrl` in `site.config.json`, run the build and upload the **contents** of `dist/` (including the hidden `.htaccess`) to `htdocs` on InfinityFree. The site must be at the root of the domain.

## License
Code: MIT (`LICENSE`). Personal text in `content/`: all rights reserved by the author. Fira Sans and Stage Serif (a renamed subset of Lora): SIL Open Font License 1.1 (texts in `src/assets/fonts/`).
