// Draws the 9:16 share card on a canvas, so people can save it as a real image
// instead of screenshotting. Everything is drawn in the browser; nothing is uploaded.
// The card: solid lime with black text, the verdict in a black panel, then four findings
// in a two by two grid of light black tiles.

export const SITE_URL = "thataiputzinggirl.github.io/ai-year-in-review";

const W = 1080, H = 1920, P = 72;
const C = { lime: "#C6FF3D", ink: "#0B0D09", white: "#FFFFFF", tile: "rgba(11,13,9,0.13)", line: "rgba(11,13,9,0.3)" };
const FB = '"Avenir Next", "Helvetica Neue", Arial, sans-serif';
const DISPLAY = `"Clash Display", ${FB}`, BODY = `"Switzer", ${FB}`, MONO = '"JetBrains Mono", Menlo, monospace';

function wrap(ctx, text, maxW, maxLines) {
  const words = String(text).split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    let last = kept[maxLines - 1];
    while (ctx.measureText(last + "…").width > maxW && last.includes(" ")) last = last.slice(0, last.lastIndexOf(" "));
    kept[maxLines - 1] = last + "…";
    return kept;
  }
  return lines;
}

// Same number of lines, but evened out, so no line ends up with one lonely word.
function balance(ctx, text, maxW, maxLines) {
  const best = wrap(ctx, text, maxW, maxLines);
  let out = best;
  for (let w = maxW - 10; w > maxW * 0.5; w -= 10) {
    const t = wrap(ctx, text, w, 99);
    if (t.length > best.length || best.join(" ") !== t.join(" ")) break;
    out = t;
  }
  return out;
}

// Clash Display sets its words tight, so they get a little more air.
function display(ctx, size) { ctx.font = `600 ${size}px ${DISPLAY}`; ctx.wordSpacing = `${(size * 0.08).toFixed(1)}px`; }
function plain(ctx, font) { ctx.font = font; ctx.wordSpacing = "0px"; }

function rr(ctx, x, y, w, h, r, fill) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); }

function hatch(ctx, x, y, w, h, r) {
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip();
  ctx.strokeStyle = "rgba(11,13,9,0.12)"; ctx.lineWidth = 12;
  for (let i = -h; i < w + h; i += 30) { ctx.beginPath(); ctx.moveTo(x + i, y); ctx.lineTo(x + i + h, y + h); ctx.stroke(); }
  ctx.restore();
}

// A finding in the grid: a small label on top, then the text as large as the tile allows.
function tile(ctx, x, y, w, h, t) {
  const pad = 36, inner = w - pad * 2;
  rr(ctx, x, y, w, h, 40, C.tile);
  ctx.fillStyle = C.ink;
  plain(ctx, `700 26px ${MONO}`);
  ctx.fillText(t.label.toUpperCase(), x + pad, y + 60);
  const top = y + 84, room = h - 84 - 30;
  let size = t.big ? 144 : 52, ls;
  const fits = () => {
    display(ctx, size);
    ls = wrap(ctx, t.text, inner, 9);
    return ls.length * size * 1.1 + (t.sub ? 40 : 0) <= room && ls.every((l) => ctx.measureText(l).width <= inner);
  };
  while (!fits() && size > 24) size -= 2;
  ls.forEach((l, i) => ctx.fillText(l, x + pad, top + size * 0.84 + i * size * 1.1));
  if (t.sub) { plain(ctx, `600 29px ${BODY}`); ctx.fillText(t.sub, x + pad, top + size * 0.84 + 52); }
}

export async function drawCard(y) {
  try {
    await Promise.all([document.fonts.load(`600 200px ${DISPLAY}`), document.fonts.load(`600 42px ${BODY}`), document.fonts.load(`700 26px ${MONO}`)]);
  } catch { /* fallback fonts are fine */ }

  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");
  const full = W - P * 2;
  ctx.fillStyle = C.lime; ctx.fillRect(0, 0, W, H);

  // Header, like the cover slide: the striped shape in the corner and the year on top of it.
  hatch(ctx, W - 400, -110, 520, 500, 110);
  ctx.fillStyle = C.ink;
  ctx.font = `700 30px ${MONO}`;
  ctx.fillText(`${y.name ? `${y.name}'s year ` : "My year "}with ${y.madeWith}`.toUpperCase(), P, 112);
  ctx.letterSpacing = "-8px";
  ctx.font = `600 290px ${DISPLAY}`;
  ctx.fillText(String(y.year), P - 10, 356);
  ctx.letterSpacing = "-2px";
  display(ctx, 104);
  ctx.fillText("Year in Review", P - 2, 476);
  ctx.letterSpacing = "0px";

  // The lead: the verdict in its black panel, or the headline when the reply has no verdict.
  let yy = 532;
  if (y.verdict) {
    const pad = 48, inner = full - pad * 2;
    // Long names step down in size until they fit on two lines, so a name is never cut off.
    let nm, size = 124;
    do { size -= 4; display(ctx, size); nm = wrap(ctx, y.verdict.name, inner, 2); } while ((nm.join(" ") !== y.verdict.name || nm.some((l) => ctx.measureText(l).width > inner)) && size > 60);
    const step = size * 0.98;
    plain(ctx, `600 42px ${BODY}`);
    const jl = balance(ctx, `\u201C${y.verdict.judgment}\u201D`, inner, 4);
    const nameTop = 96 + size * 0.86, quoteTop = nameTop + (nm.length - 1) * step + 78;
    const h = quoteTop + (jl.length - 1) * 54 + 52;
    rr(ctx, P, yy, full, h, 48, C.ink);
    ctx.fillStyle = C.white;
    plain(ctx, `700 28px ${MONO}`);
    ctx.fillText(`According to ${y.madeWith}, I'm`.toUpperCase(), P + pad, yy + 72);
    display(ctx, size);
    nm.forEach((l, i) => ctx.fillText(l, P + pad - 4, yy + nameTop + i * step));
    plain(ctx, `600 42px ${BODY}`);
    jl.forEach((l, i) => ctx.fillText(l, P + pad, yy + quoteTop + i * 54));
    yy += h + 22;
  } else if (y.headline) {
    // No type in the reply, so the headline takes the black panel instead.
    const pad = 48, step = 76;
    display(ctx, 70);
    const hl = balance(ctx, y.headline, full - pad * 2, 4);
    const h = 170 + (hl.length - 1) * step + 56;
    rr(ctx, P, yy, full, h, 48, C.ink);
    ctx.fillStyle = C.white;
    plain(ctx, `700 28px ${MONO}`);
    ctx.fillText("MY YEAR IN ONE LINE", P + pad, yy + 72);
    display(ctx, 70);
    hl.forEach((l, i) => ctx.fillText(l, P + pad - 2, yy + 162 + i * step));
    yy += h + 22;
  }

  // The findings: a two by two grid that fills the space above the footer.
  // A missing finding is left out, and an odd last one takes the full width.
  const tiles = [];
  if (y.asked) tiles.push({ label: "My big number", text: y.asked.toLocaleString("en-US"), sub: "things I asked for help with", big: true });
  if (y.topUses[0]) tiles.push({ label: "My top use", text: y.topUses[0].use });
  if (y.useful.helped || y.useful.asked) tiles.push({ label: "My most useful chat", text: y.useful.helped || y.useful.asked });
  if (y.plan[0]) tiles.push({ label: `My ${y.year + 1} plan`, text: y.plan[0].task });
  const g = 22, rows = Math.ceil(tiles.length / 2), colW = (full - g) / 2;
  const tileH = Math.min(380, (H - 166 - 40 - yy - g * (rows - 1)) / Math.max(1, rows));
  tiles.forEach((t, i) => {
    const alone = i === tiles.length - 1 && i % 2 === 0;
    tile(ctx, P + (i % 2) * (colW + g), yy + Math.floor(i / 2) * (tileH + g), alone ? full : colW, tileH, t);
  });

  // Footer: the link, no barcode.
  ctx.fillStyle = C.line; ctx.fillRect(P, H - 166, full, 3);
  ctx.fillStyle = C.ink;
  display(ctx, 38); ctx.fillText("Make yours free", P, H - 106);
  plain(ctx, `500 28px ${MONO}`); ctx.fillText(SITE_URL, P, H - 60);

  return cv;
}

export async function saveCard(cv, year) {
  const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
  const file = new File([blob], `my-${year}-year-in-review.png`, { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [file] }) && matchMedia("(pointer: coarse)").matches) {
    try { await navigator.share({ files: [file], title: `My ${year} Year in Review` }); return "shared"; } catch (e) { if (e.name === "AbortError") return "canceled"; }
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = file.name;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  return "downloaded";
}
