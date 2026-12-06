"""Acceptance checks in a real browser.

python3 tests/check.py                      test dist/ on a local server
python3 tests/check.py https://example.com  test the deployed website
"""
import functools, http.server, json, pathlib, re, sys, threading
from urllib.parse import unquote, urljoin, urlparse
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
LANGS = ["kk", "ru", "en"]
PAGES = ["index", "education", "projects", "activities", "contact"]
ALL = [f"{l}/{p}.html" for l in LANGS for p in PAGES]
TEXT = {l: json.loads((ROOT / f"content/{l}.json").read_text("utf8")) for l in LANGS}
DESKTOP, PHONE = {"width": 1280, "height": 800}, {"width": 360, "height": 740}
TESTS = []


def test(id_, name, covers):
    def add(fn):
        TESTS.append((id_, name, covers, fn))
        return fn
    return add


class Handler(http.server.SimpleHTTPRequestHandler):
    """Static server that shows 404.html, as .htaccess does on the host."""
    def log_message(self, *args): pass
    def send_error(self, code, *args, **kw):
        if code != 404: return super().send_error(code, *args, **kw)
        body = (DIST / "404.html").read_bytes()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


def open_page(browser, url, viewport=DESKTOP, **options):
    page = browser.new_context(viewport=viewport, **options).new_page()
    page.goto(url)
    return page


@test("T-01", "Each page links to all five pages of its language", "NFR-02, AC-14")
def navigation(b, base):
    for path in ALL:
        page = open_page(b, base + path)
        links = page.eval_on_selector_all(".pages a", "a => a.map(x => new URL(x.href).pathname)")
        assert links == [f"/{path[:2]}/{p}.html" for p in PAGES], path
        assert page.locator('.pages [aria-current="page"]').count() == 1, path
        page.context.close()


@test("T-02", "Language selector opens the same page, 45 switches", "AC-01")
def switching(b, base):
    for path in ALL:
        for lang in LANGS:
            page = open_page(b, base + path)
            page.click(f'.languages a[data-lang="{lang}"]')
            page.wait_for_url(f"**/{lang}/{path[3:]}")
            assert page.get_attribute("html", "lang") == lang
            assert page.evaluate("localStorage.getItem('lang')") == lang
            page.context.close()


@test("T-03", "lang, title, description and UTF-8 match the content file", "AC-02")
def metadata(b, base):
    titles = set()
    for path in ALL:
        page, t = open_page(b, base + path), TEXT[path[:2]]
        section = t[path[3:-5]]
        assert page.get_attribute("html", "lang") == path[:2]
        assert section["title"] in page.title()
        assert page.get_attribute('meta[name="description"]', "content") == section["desc"]
        assert page.evaluate("document.characterSet") == "UTF-8"
        titles.add(page.title())
        page.context.close()
    assert len(titles) == 15, "titles are not unique"


@test("T-04", "Name, role and language selector visible without scrolling", "AC-03")
def first_screen(b, base):
    for size in (DESKTOP, PHONE):
        for lang in LANGS:
            page = open_page(b, f"{base}{lang}/index.html", size)
            for selector in ("h1", ".role", ".languages"):
                box = page.locator(selector).bounding_box()
                assert box["y"] >= 0 and box["y"] + box["height"] <= size["height"], (lang, selector)
            page.context.close()


@test("T-05", "Required content is present in each language", "AC-04, AC-05, AC-06")
def content(b, base):
    for lang in LANGS:
        t = TEXT[lang]
        need = {
            "education": [p["name"] for p in t["education"]["places"]] + [t["education"]["doneTitle"], t["education"]["currentTitle"]] + [i[0] for g in t["education"]["groups"] for i in g["items"]],
            "projects": [x for p in t["projects"]["items"] for x in (p["name"], p["text"])],
            "activities": [t["activities"][k] for k in ("workTitle", "club", "planTitle")] + t["activities"]["ach"] + t["activities"]["hobby"],
        }
        for name, strings in need.items():
            page = open_page(b, f"{base}{lang}/{name}.html")
            body = page.inner_text("main")
            for s in strings: assert s in body, (lang, name, s)
            if name == "projects": assert page.locator(".status").count() == len(t["projects"]["items"])
            page.context.close()


@test("T-06", "Form shows errors in the page language and focuses the wrong field", "AC-07")
def form_errors(b, base):
    for lang in LANGS:
        t = TEXT[lang]["contact"]
        page = open_page(b, f"{base}{lang}/contact.html")
        page.click("#contact-form [type=submit]")
        assert page.inner_text("#e-name") == t["errName"] and page.inner_text("#e-msg") == t["errMsg"]
        assert page.evaluate("document.activeElement.id") == "f-name"
        page.fill("#f-name", "Test")
        assert page.inner_text("#e-name") == ""
        page.fill("#f-msg", "a" * 1501)
        page.click("#contact-form [type=submit]")
        assert page.inner_text("#e-msg") == t["errLong"]
        assert page.evaluate("document.activeElement.id") == "f-msg"
        page.context.close()


@test("T-07", "Valid form creates an encoded email and sends nothing to the site", "AC-08")
def form_valid(b, base):
    page = open_page(b, base + "kk/contact.html")
    requests = []
    cdp = page.context.new_cdp_session(page)
    cdp.send("Page.enable")
    cdp.on("Page.frameRequestedNavigation", lambda e: requests.append(e["url"]))
    sent = []
    page.on("request", lambda r: sent.append(r.url) if r.url.startswith("http") else None)
    page.fill("#f-name", "Әсел & Co")
    page.fill("#f-msg", "Сәлем!\nБұл сынақ хабарламасы?")
    page.click("#contact-form [type=submit]")
    page.wait_for_timeout(300)
    assert requests and requests[0].startswith("mailto:"), requests
    assert "Әсел & Co" in unquote(requests[0]) and "&body=" in requests[0] and "%26" in requests[0]
    assert sent == [], sent
    assert page.inner_text("#form-status") == TEXT["kk"]["contact"]["ok"]
    page.context.close()


@test("T-08", "Keyboard: skip link first, works, and focus is visible", "AC-09")
def keyboard(b, base):
    for path in ALL:
        page = open_page(b, base + path)
        page.keyboard.press("Tab")
        assert page.evaluate("document.activeElement.className") == "skip", path
        count = page.locator("a[href]:visible, button:visible, input:visible, textarea:visible").count()
        for _ in range(count - 1):
            page.keyboard.press("Tab")
            style = page.evaluate("getComputedStyle(document.activeElement).outlineStyle + document.activeElement.tagName")
            assert style.startswith("solid"), (path, style)
        page.goto(base + path); page.keyboard.press("Tab"); page.keyboard.press("Enter")
        assert page.evaluate("document.activeElement.id") == "main"
        page.context.close()


@test("T-09", "Structure: landmarks, one h1, heading order, labels, unique ids", "NFR-03")
def structure(b, base):
    for path in ALL:
        page = open_page(b, base + path)
        for tag in ("main", "header", "footer", "h1"): assert page.locator(tag).count() == 1, (path, tag)
        levels = page.eval_on_selector_all("h1,h2,h3,h4", "h => h.map(x => +x.tagName[1])")
        assert all(n - p <= 1 for p, n in zip(levels, levels[1:])), (path, levels)
        assert page.evaluate("[...document.querySelectorAll('input,textarea')].every(f => f.labels.length)")
        assert page.evaluate("[...document.images].every(i => i.alt)")
        assert page.evaluate("(i => new Set(i).size === i.length)([...document.querySelectorAll('[id]')].map(x => x.id))")
        page.context.close()


@test("T-10", "Text contrast is at least 4.5:1 on every page", "NFR-03")
def contrast(b, base):
    script = """() => { const rgb = c => c.match(/[\\d.]+/g).map(Number);
      const lum = c => rgb(c).slice(0,3).map(v => (v/=255) <= .03928 ? v/12.92 : ((v+.055)/1.055)**2.4).reduce((s,v,i) => s+v*[.2126,.7152,.0722][i],0);
      const bg = e => { for (; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (rgb(c)[3] !== 0) return c; } return 'rgb(255,255,255)'; };
      const bad = []; const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const e = w.currentNode.parentElement; if (!w.currentNode.data.trim() || !e.getClientRects().length) continue;
        const a = lum(getComputedStyle(e).color), c = lum(bg(e)); const r = (Math.max(a,c)+.05)/(Math.min(a,c)+.05);
        if (r < 4.5) bad.push(w.currentNode.data.trim().slice(0,30)+' '+r.toFixed(2)); } return bad; }"""
    for path in ALL + ["404.html"]:
        page = open_page(b, base + path)
        assert page.evaluate(script) == [], (path, page.evaluate(script))
        page.context.close()


@test("T-11", "Reduced motion switches the animation off", "AC-10")
def motion(b, base):
    for mode, running in (("reduce", "none"), ("no-preference", "open-left")):
        page = open_page(b, base + "en/index.html", reduced_motion=mode)
        assert page.evaluate("getComputedStyle(document.querySelector('.curtain')).animationName") == running
        page.context.close()


@test("T-12", "No horizontal scrolling at 360, 768, 1024 and 1440 px", "AC-11, NFR-01")
def responsive(b, base):
    for width in (360, 768, 1024, 1440):
        for path in ALL + ["404.html"]:
            page = open_page(b, base + path, {"width": width, "height": 800})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, path)
            page.context.close()


@test("T-13", "Unknown address shows the three-language 404 page with working assets", "AC-12")
def missing(b, base):
    page = b.new_page()
    failed = []
    url = base + "en/no/such/page"
    page.on("response", lambda r: failed.append(r.url) if r.status >= 400 and r.url != url else None)
    response = page.goto(url); page.wait_for_load_state("networkidle")
    assert response.status == 404
    assert failed == [], failed
    assert page.eval_on_selector_all("a[data-lang]", "a => a.map(x => new URL(x.href).pathname)") == [f"/{l}/index.html" for l in LANGS]
    assert page.evaluate("getComputedStyle(document.body).backgroundColor") == "rgb(92, 15, 32)"
    page.close()


@test("T-14", "Release and source contain no phone, GPA, grades, student ID or secrets", "AC-13")
def private_data(b, base):
    pattern = re.compile(r"\+7[\s(]*7\d\d|\b\d\dB\d{6}\b|GPA\s*[:=]|password\s*[:=]|api[_-]?key", re.I)
    for folder in (DIST, ROOT / "content", ROOT / "src"):
        for file in folder.rglob("*"):
            if file.suffix in {".html", ".js", ".mjs", ".json", ".css", ""} and file.is_file():
                found = pattern.search(file.read_text("utf8"))
                assert not found, (file.name, found and found.group())


@test("T-15", "All local links, anchors and assets load; no third-party request or console error", "AC-14, NFR-04, NFR-05")
def links(b, base):
    host, seen = urlparse(base).netloc, set()
    for path in ["index.html"] + ALL:
        page, problems = b.new_page(), []
        page.on("response", lambda r: problems.append(r.url) if r.status >= 400 else None)
        page.on("request", lambda r: problems.append(r.url) if urlparse(r.url).netloc != host else None)
        page.on("console", lambda m: problems.append(m.text) if m.type == "error" else None)
        page.goto(base + path); page.wait_for_load_state("networkidle")
        assert problems == [], (path, problems)
        seen |= {urljoin(page.url, h) for h in page.eval_on_selector_all("a", "a => a.map(x => x.href)") if urlparse(h).netloc == host}
        page.close()
    page = b.new_page()
    for url in sorted(seen):
        page.goto(url)
        assert page.locator("h1").inner_text() != "404", url
        anchor = urlparse(url).fragment
        assert not anchor or page.locator(f"#{anchor}").count() == 1, url
    page.close()


@test("T-16", "Content works without JavaScript; the form is replaced by a hint", "NFR-08")
def no_script(b, base):
    for lang in LANGS:
        page = open_page(b, f"{base}{lang}/contact.html", java_script_enabled=False)
        assert page.locator("#contact-form").is_hidden()
        assert TEXT[lang]["contact"]["noJs"] in page.inner_text("main")
        page.click('.languages a[data-lang="en"]')
        assert page.url.endswith("/en/contact.html")
        page.context.close()


@test("T-17", "Entry page uses the browser language and survives blocked storage", "FR-02, NFR-08")
def entry(b, base):
    for locale, lang in (("ru-RU", "ru"), ("kk-KZ", "kk"), ("en-US", "en")):
        page = open_page(b, base, locale=locale)
        page.wait_for_url(f"**/{lang}/index.html"); page.context.close()
    context, errors = b.new_context(locale="ru-RU"), []
    context.add_init_script("Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked') } })")
    page = context.new_page(); page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(base); page.wait_for_url("**/ru/index.html"); page.click('.languages a[data-lang="kk"]'); page.wait_for_url("**/kk/index.html")
    assert errors == []; context.close()
    page = open_page(b, base, locale="fr-FR")
    assert page.locator("a[data-lang]").count() == 3; page.context.close()


@test("T-18", "Each page with assets is below 300 KB", "NFR-06")
def weight(b, base):
    shared = sum(f.stat().st_size for f in (DIST / "assets").rglob("*") if f.suffix != ".txt")
    for path in ALL: assert shared + (DIST / path).stat().st_size < 300_000, path


@test("T-19", "Header links are at least 44 px high on a phone", "NFR-02, NFR-03")
def touch_targets(b, base):
    for path in ALL:
        page = open_page(b, base + path, PHONE)
        heights = page.eval_on_selector_all(".top a", "a => a.map(x => x.getBoundingClientRect().height)")
        assert min(heights) >= 44, (path, heights)
        page.context.close()


def main():
    server = None
    if len(sys.argv) > 1:
        base = sys.argv[1].rstrip("/") + "/"
    else:
        server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Handler, directory=str(DIST)))
        threading.Thread(target=server.serve_forever, daemon=True).start()
        base = f"http://127.0.0.1:{server.server_port}/"
    rows = []
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for id_, name, covers, fn in TESTS:
            try: fn(browser, base); result, note = "Pass", ""
            except Exception as error: result, note = "FAIL", f"{type(error).__name__}: {str(error)[:200]}"
            rows.append((id_, name, covers, result)); print(id_, result, name, note)
        version = browser.version
        browser.close()
    if server:
        lines = ["# Automated test results", "", f"Local release files, Chromium {version}.", "", "| ID | Test | Covers | Result |", "|---|---|---|---|"]
        (ROOT / "docs/04-test-results.md").write_text("\n".join(lines + [f"| {' | '.join(r)} |" for r in rows]) + "\n", "utf8")
    sys.exit(any(r[3] == "FAIL" for r in rows))


main()
