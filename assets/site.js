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
  const entries = [...window.logEntries].sort((a, b) =>
    (b.time || "").localeCompare(a.time || "") || b.id.localeCompare(a.id)
  );
  for (const entry of entries) {
    const copy = entry.translations[locale] || entry.translations.es;
    if (!copy) continue;
    const row = make("article", null, "log-row");
    const id = make("div", null, "entry-time");
    if (entry.time) {
      const time = make("time", entry.time);
      time.dateTime = entry.date + "T" + entry.time + ":00-04:00";
      id.append(time, make("span", entry.timeSource || "Hora"));
    } else {
      id.append(make("span", "Sin hora registrada"));
    }
    const body = make("div");
    body.append(make("span", copy.category, "entry-tag"),
      make("h3", copy.title), make("p", copy.summary));
    const open = make("button", "Leer ↗", "open-entry");
    open.setAttribute("aria-label", (strings.read ?? content.es.read) + ": " + copy.title);
    open.onclick = () => {
      const area = document.querySelector("#entry-content");
      const stamp = entry.time ? [entry.timeSource, entry.time].filter(Boolean).join(" · ") : "Sin hora registrada";
      area.replaceChildren(make("div", [copy.category, stamp].filter(Boolean).join(" · "), "entry-tag"), make("h2", copy.title));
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

const album = window.photoAlbum || [];
const photoDialog = document.querySelector("#photo-dialog");
let activePhotos = album;
let photoIndex = 0;
function showPhoto(index) {
  if (!activePhotos.length) return;
  photoIndex = (index + activePhotos.length) % activePhotos.length;
  const photo = activePhotos[photoIndex];
  const image = document.querySelector("#photo-large");
  image.src = new URL(photo.file, assetBase).href;
  image.alt = photo.description;
  document.querySelector("#photo-title").textContent = photo.title;
  document.querySelector("#photo-description").textContent =
    photo.description + (photo.time ? " · Foto " + photo.time : "");
  document.querySelector("#photo-count").textContent = (photoIndex + 1) + " / " + activePhotos.length;
}
function renderAlbum(filter = "todas") {
  activePhotos = filter === "todas" ? album : album.filter(photo => photo.type === filter);
  const grid = document.querySelector("#album-grid");
  grid.replaceChildren();
  activePhotos.forEach((photo, index) => {
    const card = make("button", null, "album-card");
    card.type = "button";
    const image = make("img");
    image.src = new URL(photo.file, assetBase).href;
    image.alt = "";
    image.loading = "lazy";
    const caption = make("span", null, "album-card-caption");
    caption.append(make("span", photo.type === "juego" ? "Juego" : "Evento", "entry-tag"),
      make("strong", photo.title));
    if (photo.time) caption.append(make("small", "Foto · " + photo.time));
    card.append(image, caption);
    card.onclick = () => { showPhoto(index); photoDialog.showModal(); };
    grid.append(card);
  });
}
document.querySelectorAll("[data-filter]").forEach(button => {
  button.onclick = () => {
    document.querySelectorAll("[data-filter]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    renderAlbum(button.dataset.filter);
  };
});
document.querySelector("#close-photo").onclick = () => photoDialog.close();
document.querySelector("#prev-photo").onclick = () => showPhoto(photoIndex - 1);
document.querySelector("#next-photo").onclick = () => showPhoto(photoIndex + 1);
photoDialog.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showPhoto(photoIndex + (event.key === "ArrowRight" ? 1 : -1));
  }
});
renderAlbum();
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
