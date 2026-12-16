// Wires the start screen, the story player and the share card together.
// The pasted year only lives in this tab (sessionStorage), and nothing is ever sent anywhere.

import { PROMPT, SAMPLE } from "./prompt.js";
import { extractJSON, normalize, hasEnough } from "./parse.js";
import { buildSlides } from "./slides.js";
import { drawCard, saveCard } from "./card.js";

const $ = (s) => document.querySelector(s);
const home = $("#home"), story = $("#story"), slidesEl = $("#slides"), barsEl = $("#bars");
const input = $("#paste"), errorEl = $("#error"), toast = $("#toast");
const KEY = "ayir-year";

let year = null, slides = [], idx = 0, cardCanvas = null;

$("#prompt-text").textContent = PROMPT;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast.t);
  showToast.t = setTimeout(() => toast.classList.remove("show"), 2200);
}

async function copyPrompt() {
  try {
    await navigator.clipboard.writeText(PROMPT);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = PROMPT; document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove();
  }
  showToast("Prompt copied. Paste it into a new chat.");
}

const ERRORS = {
  empty: "Paste the reply from ChatGPT or Claude first.",
  nojson: "That doesn't look like the reply from the prompt. Copy the whole code block it sent back, then paste it here.",
  badjson: "Part of that reply got cut off or changed. Copy the whole code block again (most chats have a copy button on it) and paste it here.",
  thin: "Your AI didn't have much to go on yet. Make sure memory is on in its settings, chat with it a bit more, and try again."
};

function start(data) {
  errorEl.textContent = "";
  let y;
  try {
    y = normalize(data);
  } catch {
    errorEl.textContent = ERRORS.badjson; return;
  }
  if (!hasEnough(y)) { errorEl.textContent = ERRORS.thin; return; }
  year = y;
  try { sessionStorage.setItem(KEY, JSON.stringify(data)); } catch { /* private mode */ }
  play();
}

function fromPaste() {
  try {
    start(extractJSON(input.value));
  } catch (e) {
    errorEl.textContent = ERRORS[e.message] || ERRORS.badjson;
  }
}

function play() {
  cardCanvas = null;
  slides = buildSlides(year, { save, restart: () => go(0), home: goHome });
  slidesEl.replaceChildren(...slides);
  barsEl.replaceChildren(...slides.map(() => document.createElement("i")));
  home.hidden = true;
  story.hidden = false;
  document.body.classList.add("playing");
  go(0);
  drawCard(year).then((cv) => {
    cardCanvas = cv;
    const img = slidesEl.querySelector(".card-img");
    if (img) img.src = cv.toDataURL("image/png");
  });
}

// Sparse slides get bigger text and crowded ones get smaller text, so every slide fills
// the screen without anything running off it.
function fit(el) {
  const content = el.querySelector(".content");
  // Measure the big number at its final value, not wherever the count up happens to be.
  const big = el.querySelector("[data-count]"), shown = big?.textContent;
  if (big) big.textContent = parseInt(big.dataset.count, 10).toLocaleString("en-US");
  // Measured from layout boxes (not glyph ink or entrance transforms), so oversized
  // display numbers and mid-animation positions don't count as overflow.
  const over = () => {
    const limit = content.clientHeight - parseFloat(getComputedStyle(content).paddingBottom);
    return [...content.children].some((k) => k.offsetTop + k.offsetHeight > limit + 1 || (k.matches(".huge, .cover-year, .cover-title, .title") && k.scrollWidth > k.clientWidth + 1));
  };
  let s = el.classList.contains("theme-finale") ? 1 : 1.3;
  content.style.setProperty("--fit", s);
  while (over() && s > 0.6) {
    s -= 0.04;
    content.style.setProperty("--fit", s.toFixed(2));
  }
  if (big) big.textContent = shown;
}

function countUp(el) {
  const target = parseInt(el.dataset.count, 10);
  const t0 = performance.now(), dur = 1400;
  const tick = (t) => {
    const p = Math.min(1, (t - t0) / dur);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US");
    if (p < 1 && el.isConnected) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function go(n) {
  idx = Math.max(0, Math.min(slides.length - 1, n));
  slides.forEach((s, i) => s.classList.toggle("active", i === idx));
  [...barsEl.children].forEach((b, i) => { b.className = i < idx ? "done" : i === idx ? "now" : ""; });
  const cur = slides[idx];
  story.classList.toggle("on-neon", /theme-(cover|uses|lessons|changed|verdict)/.test(cur.className));
  // Restart the entrance animations every time a slide is shown.
  cur.classList.remove("play"); void cur.offsetWidth; cur.classList.add("play");
  fit(cur);
  cur.querySelectorAll("[data-count]").forEach(countUp);
}

async function save() {
  if (!cardCanvas) cardCanvas = await drawCard(year);
  const r = await saveCard(cardCanvas, year.year);
  if (r === "downloaded") showToast("Saved to your downloads.");
}

function goHome() {
  try { sessionStorage.removeItem(KEY); } catch { /* ignore */ }
  input.value = "";
  story.hidden = true;
  home.hidden = false;
  document.body.classList.remove("playing");
  window.scrollTo(0, 0);
}

story.addEventListener("click", (e) => {
  if (e.target.closest("[data-nonav], button, a")) return;
  const r = story.getBoundingClientRect();
  if (e.clientX - r.left < r.width * 0.3) go(idx - 1); else go(idx + 1);
});

document.addEventListener("keydown", (e) => {
  if (story.hidden) return;
  if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); go(idx + 1); }
  if (e.key === "ArrowLeft") go(idx - 1);
  if (e.key === "Escape") goHome();
});

const refit = () => { if (!story.hidden && slides[idx]) fit(slides[idx]); };
addEventListener("resize", refit);
// On a first visit the fonts can land after a slide is already sized, so size it again.
document.fonts?.addEventListener?.("loadingdone", refit);

$("#copy").addEventListener("click", copyPrompt);
$("#go").addEventListener("click", fromPaste);
$("#sample").addEventListener("click", () => { input.value = ""; start(SAMPLE); });
$("#close").addEventListener("click", goHome);

// Pick up where they left off if they refresh mid-story (same tab only).
try {
  const saved = sessionStorage.getItem(KEY);
  if (saved) start(JSON.parse(saved));
} catch { /* ignore */ }

// Handy for testing: ?sample opens the demo year straight away.
if (new URLSearchParams(location.search).has("sample") && story.hidden) start(SAMPLE);
