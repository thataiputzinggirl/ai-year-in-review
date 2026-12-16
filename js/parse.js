// Turns whatever someone pasted from ChatGPT or Claude into clean data.
// Chats wrap JSON in code fences, add a sentence before it, use curly quotes or leave a
// trailing comma, so each of those gets a forgiving second try before we give up.

const str = (v, max = 240) => {
  if (v === null || v === undefined) return "";
  const s = String(v).replace(/\s+/g, " ").trim();
  if (/^(n\/a|none|null|unknown|empty|-)$/i.test(s)) return "";
  return s.length > max ? s.slice(0, max - 1).trimEnd() + "…" : s;
};

const num = (v) => {
  if (typeof v === "number" && isFinite(v)) return Math.max(0, Math.round(v));
  const m = String(v ?? "").replace(/,/g, "").match(/\d+/);
  return m ? parseInt(m[0], 10) : 0;
};

const list = (v, n) => (Array.isArray(v) ? v : []).slice(0, n);

function tryParse(text) {
  try { return JSON.parse(text); } catch { return undefined; }
}

export function extractJSON(raw) {
  if (!raw || !raw.trim()) throw new Error("empty");
  let t = raw.trim().replace(/^﻿/, "");
  const fence = t.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) t = fence[1];
  const a = t.indexOf("{");
  const b = t.lastIndexOf("}");
  if (a === -1) throw new Error("nojson");
  if (b <= a) throw new Error("badjson");
  t = t.slice(a, b + 1);

  let data = tryParse(t);
  if (data === undefined) {
    const fixed = t
      .replace(/[“”„‟]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/,\s*([}\]])/g, "$1")
      .replace(/ /g, " ");
    data = tryParse(fixed);
  }
  if (!data || typeof data !== "object") throw new Error("badjson");
  return data;
}

// How far someone got on an unfinished thing: 0 asked once, 1 partway, 2 almost done.
// Anything unclear counts as partway, the middle, so a wrong guess is never extreme.
function stage(v) {
  const t = String(v ?? "").toLowerCase();
  if (/almost|nearly|close/.test(t)) return 2;
  if (/once|single|one time|just asked|started/.test(t)) return 0;
  return 1;
}

export function normalize(d) {
  const madeWith = /claude/i.test(str(d.made_with)) ? "Claude" : /chatgpt|gpt/i.test(str(d.made_with)) ? "ChatGPT" : str(d.made_with, 24) || "AI";

  // At most 5 areas, so each gets its own color and they all fit on one screen.
  // The four biggest keep their names; everything else, including any "other", becomes Other.
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  let split = list(d.year_split, 12)
    .map((x) => ({ area: cap(str(x?.area, 18)), percent: num(x?.percent) }))
    .filter((x) => x.area && x.percent > 0)
    .sort((a, b) => b.percent - a.percent);
  const named = split.filter((x) => !/^other$/i.test(x.area));
  if (split.length > 5 || (split.length === 5 && named.length < 5)) {
    const keep = named.slice(0, 4);
    const rest = split.filter((x) => !keep.includes(x)).reduce((t, x) => t + x.percent, 0);
    split = rest > 0 ? [...keep, { area: "Other", percent: rest }] : keep;
  } else {
    split = [...named, ...split.filter((x) => /^other$/i.test(x.area))];
  }
  const total = split.reduce((s, x) => s + x.percent, 0);
  if (total > 0 && total !== 100) {
    split = split.map((x) => ({ ...x, percent: Math.round((x.percent / total) * 100) }));
  }

  const muc = d.most_useful_chat || {};
  const hyc = d.how_you_changed || {};

  return {
    madeWith,
    name: str(d.name, 30),
    year: num(d.year) || 2026,
    chats: num(d.chats_counted),
    asked: num(d.things_asked),
    mostAsked: { thing: str(d.most_asked?.thing, 40), times: num(d.most_asked?.times) },
    split,
    topUses: list(d.top_uses, 5).map((x) => ({ use: str(typeof x === "string" ? x : x?.use, 48) })).filter((x) => x.use),
    useful: { asked: str(muc.asked, 110), helped: str(muc.helped_you, 100) },
    lessons: list(d.lessons, 3).map((x) => str(typeof x === "string" ? x : x?.lesson, 90)).filter(Boolean),
    unfinished: list(d.unfinished, 3).map((x) => ({ thing: str(typeof x === "string" ? x : x?.thing, 48), stage: stage(x?.stage) })).filter((x) => x.thing),
    changed: { then: str(hyc.then, 60), now: str(hyc.now, 60), tip: str(hyc.tip, 90) },
    plan: list(d.plan_2027, 3).map((x) => ({ task: str(typeof x === "string" ? x : x?.task, 48), how: str(x?.how, 60) })).filter((x) => x.task),
    headline: str(d.headline, 80)
  };
}

export function hasEnough(y) {
  const filled = [y.asked, y.split.length, y.topUses.length, y.useful.asked, y.lessons.length, y.unfinished.length, y.changed.now, y.plan.length].filter(Boolean).length;
  return filled >= 2;
}
