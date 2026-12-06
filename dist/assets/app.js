"use strict";

const LANGS = ["kk", "ru", "en"];

// Storage can be blocked by the browser; the site must work without it.
function loadLang() {
  try { return localStorage.getItem("lang"); } catch { return null; }
}
function saveLang(code) {
  try { localStorage.setItem("lang", code); } catch { /* not essential */ }
}

document.querySelectorAll("a[data-lang]").forEach((link) => {
  link.addEventListener("click", () => saveLang(link.dataset.lang));
});

// Entry page: go to the remembered language, then to a browser language.
if (document.body.dataset.kind === "choose") {
  const wanted = [loadLang(), ...navigator.languages.map((l) => l.slice(0, 2))];
  const code = wanted.find((l) => LANGS.includes(l));
  if (code) location.replace(`${code}/index.html`);
}

const form = document.getElementById("contact-form");
if (form) {
  const { name, message } = form.elements;
  const text = form.dataset;
  const status = document.getElementById("form-status");
  const copy = document.getElementById("copy");
  form.hidden = false;

  const setError = (field, error) => {
    document.getElementById(field.getAttribute("aria-describedby")).textContent = error;
    field.setAttribute("aria-invalid", String(Boolean(error)));
    return !error;
  };
  const checkName = () => setError(form.elements.name, form.elements.name.value.trim().length < 2 ? text.errName : "");
  const checkMessage = () => {
    const length = message.value.trim().length;
    return setError(message, length < 10 ? text.errMsg : length > 1500 ? text.errLong : "");
  };

  // After a first error, update the message while the visitor corrects it.
  name.addEventListener("input", () => name.hasAttribute("aria-invalid") && checkName());
  message.addEventListener("input", () => message.hasAttribute("aria-invalid") && checkMessage());

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameOk = checkName();
    const messageOk = checkMessage();
    if (!nameOk || !messageOk) {
      status.textContent = "";
      (nameOk ? message : name).focus();
      return;
    }
    const subject = encodeURIComponent(`${text.subject}: ${name.value.trim()}`);
    const body = encodeURIComponent(message.value.trim());
    location.href = `mailto:${text.email}?subject=${subject}&body=${body}`;
    status.textContent = text.ok;
    copy.hidden = false;
  });

  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(text.email);
      status.textContent = text.copied;
    } catch {
      status.textContent = text.copyFail;
    }
  });
}
