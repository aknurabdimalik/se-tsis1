// Page structure. All visible text comes from content/<lang>.json.
import { art, curtain, props, valance } from "./art.mjs";

export const PAGES = ["index", "education", "projects", "activities", "contact"];

const HOBBY_ART = ["masks", "music", "film"];

const CSP = "default-src 'none'; style-src 'self'; script-src 'self'; font-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'";

export const esc = (text) =>
  String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const list = (items, render) => items.map(render).join("\n");

function head({ lang, title, desc, root, extra = "" }) {
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#3B3D25">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${root}assets/fonts/stage-serif.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="${root}assets/style.css">
<script src="${root}assets/app.js" defer></script>
${extra}</head>`;
}

const entry = (level) => ({ when, name, text }) => `<li class="entry">
<p class="when">${esc(when)}</p>
<div><h${level}>${esc(name)}</h${level}><p>${esc(text)}</p></div>
</li>`;

const row = ([term, text]) => `<div><dt>${esc(term)}</dt><dd>${esc(text)}</dd></div>`;

const bodies = {
  index(t, all) {
    const phrase = ([text, target]) => {
      if (!target) return esc(text);
      const [page, hash] = target.split("#");
      return `<a href="${page}.html${hash ? "#" + hash : ""}">${esc(text)}</a>`;
    };
    const cards = Object.entries(t.explore);
    return `<section class="stage">
${valance}<div class="light"></div>${curtain("left")}${curtain("right")}
<div class="title"><h1>${all.person.split(" ").map((w) => `<span>${esc(w)}</span>`).join(" ")}</h1><p class="role">${esc(t.role)}</p></div>
${props}</section>
<section class="wrap intro"><p class="lead">${t.intro.map(phrase).join("")}</p></section>
<section class="wrap"><h2>${esc(t.exploreTitle)}</h2><ul class="cards">${list(cards, ([page, text]) => `<li class="card">${art(page)}<div><h3><a href="${page}.html">${esc(all.nav[page])}</a></h3><p>${esc(text)}</p></div></li>`)}</ul></section>
<section class="dark"><div class="wrap split"><h2>${esc(t.nowTitle)}</h2><div><p>${esc(t.now)}</p><a class="button" href="contact.html">${esc(t.cta)}</a></div></div></section>`;
  },

  education: (t) => `<ol class="entries wrap">${list(t.places, entry(2))}</ol>
<section class="wrap"><h2>${esc(t.doneTitle)}</h2><p>${esc(t.doneIntro)}</p>
${list(t.groups, (g) => `<div class="split"><h3>${esc(g.name)}</h3><dl class="rows">${list(g.items, row)}</dl></div>`)}</section>
<section class="pale"><div class="wrap split"><h2>${esc(t.currentTitle)}</h2><ul class="plain">${list(t.current, (c) => `<li>${esc(c)}</li>`)}</ul></div></section>
<section class="wrap split"><h2>${esc(t.skillsTitle)}</h2><dl class="rows">${list(t.skills, row)}</dl></section>`,

  projects: (t, all, cfg) => `<ul class="cards wrap">${list(t.items, (p) => `<li class="card">${art(p.art)}<div>
<p class="status${p.progress ? " now" : ""}">${esc(p.progress ? t.progress : t.done)}</p><h2>${esc(p.name)}</h2><p class="meta">${esc(p.meta)}</p>
<p>${esc(p.text)}</p></div></li>`)}</ul>
<div class="wrap after"><a class="button" href="${esc(cfg.github)}" rel="me noopener">${esc(t.more)}</a></div>`,

  activities: (t) => `<section class="wrap"><h2>${esc(t.workTitle)}</h2><ul class="entries">${list(t.work, entry(3))}</ul></section>
<section class="pale"><div class="wrap split"><h2>${esc(t.achTitle)}</h2><ul class="plain">${list(t.ach, (a) => `<li>${esc(a)}</li>`)}</ul></div></section>
<section class="wrap split" id="clubs"><h2>${esc(t.clubTitle)}</h2><p>${esc(t.club)}</p></section>
<section class="wrap split"><h2>${esc(t.hobbyTitle)}</h2><ul class="hobbies">${list(t.hobby, (h, i) => `<li>${art(HOBBY_ART[i])}${esc(h)}</li>`)}</ul></section>
<section class="dark"><div class="wrap split"><h2>${esc(t.planTitle)}</h2><dl class="rows">${list(t.plans, row)}</dl></div></section>`,

  contact: (t, all, cfg) => `<section class="wrap"><dl class="rows links">
<div><dt>${esc(t.email)}</dt><dd><a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a></dd></div>
<div><dt>LinkedIn</dt><dd><a href="${esc(cfg.linkedin)}" rel="me noopener">aknur-abdimalik</a></dd></div>
<div><dt>GitHub</dt><dd><a href="${esc(cfg.github)}" rel="me noopener">aknurabdimalik</a></dd></div></dl></section>
<section class="pale"><div class="wrap split"><h2 id="form-title">${esc(t.formTitle)}</h2><div>
<noscript><p>${esc(t.noJs)}</p></noscript>
<form id="contact-form" hidden novalidate aria-labelledby="form-title" data-email="${esc(cfg.email)}" data-subject="${esc(t.subject)}" data-err-name="${esc(t.errName)}" data-err-msg="${esc(t.errMsg)}" data-err-long="${esc(t.errLong)}" data-ok="${esc(t.ok)}" data-copied="${esc(t.copied)}" data-copy-fail="${esc(t.copyFail)}">
<p>${esc(t.formHint)}</p>
<label for="f-name">${esc(t.fName)}</label><input id="f-name" name="name" autocomplete="name" maxlength="80" required aria-describedby="e-name"><p class="error" id="e-name"></p>
<label for="f-msg">${esc(t.fMsg)}</label><textarea id="f-msg" name="message" rows="6" required aria-describedby="e-msg"></textarea><p class="error" id="e-msg"></p>
<button class="button" type="submit">${esc(t.send)}</button>
<p id="form-status" role="status"></p><button class="button quiet" type="button" id="copy" hidden>${esc(t.copy)}</button>
</form></div></div></section>
<section class="wrap split" id="privacy"><h2>${esc(t.privTitle)}</h2><ul class="plain">${list(t.priv, (p) => `<li>${esc(p)}</li>`)}</ul></section>`,
};

export function renderPage(page, all, langs, cfg) {
  const t = all[page];
  const file = page === "index" ? "" : page + ".html";
  const base = cfg.siteUrl.replace(/\/$/, "");
  const title = page === "index" ? t.title : `${t.title} | ${all.person}`;
  const alternates = base
    ? list(langs, (l) => `<link rel="alternate" hreflang="${l.code}" href="${base}/${l.code}/${file}">`) +
      `\n<link rel="canonical" href="${base}/${all.code}/${file}">\n`
    : "";
  const current = (yes) => (yes ? ' aria-current="page"' : "");
  const intro = page === "index" ? "" : `<div class="page-head">${valance}<div class="wrap"><h1>${esc(t.h1)}</h1>${t.intro ? `<p>${esc(t.intro)}</p>` : ""}</div></div>`;
  return `${head({ lang: all.code, title, desc: t.desc, root: "../", extra: alternates })}
<body>
<a class="skip" href="#main">${esc(all.skip)}</a>
<header class="top"><div class="wrap">
<nav class="languages" aria-label="${esc(all.langLabel)}"><ul>${list(langs, (l) => `<li><a href="../${l.code}/${page}.html" lang="${l.code}" hreflang="${l.code}" data-lang="${l.code}"${l.code === all.code ? ' aria-current="true"' : ""}>${esc(l.name)}</a></li>`)}</ul></nav>
<nav class="pages" aria-label="${esc(all.navLabel)}"><ul>${list(PAGES, (p) => `<li><a href="${p}.html"${current(p === page)}>${esc(all.nav[p])}</a></li>`)}</ul></nav>
</div></header>
<main id="main" tabindex="-1">
${intro}${bodies[page](t, all, cfg)}
</main>
<footer><div class="wrap"><p>${esc(all.footer)}</p><p><a href="contact.html#privacy">${esc(all.footerPrivacy)}</a> <a href="${esc(cfg.github)}" rel="me noopener">${esc(all.sourceLabel)}</a></p></div></footer>
</body>
</html>
`;
}

// Entry page and 404 page: one short line per language. `root` is "/" for 404,
// because the server can show it at any depth.
export function renderMultilingual({ kind, langs, lines, title, root }) {
  return `${head({ lang: "en", title, desc: title, root })}
<body class="entry-page" data-kind="${kind}">
<main class="wrap"><h1>${esc(title)}</h1>
<ul>${list(langs, (l) => `<li lang="${l.code}"><p>${esc(lines[l.code])}</p><a class="button" href="${root}${l.code}/index.html" hreflang="${l.code}" data-lang="${l.code}">${esc(l.name)}</a></li>`)}</ul>
</main></body>
</html>
`;
}
