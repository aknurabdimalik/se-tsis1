// Builds the website into dist/. Usage: node build.mjs
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { PAGES, renderMultilingual, renderPage } from "./src/template.mjs";

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
const out = new URL("./dist/", import.meta.url);
const cfg = read("./site.config.json");
const langs = ["kk", "ru", "en"].map((code) => read(`./content/${code}.json`));

// Stop the build if a translation lacks a key or is empty.
function shape(value, path = "") {
  if (value === null || typeof value !== "object") {
    if (value === "") throw new Error(`Empty text: ${path}`);
    return [path];
  }
  return Object.entries(value).flatMap(([k, v]) => shape(v, `${path}/${k}`));
}
const intro = (l) => ({ ...l, index: { ...l.index, intro: l.index.intro.filter((p) => p[1]).map((p) => p[1]) } });
const expected = shape(intro(langs[0])).join("\n");
for (const l of langs) {
  if (shape(intro(l)).join("\n") !== expected) throw new Error(`content/${l.code}.json has different keys`);
}

rmSync(out, { recursive: true, force: true });
for (const l of langs) {
  mkdirSync(new URL(`${l.code}/`, out), { recursive: true });
  for (const page of PAGES) writeFileSync(new URL(`${l.code}/${page}.html`, out), renderPage(page, l, langs, cfg));
}
writeFileSync(new URL("index.html", out), renderMultilingual({
  kind: "choose", langs, root: "", title: "Aknur Abdimalik",
  lines: { kk: "Сайтты қазақ тілінде ашу", ru: "Открыть сайт на русском языке", en: "Open the website in English" },
}));
writeFileSync(new URL("404.html", out), renderMultilingual({
  kind: "missing", langs, root: "/", title: "404",
  lines: { kk: "Мұндай бет жоқ. Басты бетке өтіңіз.", ru: "Такой страницы нет. Перейдите на главную.", en: "This page does not exist. Go to the home page." },
}));
cpSync(new URL("./src/assets/", import.meta.url), new URL("assets/", out), { recursive: true });
cpSync(new URL("./src/htaccess", import.meta.url), new URL(".htaccess", out));
console.log(`Built ${langs.length * PAGES.length + 2} pages in dist/`);
