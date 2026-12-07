// Videos page: renders one page of 20 videos and the pagination.
// The current page lives in the URL (?page=2), so pages can be shared and the
// back button works.
import { renderPagination } from "../../components/pagination/pagination.js";
import { getVideos } from "./mock-videos.js";

const PER_PAGE = 20;

const list = document.querySelector("[data-video-list]");
const count = document.querySelector("[data-video-count]");
const nav = document.querySelector("[data-video-pagination]");
const heading = document.getElementById("videos-title");

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

// Thumbnail placeholder colour per series (extended brand palette).
const SERIES_TONES = ["navy", "olive", "rust", "plum", "teal", "charcoal"];
const seriesTone = new Map();

function toneFor(series) {
  if (!seriesTone.has(series)) {
    seriesTone.set(series, SERIES_TONES[seriesTone.size % SERIES_TONES.length]);
  }
  return seriesTone.get(series);
}

function formatDuration(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (value) => String(value).padStart(2, "0");
  return hours ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${minutes}:${pad(seconds)}`;
}

function spokenDuration(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  return [hours && `${hours} hour${hours > 1 ? "s" : ""}`, `${minutes} minutes`].filter(Boolean).join(" ");
}

function videoItem(video) {
  const item = document.createElement("li");
  const date = new Date(`${video.date}T00:00:00Z`);

  const link = document.createElement("a");
  link.className = "video-card";
  link.href = video.url;
  link.target = "_blank";
  link.rel = "noopener";

  const thumb = document.createElement("span");
  thumb.className = `video-card__thumb video-card__thumb--${toneFor(video.series)}`;
  thumb.innerHTML = `
    <span class="video-card__series" aria-hidden="true"></span>
    <span class="video-card__play" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
    </span>
    <span class="video-card__duration"></span>`;
  thumb.querySelector(".video-card__series").textContent = video.series;
  const durationEl = thumb.querySelector(".video-card__duration");
  durationEl.textContent = formatDuration(video.duration);
  durationEl.setAttribute("aria-label", `Length ${spokenDuration(video.duration)}`);

  const body = document.createElement("span");
  body.className = "video-card__body";

  const time = document.createElement("time");
  time.className = "video-card__date";
  time.dateTime = video.date;
  time.textContent = dateFormat.format(date);

  const title = document.createElement("span");
  title.className = "video-card__title";
  title.textContent = video.title;

  const meta = document.createElement("span");
  meta.className = "video-card__meta";
  meta.textContent = `${video.speaker} · ${video.passage}`;

  const external = document.createElement("span");
  external.className = "visually-hidden";
  external.textContent = " (opens YouTube in a new tab)";

  body.append(time, title, meta, external);
  link.append(thumb, body);
  item.append(link);
  return item;
}

function pageFromUrl(total) {
  const page = Number.parseInt(new URLSearchParams(window.location.search).get("page") ?? "1", 10);
  if (Number.isNaN(page) || page < 1) return 1;
  return Math.min(page, total);
}

function hrefFor(page) {
  const url = new URL(window.location.href);
  if (page === 1) url.searchParams.delete("page");
  else url.searchParams.set("page", String(page));
  return `${url.pathname}${url.search}`;
}

function render(videos, page) {
  const totalPages = Math.max(1, Math.ceil(videos.length / PER_PAGE));
  const start = (page - 1) * PER_PAGE;
  const pageVideos = videos.slice(start, start + PER_PAGE);

  list.replaceChildren(...pageVideos.map(videoItem));
  count.textContent = `${start + 1}–${start + pageVideos.length} of ${videos.length} videos`;
  renderPagination(nav, { current: page, total: totalPages, href: hrefFor });
  document.title = page > 1
    ? `Videos (page ${page}) — International Baptist Church Eindhoven`
    : "Videos — International Baptist Church Eindhoven";
}

async function init() {
  const videos = await getVideos();
  const totalPages = Math.max(1, Math.ceil(videos.length / PER_PAGE));
  render(videos, pageFromUrl(totalPages));

  nav.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-page]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    const page = Number(link.dataset.page);
    history.pushState({ page }, "", hrefFor(page));
    render(videos, page);
    // Take the reader back to the top of the list, and move focus there.
    heading.focus({ preventScroll: true });
    heading.closest("section").scrollIntoView({ block: "start" });
  });

  window.addEventListener("popstate", () => render(videos, pageFromUrl(totalPages)));
}

init();
