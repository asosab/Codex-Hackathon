const content = window.siteContent;
const assetBase = new URL(".", document.currentScript.src);
const language = document.querySelector("#language");
let locale = "es";
for (const code of Object.keys(content)) {
  if (code === "es") continue;
  const option = document.createElement("option");
  option.value = code;
  option.textContent = code.toUpperCase();
  language.append(option);
}
function renderLocale(code) {
  locale = content[code] ? code : "es";
  const strings = content[locale];
  document.documentElement.lang = locale;
  language.value = locale;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    const value = strings[key] ?? content.es[key];
    node.textContent = value;
  });
  renderEntries();
}
function make(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}
function renderEntries() {
  const list = document.querySelector("#entries");
  const strings = content[locale];
  list.replaceChildren();
  document.querySelector("#count").textContent = window.logEntries.length + " " + (strings.entries ?? content.es.entries);
  for (const entry of window.logEntries) {
    const copy = entry.translations[locale] || entry.translations.es;
    if (!copy) continue;
    const row = make("article", null, "log-row");
    const id = make("span", "N.º " + entry.id, "entry-id");
    const body = make("div");
    body.append(make("span", [copy.category, entry.date].filter(Boolean).join(" · "), "entry-tag"),
      make("h3", copy.title), make("p", copy.summary));
    const open = make("button", "↗", "open-entry");
    open.setAttribute("aria-label", (strings.read ?? content.es.read) + ": " + copy.title);
    open.onclick = () => {
      const area = document.querySelector("#entry-content");
      area.replaceChildren(make("div", "N.º " + entry.id, "entry-tag"), make("h2", copy.title));
      for (const paragraph of (copy.body || "").split("\n\n")) {
        if (paragraph) area.append(make("p", paragraph));
      }
      if (entry.imageFile && /^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(entry.imageFile)) {
        const photo = make("img", null, "entry-photo");
        photo.src = new URL(entry.imageFile, assetBase).href;
        photo.alt = copy.imageAlt || copy.title;
        area.append(photo);
      }
      if (entry.videoUrl) {
        try {
          const video = new URL(entry.videoUrl);
          if (video.protocol === "https:" && ["www.youtube.com", "youtube.com", "youtu.be"].includes(video.hostname)) {
            const link = make("a", "Ver el video en YouTube ↗");
            link.href = video.href;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            area.append(link);
          }
        } catch {
          // Una URL inválida no se muestra.
        }
      }
      document.querySelector("#entry-dialog").showModal();
    };
    row.append(id, body, open);
    list.append(row);
  }
}
let requestNumber = 0;
const localEntries = window.logEntries;
async function loadPublicEntries(code) {
  const url = window.codexSiteConfig && window.codexSiteConfig.publicFeedUrl;
  const request = ++requestNumber;
  window.logEntries = localEntries;
  renderEntries();
  if (!url) return;
  try {
    const endpoint = new URL(url, window.location.href);
    endpoint.searchParams.set("lang", code);
    const response = await fetch(endpoint);
    if (!response.ok) return;
    const data = await response.json();
    if (request !== requestNumber || !Array.isArray(data.entries) || !data.entries.length) return;
    const valid = data.entries.every((entry) =>
      entry && typeof entry.id === "string" && entry.translations &&
      entry.translations[code] && typeof entry.translations[code].title === "string"
    );
    if (!valid) return;
    window.logEntries = data.entries;
    renderEntries();
  } catch {
    // La versión estática sigue disponible si el servicio no responde.
  }
}
language.onchange = () => {
  renderLocale(language.value);
  loadPublicEntries(locale);
};
document.querySelector("#close-entry").onclick = () => document.querySelector("#entry-dialog").close();
renderLocale("es");
loadPublicEntries(locale);
