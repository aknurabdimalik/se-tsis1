# T3. Software design

## Architecture
The website is a static site. `build.mjs` (Node.js, no packages) reads one content file per language, passes it to the functions in `src/template.mjs` and writes complete HTML pages to `dist/`. The contents of `dist/` are uploaded to `htdocs`. There is no server code and no database, so there is no server input to attack and no password to protect.

**Page structure:** skip link, header (name, main navigation, language selector), one `main` with one `h1`, footer. **Navigation:** the same five links on every page; `aria-current="page"` marks the current one.

**Language switching:** every language has its own folder (`/kk/`, `/ru/`, `/en/`) and the same file names. The selector is three ordinary links to the same file in another folder, so it works without JavaScript and every version can be shared by address. `lang` and `hreflang` are set on each page. The entry page `/` forwards to the remembered language, or to the browser language, and shows three links if scripts are off.

**Storage:** the only stored value is the chosen language code in the visitor's `localStorage`. If storage is blocked, the site works without it.

## Visual idea
The author labels data for machine learning. The design borrows the tools of annotation: her name sits in a selection frame with corner handles, and key phrases in the introduction are marked and labelled like annotated text. Each marked phrase is a link to the page that gives the evidence. Colours requested by the author: yellow `#FFD60A`, black `#000000`, white `#FFFFFF`, with pale yellow `#FFF3B0` and grey `#555555` in support. Typeface: Fira Sans, which contains all Kazakh letters.

## Design decisions
| ID | Decision | Alternative | Trade-off |
|---|---|---|---|
| DD-01 | Separate HTML page per language, generated at build time | One page with JavaScript that swaps text | More files and a build step, but correct `lang` and metadata, shareable addresses and no dependence on scripts |
| DD-02 | Form prepares a `mailto:` message | PHP mail or a third-party form service | The visitor needs a mail app, but no messages are stored, nothing can be used to send spam and free-hosting mail limits do not matter |
| DD-03 | Hand-written CSS | Bootstrap or Tailwind | No ready-made widgets, but one small file that the author can explain |
| DD-04 | Fonts stored on the site | Google Fonts | Files must be subset and licensed, but visitors' addresses are not sent to a third party |

## Reused components
Only Fira Sans (SIL Open Font License 1.1, text in `src/assets/fonts/OFL.txt`). No framework, template, icon set or JavaScript library is used at run time.
