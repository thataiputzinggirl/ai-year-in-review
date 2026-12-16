// Builds each story slide from the cleaned data. Every bit of pasted text goes in through
// textContent, never innerHTML, so nothing someone pastes can run as code on the page.
// A slide with nothing to show is skipped instead of filled in with a guess.

export function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "text") el.textContent = v;
    else if (k === "style") el.setAttribute("style", v);
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) {
    if (kid === null || kid === undefined || kid === false) continue;
    el.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

const SVG = "http://www.w3.org/2000/svg";
function s(tag, attrs = {}, ...kids) {
  const el = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  kids.flat().forEach((k) => k && el.append(k));
  return el;
}

export const NEONS = ["lime", "blue", "pink", "orange", "violet"];
let step = 0;
const anim = (el) => { el.classList.add("in"); el.style.setProperty("--i", step++); return el; };

function slide(theme, ...kids) {
  return h("section", { class: `slide theme-${theme}` }, h("div", { class: "content" }, ...kids));
}
const chip = (t, cls = "") => anim(h("p", { class: `chip ${cls}`, text: t }));
const title = (t) => anim(h("h2", { class: "title", text: t }));

function cover(y) {
  return slide("cover",
    chip(y.name ? `Made for ${y.name}` : "Made for you", "dark"),
    h("div", { class: "grow" }),
    anim(h("p", { class: "cover-year", text: String(y.year) })),
    anim(h("h1", { class: "cover-title", text: "Year in Review" })),
    anim(h("p", { class: "cover-sub", text: `Everything ${y.madeWith} remembers about your year: what you asked, what you never finished and what's next.` })),
    anim(h("div", { class: "cover-row" },
      h("span", { class: "pill-dark", text: `with ${y.madeWith}` }),
      h("span", { class: "tap", "aria-hidden": "true", text: "→" })))
  );
}

function bigNumber(y) {
  if (!y.asked) return null;
  const digits = y.asked.toLocaleString("en-US").length;
  const m = y.mostAsked;
  return slide("number",
    chip("The big number"),
    h("div", { class: "grow" }),
    anim(h("p", { class: "huge", "data-count": String(y.asked), style: `--digits:${Math.max(3, digits)}`, text: "0" })),
    anim(h("p", { class: "big-label", text: "things you asked for help with, give or take" })),
    h("div", { class: "grow" }),
    // A smaller fact that feeds the big number: the one thing behind the most of those asks.
    m.thing ? anim(h("div", { class: "fact" },
      h("span", { text: "Your most-asked thing" }),
      h("b", { text: m.thing }),
      m.times ? h("p", { text: `about ${m.times.toLocaleString("en-US")} times` }) : null)) : null
  );
}

function split(y) {
  if (!y.split.length) return null;
  const R = 42, C = 2 * Math.PI * R;
  let off = 0;
  const arcs = y.split.map((p, i) => {
    const len = (p.percent / 100) * C;
    const arc = s("circle", { class: `arc st-${NEONS[i % NEONS.length]}`, cx: 60, cy: 60, r: R, style: `--len:${Math.max(0.5, len - 3).toFixed(2)};--off:${(-off).toFixed(2)};--c:${C.toFixed(2)};--d:${i}` });
    off += len;
    return arc;
  });
  const top = y.split[0];
  return slide("split",
    chip("Where your year went"),
    anim(h("div", { class: "donut" },
      s("svg", { viewBox: "0 0 120 120", "aria-hidden": "true" }, s("circle", { class: "track", cx: 60, cy: 60, r: R }), arcs),
      h("div", { class: "donut-mid" }, h("b", { text: `${top.percent}%` }), h("span", { text: top.area })))),
    h("div", { class: "legend" }, y.split.map((p, i) =>
      anim(h("span", { class: `legend-chip bd-${NEONS[i % NEONS.length]}` }, h("span", { class: "area" }, h("i", { class: `bg-${NEONS[i % NEONS.length]}` }), p.area), h("b", { text: `${p.percent}%` })))))
  );
}

function topUses(y) {
  if (!y.topUses.length) return null;
  return slide("uses",
    chip(y.topUses.length > 1 ? `Your top ${y.topUses.length} uses of ${y.madeWith}` : `Your top use of ${y.madeWith}`, "dark"),
    title(`What you used ${y.madeWith} for most`),
    h("ol", { class: "rank" }, y.topUses.map((u, i) =>
      anim(h("li", { class: i === 0 ? "first" : "" }, h("span", { class: "rank-n", text: String(i + 1).padStart(2, "0") }), h("b", { text: u.use })))))
  );
}

function useful(y) {
  const u = y.useful;
  if (!u.asked && !u.helped) return null;
  return slide("useful",
    chip("Your most useful chat"),
    anim(h("p", { class: "sub", text: "The chat that actually changed something for you" })),
    h("div", { class: "grow" }),
    u.asked ? anim(h("div", { class: "bubble me" }, h("span", { class: "who", text: "You" }), h("p", { text: u.asked }))) : null,
    u.helped ? anim(h("div", { class: "bubble ai" }, h("span", { class: "who", text: y.madeWith }), h("p", { text: u.helped }))) : null,
    h("div", { class: "grow" })
  );
}

function lessons(y) {
  if (!y.lessons.length) return null;
  return slide("lessons",
    chip("What you learned", "dark"),
    title("Lessons, unlocked"),
    h("div", { class: "stack" }, y.lessons.map((l) =>
      anim(h("div", { class: "lesson" }, h("span", { class: "check", "aria-hidden": "true", text: "✓" }), h("p", { text: l })))))
  );
}

// Each unfinished thing is drawn as a trip that left the station and never arrived.
// The train stops where they actually got to: asked once, partway or almost done.
const STAGES = [["Just asked once", 14], ["Got partway", 46], ["Almost done", 78]];
function unfinished(y) {
  if (!y.unfinished.length) return null;
  return slide("unfinished",
    chip("Unfinished business"),
    title("Started. Never finished."),
    h("div", { class: "stack" }, y.unfinished.map((u, i) => {
      const c = NEONS[(i + 1) % NEONS.length];
      const [label, pos] = STAGES[u.stage];
      return anim(h("div", { class: `trip c-${c}` },
        h("b", { text: u.thing }),
        h("div", { class: "route", style: `--p:${pos}%` }, h("i", { class: "start" }), h("i", { class: "line" }), h("i", { class: "train" }), h("i", { class: "end" })),
        h("div", { class: "route-labels" }, h("span", { class: "stage-label", text: label }), h("span", { text: "Still open" }))));
    })),
    h("div", { class: "grow" }),
    anim(h("p", { class: "aside", text: "No judgment. Okay, a little." }))
  );
}

function changed(y) {
  const c = y.changed;
  if (!c.then && !c.now && !c.tip) return null;
  return slide("changed",
    chip("How you changed", "dark"),
    title("You got better at asking"),
    c.then ? anim(h("div", { class: "era then" }, h("span", { text: "How you asked in January" }), h("p", { text: c.then }))) : null,
    c.then && c.now ? anim(h("span", { class: "arrow", "aria-hidden": "true", text: "↓" })) : null,
    c.now ? anim(h("div", { class: "era now" }, h("span", { text: "How you ask now" }), h("p", { text: c.now }))) : null,
    h("div", { class: "grow" }),
    c.tip ? anim(h("div", { class: "tip" }, h("span", { text: "Ask better in 2027" }), h("p", { text: c.tip }))) : null
  );
}

// The verdict: which of the nine types they are, the judgment, and the receipts for it.
function verdict(y) {
  const v = y.verdict;
  if (!v) return null;
  return slide("verdict",
    chip("The verdict", "dark"),
    h("div", { class: "grow" }),
    anim(h("p", { class: "verdict-lead", text: `${y.madeWith} reviewed your whole year. You are` })),
    anim(h("h2", { class: "title verdict-name", text: v.name })),
    anim(h("p", { class: "verdict-line", text: v.judgment })),
    h("div", { class: "grow" }),
    v.evidence.length ? h("div", { class: "exhibits" }, v.evidence.map((e, i) =>
      anim(h("div", { class: "exhibit" }, h("span", { text: `Exhibit ${"AB"[i]}` }), h("p", { text: e }))))) : null
  );
}

// The 2027 plan is a boarding pass from this year to next.
function plan(y) {
  if (!y.plan.length) return null;
  return slide("plan",
    chip("Your 2027 plan"),
    title(`Hand these off to ${y.madeWith} in ${y.year + 1}`),
    anim(h("div", { class: "ticket" },
      h("div", { class: "ticket-top" },
        h("b", { text: String(y.year) }),
        h("span", { class: "ticket-arrow", "aria-hidden": "true", text: "\u2192" }),
        h("b", { text: String(y.year + 1) })),
      h("div", { class: "ticket-cut", "aria-hidden": "true" }),
      h("ol", { class: "ticket-list" }, y.plan.map((p, i) => h("li", {}, h("span", { class: "n", text: String(i + 1) }),
        h("div", {}, h("b", { text: p.task }), p.how ? h("p", { text: p.how }) : null))))
    )),
    h("div", { class: "grow" }),
    anim(h("p", { class: "aside", text: `${y.madeWith}'s ideas for next year. You still have to ask.` }))
  );
}

function finale(y, actions) {
  return slide("finale",
    chip("That was your 2026"),
    y.headline ? title(y.headline) : title("What a year."),
    anim(h("div", { class: "card-preview" }, h("img", { alt: "Your share card", class: "card-img" }))),
    anim(h("div", { class: "actions", "data-nonav": "" },
      h("button", { class: "btn primary", type: "button", onclick: actions.save, text: "Save my card" }),
      h("button", { class: "btn ghost", type: "button", onclick: actions.restart, text: "Watch again" }),
      h("button", { class: "btn ghost", type: "button", onclick: actions.home, text: "New one" })
    ))
  );
}

export function buildSlides(y, actions) {
  // Arguments are built before slide() runs, so the stagger counter resets per builder here.
  const builders = [cover, bigNumber, split, topUses, useful, lessons, unfinished, changed, verdict, plan, finale];
  return builders.map((b) => { step = 0; return b(y, actions); }).filter(Boolean);
}
