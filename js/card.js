// Draws the 9:16 share card on a canvas, so people can save it as a real image
// instead of screenshotting. Everything is drawn in the browser; nothing is uploaded.
// The card: a lime header, the big number, the headline and three colored rows.

export const SITE_URL = "thataiputzinggirl.github.io/ai-year-in-review";

const W = 1080, H = 1920, PAD = 60, GAP = 24;
const C = { bg: "#0B0D09", card: "#171A14", lime: "#C6FF3D", blue: "#2F7BFF", pink: "#FF5CB8", orange: "#FF8A3D", violet: "#A877FF", ink: "#0B0D09", white: "#FFFFFF", soft: "rgba(255,255,255,0.62)" };
const F = 'Satoshi, "Avenir Next", "Helvetica Neue", Arial, sans-serif';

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

function rr(ctx, x, y, w, h, r, fill) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); }

function lines(ctx, text, x, y, { size, weight = 700, color, maxW, max = 2, lh = 1.15 }) {
  ctx.font = `${weight} ${size}px ${F}`; ctx.fillStyle = color;
  const ls = wrap(ctx, text, maxW, max);
  ls.forEach((l, i) => ctx.fillText(l, x, y + i * size * lh));
  return y + ls.length * size * lh;
}

function hatch(ctx, x, y, w, h, r) {
  ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.clip();
  ctx.strokeStyle = "rgba(11,13,9,0.12)"; ctx.lineWidth = 12;
  for (let i = -h; i < w + h; i += 30) { ctx.beginPath(); ctx.moveTo(x + i, y); ctx.lineTo(x + i + h, y + h); ctx.stroke(); }
  ctx.restore();
}

// A labeled row: small caps label, then the text, on a solid neon block.
function row(ctx, y, label, body, bg, fg) {
  ctx.font = `700 42px ${F}`;
  const ls = wrap(ctx, body, W - 144 - 88, 2);
  const h = 160 + (ls.length - 1) * 52;
  rr(ctx, 72, y, W - 144, h, 40, bg);
  ctx.fillStyle = fg;
  ctx.globalAlpha = 0.75; ctx.font = `700 28px ${F}`;
  ctx.fillText(label.toUpperCase(), 72 + 44, y + 60);
  ctx.globalAlpha = 1; ctx.font = `700 42px ${F}`;
  ls.forEach((l, i) => ctx.fillText(l, 72 + 44, y + 120 + i * 52));
  return y + h + 22;
}

export async function drawCard(y) {
  try {
    await Promise.all([document.fonts.load(`900 200px ${F}`), document.fonts.load(`700 42px ${F}`), document.fonts.load(`500 30px ${F}`)]);
  } catch { /* fallback fonts are fine */ }

  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
  const P = 72;

  // Lime header panel, like the cover slide.
  const panelH = 570;
  rr(ctx, P, P, W - P * 2, panelH, 64, C.lime);
  hatch(ctx, W - P - 330, P, 330, 330, 64);
  ctx.fillStyle = C.ink;
  ctx.font = `900 250px ${F}`;
  ctx.fillText(String(y.year), P + 50, P + 285);
  ctx.font = `900 96px ${F}`;
  ctx.fillText("Year in Review", P + 54, P + 400);
  const tag = `with ${y.madeWith}${y.name ? `  \u00B7  ${y.name}` : ""}`;
  ctx.font = `700 34px ${F}`;
  const tw = ctx.measureText(tag).width;
  rr(ctx, P + 54, P + 448, tw + 64, 74, 37, C.ink);
  ctx.fillStyle = C.lime; ctx.fillText(tag, P + 86, P + 497);

  // The middle is drawn on its own layer, then fitted between the panel and the footer.
  const mid = document.createElement("canvas");
  mid.width = W; mid.height = H;
  const m = mid.getContext("2d");
  // One reading path on one left edge: the number, then the story, then the details.
  let yy = 0;
  if (y.asked) {
    const n = y.asked.toLocaleString("en-US");
    m.font = `900 ${n.length > 4 ? 170 : 210}px ${F}`;
    m.fillStyle = C.blue;
    m.fillText(n, P - 6, yy + 172);
    m.fillStyle = C.white; m.font = `700 42px ${F}`;
    m.fillText("things I asked for help with", P, yy + 232);
    yy += 274;
  }
  if (y.headline) {
    m.fillStyle = "rgba(255,255,255,0.16)"; m.fillRect(P, yy, W - P * 2, 2);
    m.font = `700 46px ${F}`; m.fillStyle = C.white;
    const hl = wrap(m, `\u201C${y.headline}\u201D`, W - P * 2, 3);
    hl.forEach((l, i) => m.fillText(l, P, yy + 76 + i * 58));
    yy += 76 + (hl.length - 1) * 58 + 48;
  }
  if (y.topUses[0]) yy = row(m, yy, "My top use", y.topUses[0].use, C.pink, C.ink);
  if (y.useful.helped || y.useful.asked) yy = row(m, yy, "My most useful chat", y.useful.helped || y.useful.asked, C.orange, C.ink);
  if (y.plan[0]) yy = row(m, yy, `My ${y.year + 1} plan`, y.plan[0].task, C.violet, C.ink);
  yy -= 20;

  // If the middle runs long, shrink it to fit instead of dropping a block.
  const top = P + panelH + 50, bottom = H - 200, room = bottom - top;
  const k = Math.min(1, room / Math.max(1, yy));
  const dw = W * k, dh = yy * k;
  ctx.drawImage(mid, 0, 0, W, yy, P * (1 - k), top + (room - dh) / 2, dw, dh);

  // Footer: the link, no barcode.
  ctx.fillStyle = "rgba(255,255,255,0.14)"; ctx.fillRect(P, H - 170, W - P * 2, 2);
  ctx.font = `700 30px ${F}`; ctx.fillStyle = C.lime; ctx.fillText("Make yours free", P, H - 106);
  ctx.font = `500 28px ${F}`; ctx.fillStyle = C.white; ctx.fillText(SITE_URL, P, H - 62);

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
