"use strict";
// Pax Oxide PvE stats – dashboard + sub pages (hash routing). Reads data.json (names and values only, no IDs).
// No external libraries, no trackers: charts are plain SVG/HTML.

const CATS = {
  combat: { title: "Combat", icon: "⚔️", keys: [
    ["kill.npc", "Scientists killed", "🎯"], ["kill.animal", "Animals killed", "🐺"], ["kill.heli", "Patrol helis", "🚁"],
    ["kill.bradley", "Bradleys", "🛡️"], ["raidbase", "Raidable Bases cleared", "🏰"]] },
  loot: { title: "Loot", icon: "📦", keys: [
    ["loot.crates", "Crates looted", "📦"], ["loot.elite", "Elite crates", "💎"], ["loot.locked", "Locked crates hacked", "🔓"],
    ["loot.supply", "Airdrops", "🪂"], ["loot.barrels", "Barrels", "🛢️"]] },
  gathering: { title: "Gathering", icon: "🪓", keys: [
    ["gather.wood", "Wood", "🪵"], ["gather.stones", "Stone", "🪨"], ["gather.metal.ore", "Metal ore", "⛏️"],
    ["gather.sulfur.ore", "Sulfur ore", "🟡"], ["gather.hq.metal.ore", "HQ metal ore", "💠"], ["craft", "Items crafted", "🔨"]] },
  hunting: { title: "Hunting", icon: "🏹", keys: [
    ["kill.animal", "Animals killed", "🐺"], ["fish", "Fish caught", "🎣"], ["gather.leather", "Leather", "🟫"],
    ["gather.fat.animal", "Animal fat", "🥓"], ["gather.bone.fragments", "Bone fragments", "🦴"]] },
  farming: { title: "Farming", icon: "🌾", keys: [
    ["plants", "Plants harvested", "🌱"], ["collect.count", "Wild pickups", "🍄"], ["gather.cloth", "Cloth", "🧵"]] },
  travel: { title: "Travel", icon: "🧭", keys: [
    ["travel.total", "Total distance", "🧭", "km"], ["travel.walk", "On foot", "🚶", "km"], ["travel.swim", "Swimming", "🏊", "km"],
    ["travel.car", "Car", "🚗", "km"], ["travel.motorbike", "Motorbike", "🏍️", "km"], ["travel.bicycle", "Bicycle", "🚲", "km"],
    ["travel.horse", "Horse", "🐎", "km"], ["travel.boat", "Boat", "🚤", "km"], ["travel.minicopter", "Minicopter", "\uE001", "km"], ["travel.scrapheli", "Scrap heli", "\uE002", "km"], ["travel.attackheli", "Attack heli", "\uE003", "km"], ["travel.heli", "Other helicopters", "🚁", "km"],
    ["travel.sub", "Submarine", "🤿", "km"], ["travel.snowmobile", "Snowmobile", "🛷", "km"], ["travel.train", "Train", "🚆", "km"],
    ["travel.other", "Other vehicles", "🛞", "km"]] },
  deaths: { title: "Deaths", icon: "💀", keys: [
    ["deaths", "Deaths", "💀"], ["survive.best", "Longest life", "⏳", "min"]] },
  monuments: { title: "Monuments", icon: "🗺️", keys: [
    ["monument.claims", "Monuments claimed", "🚩"], ["monument.claimtime", "Monument claim time", "⏳", "min"],
    ["playtime", "Playtime", "⏱️", "min"]] },
};
const ALLKEYS = Object.values(CATS).flatMap(c => c.keys).filter((k, i, a) => a.findIndex(x => x[0] === k[0]) === i);
const RES = [["gather.wood", "Wood"], ["gather.stones", "Stone"], ["gather.metal.ore", "Metal ore"],
  ["gather.sulfur.ore", "Sulfur ore"], ["gather.hq.metal.ore", "HQ metal ore"]];
const SERIES = ["var(--s1)", "var(--s2)", "var(--s3)", "var(--s4)", "var(--s5)"];
const DEATHS = { npc: "Scientists", animal: "Animals", fall: "Falling", temperature: "Cold / heat", starvation: "Hunger / thirst",
  drowned: "Drowning", radiation: "Radiation", suicide: "Respawn (/kill)", other: "Other" };

const ANIMALS = { bear: ["Bear", "🐻"], polarbear: ["Polar bear", "🐻‍❄️"], stag: ["Deer", "🦌"], deer: ["Deer", "🦌"],
  wolf: ["Wolf", "🐺"], wolf2: ["Wolf", "🐺"], boar: ["Boar", "🐗"], chicken: ["Chicken", "🐔"], horse: ["Horse", "🐎"],
  testridablehorse: ["Horse", "🐎"], ridablehorse: ["Horse", "🐎"], shark: ["Shark", "🦈"], simpleshark: ["Shark", "🦈"],
  crocodile: ["Crocodile", "🐊"], panther: ["Panther", "🐆"], tiger: ["Tiger", "🐅"], snake: ["Snake", "🐍"] };
const animalLabel = k => (ANIMALS[k] || [k.replace(/[._-]+/g, " ").replace(/\b\w/g, c => c.toUpperCase()), "🐾"]);
const ITEMS = { wheat: ["Wheat", "🌾"], cloth: ["Hemp (cloth)", "🌿"], mushroom: ["Mushrooms", "🍄"], corn: ["Corn", "🌽"], potato: ["Potatoes", "🥔"],
  pumpkin: ["Pumpkins", "🎃"], "black.berry": ["Black berries", "\uE004"], "blue.berry": ["Blue berries", "\uE005"], "green.berry": ["Green berries", "\uE006"],
  "red.berry": ["Red berries", "\uE007"], "white.berry": ["White berries", "\uE008"], "yellow.berry": ["Yellow berries", "\uE009"], wood: ["Wood", "🪵"],
  stones: ["Stone", "🪨"], "metal.ore": ["Metal ore", "⛏️"], "sulfur.ore": ["Sulfur ore", "🟡"], "hq.metal.ore": ["HQ metal ore", "💠"],
  rose: ["Rose", "\uE012"], orchid: ["Orchid", "\uE013"], sunflower: ["Sunflower", "\uE014"], diesel_barrel: ["Diesel fuel", "\uE015"],
  "fish.anchovy": ["Anchovy", "\uE00A"], "fish.catfish": ["Catfish", "\uE00B"], "fish.herring": ["Herring", "\uE00C"], "fish.minnows": ["Minnows", "\uE00D"],
  "fish.orangeroughy": ["Orange roughy", "\uE00E"], "fish.salmon": ["Salmon", "\uE00F"], "fish.sardine": ["Sardine", "\uE010"],
  "fish.smallshark": ["Small shark", "🦈"], "fish.troutsmall": ["Small trout", "🐟"], "fish.yellowperch": ["Yellow perch", "\uE011"] };
const pretty = k => k.replace(/^(seed|fish)\./, "").replace(/[._-]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());
// wood, stone and ore from the ground are already part of gather.*, so they are not listed under Farming
const GATHER_ONLY = new Set(RES.map(([k]) => k.replace("gather.", "collect.")));
const itemLabel = k => ITEMS[k] || [pretty(k), "🔹"];
// all types under a key prefix (merged by label) -> [{label, icon, keys:[...]}]
// seeds are skipped: every picked plant also drops its seed, which would list each plant twice
function typesOf(prefix, labelFn) {
  const keys = new Set();
  for (const p of D().players) for (const k in (p.S || {})) if (k.startsWith(prefix) && k !== prefix + "count" && !k.startsWith(prefix + "seed.") && !GATHER_ONLY.has(k)) keys.add(k);
  const by = {};
  for (const k of keys) { const [l, i] = labelFn(k.slice(prefix.length)); (by[l] = by[l] || { label: l, icon: i, keys: [] }).keys.push(k); }
  return Object.values(by);
}
const animalTypes = () => typesOf("kill.animal.", animalLabel);
const AV = (p, t) => t.keys.reduce((a, k) => a + S(p, k), 0);

let data = null, scope = "wipe";

/* ---------- language (20.12.) ----------
   English is the source. lang/<code>.json = { "English text": "translation", "{0} players": "{0} Spieler", ... }.
   Only the chosen file is loaded (and cached by the browser). Translation is applied to the rendered page:
   every text node is looked up as a whole, per " · " segment, without a leading icon, or via {0}/{1} patterns. */
const LANGS = [["en", "English"], ["de", "Deutsch"], ["fr", "Français"], ["es", "Español"], ["it", "Italiano"], ["pt", "Português"],
  ["pt-BR", "Português (Brasil)"], ["nl", "Nederlands"], ["pl", "Polski"], ["cs", "Čeština"], ["hu", "Magyar"], ["ro", "Română"],
  ["da", "Dansk"], ["sv", "Svenska"], ["no", "Norsk"], ["fi", "Suomi"], ["el", "Ελληνικά"], ["tr", "Türkçe"], ["ru", "Русский"],
  ["uk", "Українська"], ["sr", "Српски"], ["ca", "Català"], ["af", "Afrikaans"], ["ar", "العربية"], ["he", "עברית"],
  ["ja", "日本語"], ["ko", "한국어"], ["zh-CN", "简体中文"], ["zh-TW", "繁體中文"], ["vi", "Tiếng Việt"]];
let LANG = "en", DICT = {}, PATS = [];
const ORIG = new WeakMap();
const LOC = () => LANG === "en" ? "en-GB" : LANG === "no" ? "nb" : LANG;
function trOne(t) {
  if (DICT[t] != null) return DICT[t];
  const h = t.match(/^(.+?)( #\d+)$/); if (h && DICT[h[1]] != null) return DICT[h[1]] + h[2];
  const m = t.match(/^(\S+)\s+(.+)$/);
  if (m && !/[A-Za-z0-9]/.test(m[1]) && DICT[m[2]] != null) return m[1] + " " + DICT[m[2]];
  for (const [re, out] of PATS) { const r = t.match(re); if (r) return out.replace(/\{(\d)\}/g, (_, i) => r[+i + 1]); }
  return t;
}
function tr(s) {
  if (LANG === "en" || !s) return s;
  const t = s.trim(); if (!t || !/[A-Za-z]/.test(t)) return s;
  const out = DICT[t] != null ? DICT[t] : t.includes(" · ") ? t.split(" · ").map(trOne).join(" · ") : trOne(t);
  return out === t ? s : s.replace(t, out);
}
function translate(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) {
    if (n.parentElement && n.parentElement.closest("[translate=no],script,style")) continue;
    if (!ORIG.has(n)) ORIG.set(n, n.nodeValue);
    const v = tr(ORIG.get(n)); if (n.nodeValue !== v) n.nodeValue = v;
  }
  root.querySelectorAll && root.querySelectorAll("[placeholder],[title],[aria-label]").forEach(e => {
    for (const a of ["placeholder", "title", "aria-label"]) if (e.hasAttribute(a)) {
      const k = "data-o-" + a; if (!e.hasAttribute(k)) e.setAttribute(k, e.getAttribute(a));
      e.setAttribute(a, tr(e.getAttribute(k)));
    }
  });
}
async function setLang(code) {
  if (!LANGS.some(l => l[0] === code)) code = "en";
  DICT = {}; PATS = [];
  if (code !== "en") {
    try { DICT = await (await fetch(`lang/${code}.json?v=4`)).json(); } catch (e) { code = "en"; DICT = {}; }
  }
  for (const k in DICT) if (k.includes("{0}")) {
    const esc = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\\\{\d\\\}/g, "(.+?)");
    PATS.push([new RegExp("^" + esc + "$"), DICT[k]]);
  }
  LANG = code; localStorage.setItem("pax.lang", code);
  document.documentElement.lang = code; document.documentElement.dir = ["ar", "he"].includes(code) ? "rtl" : "ltr";
  const sel = $("#lang"); if (sel) sel.value = code;
  route(); translate(document.querySelector("header")); translate(document.querySelector("footer"));
}
const monSort = { k: "VisitMinutes" }, plSort = { k: "playtime" };

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const svgEl = (tag, attrs) => { const e = document.createElementNS("http://www.w3.org/2000/svg", tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
const num = v => Math.round(v || 0).toLocaleString(LOC());
const mins = v => { v = Math.round(v || 0); return v >= 60 ? `${Math.floor(v / 60)} h ${String(v % 60).padStart(2, "0")} min` : `${v} min`; };
const km = v => ((v || 0) / 1000).toLocaleString(LOC(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " km";
const fmt = (v, unit) => unit === "min" ? mins(v) : unit === "km" ? km(v) : num(v);
const S = (p, k) => (p.S && p.S[k]) || 0;
const D = () => data[scope];
const SCOPE_TITLE = { wipe: "This wipe", lastwipe: "Last wipe", alltime: "All time" };
const topN = (key, n) => D().players.filter(p => S(p, key) > 0).sort((a, b) => S(b, key) - S(a, key)).slice(0, n);
const sum = key => D().players.reduce((a, p) => a + S(p, key), 0);
const resTotal = p => RES.reduce((a, [k]) => a + S(p, k), 0);
const plink = name => { const a = el("a", null, name); a.setAttribute("translate", "no"); a.href = "#/player/" + encodeURIComponent(name); return a; };

const tip = $("#tip");
function hover(node, html) {
  node.addEventListener("mousemove", e => {
    tip.textContent = ""; html(tip); translate(tip); iconize(tip); tip.hidden = false;
    const x = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8), y = Math.min(e.clientY + 14, innerHeight - tip.offsetHeight - 8);
    tip.style.left = x + "px"; tip.style.top = y + "px";
  });
  node.addEventListener("mouseleave", () => { tip.hidden = true; });
}
const tipLines = (title, line) => t => { const b = el("b", null, title); t.append(b, el("div", null, line)); };

/* ---------- components ---------- */
function tile(icon, value, label) {
  const t = el("div", "card tile");
  t.append(el("span", "i", icon), el("div", "v", value), el("div", "l", label));
  return t;
}

function podium(key, unit) {
  const rows = topN(key, 3);
  if (!rows.length) return el("div", "empty", "No one yet");
  const ol = el("ol", "podium");
  rows.forEach((p, i) => {
    const li = el("li"), n = el("span", "n");
    n.append(plink(p.name));
    li.append(el("span", "r", String(i + 1)), n, el("span", "v", fmt(S(p, key), unit)));
    ol.append(li);
  });
  return ol;
}

// horizontal bars: rows = [{label, value, text, href?, tip?}]
function bars(rows, color) {
  const box = el("div", "bars");
  if (!rows.length) { box.append(el("div", "empty", "No data yet")); return box; }
  const max = Math.max(...rows.map(r => r.value)) || 1;
  for (const r of rows) {
    const row = el("div", "brow"), lab = el("span", "bl"), track = el("div", "bt"), fill = el("div", "bf");
    if (r.href) { const a = el("a", null, r.label); a.href = r.href; a.setAttribute("translate", "no"); lab.append(a); } else lab.textContent = r.label;
    lab.title = r.label;
    fill.style.width = Math.max(1, r.value / max * 100) + "%";
    if (color) fill.style.background = color;
    track.append(fill);
    row.append(lab, track, el("span", "bv", r.text));
    hover(row, tipLines(r.label, r.tip || r.text));
    box.append(row);
  }
  return box;
}

// donut: parts = [{label, value}] in fixed series order
function donut(parts, centerLabel) {
  const wrap = el("div", "donut"), total = parts.reduce((a, p) => a + p.value, 0);
  if (!total) { wrap.append(el("div", "empty", "No data yet")); return wrap; }
  const R = 70, r = 44, C = 80, svg = svgEl("svg", { width: 160, height: 160, viewBox: "0 0 160 160", role: "img" });
  let a0 = -Math.PI / 2;
  parts.forEach((p, i) => {
    if (!p.value) return;
    const a1 = a0 + p.value / total * Math.PI * 2 - (p.value === total ? 0.0001 : 0), big = a1 - a0 > Math.PI ? 1 : 0;
    const P = (rad, ang) => `${C + rad * Math.cos(ang)} ${C + rad * Math.sin(ang)}`;
    const path = svgEl("path", { d: `M ${P(R, a0)} A ${R} ${R} 0 ${big} 1 ${P(R, a1)} L ${P(r, a1)} A ${r} ${r} 0 ${big} 0 ${P(r, a0)} Z`, fill: SERIES[i % SERIES.length] });
    hover(path, tipLines(p.label, `${num(p.value)} · ${(p.value / total * 100).toFixed(1)} %`));
    svg.append(path); a0 = a1;
  });
  const tv = svgEl("text", { x: C, y: C + 2, "text-anchor": "middle", class: "center-v" }); tv.textContent = compact(total);
  const tl = svgEl("text", { x: C, y: C + 18, "text-anchor": "middle", class: "center-l" }); tl.textContent = centerLabel;
  svg.append(tv, tl);
  const lg = el("ul", "legend");
  parts.forEach((p, i) => {
    const li = el("li"), sw = el("span", "sw"); sw.style.background = SERIES[i % SERIES.length];
    li.append(sw, el("span", null, p.label), el("span", "lv", num(p.value)), el("span", "lp", Math.round(p.value / total * 100) + "%"));
    lg.append(li);
  });
  wrap.append(svg, lg);
  return wrap;
}
const compact = v => v >= 1e6 ? (v / 1e6).toFixed(1) + "M" : v >= 1e4 ? Math.round(v / 1e3) + "k" : num(v);

function card(title, ...kids) { const c = el("div", "card"); if (title) c.append(el("h3", null, title)); c.append(...kids); return c; }
function section(title, linkText, href) {
  const h = el("h2", null, title);
  if (linkText) { const a = el("a", null, linkText); a.href = href; h.append(a); }
  return h;
}

function metaLine() {
  const d = D(), upd = data.updated ? new Date(data.updated).toLocaleString(LOC(), { dateStyle: "medium", timeStyle: "short" }) : "–";
  const m = el("div", "meta");
  m.textContent = (scope !== "alltime" && d.wipeStart ? `Wipe started ${new Date(d.wipeStart).toLocaleDateString(LOC(), { dateStyle: "medium" })} · ` : "All wipes · ")
    + `${d.players.length} players` + (scope === "lastwipe" ? "" : ` · updated ${upd}`);
  return m;
}

function mapCard() {
  const m = data.map;
  if (!m || !m.seed) return null;
  const c = el("a", "card mapbar");
  c.href = m.url; c.target = "_blank"; c.rel = "noopener";
  const txt = el("div");
  txt.append(el("div", "mt", "🗺️ Current map"), el("div", "muted", `Procedural map · size ${num(m.size)} · seed ${m.seed}`));
  c.append(txt, el("span", "btn", "Open on RustMaps ↗"));
  return c;
}

// Next wipe: 1st and 3rd Thursday, 19:00 London time (same moment as the monthly force wipe), shown in the visitor's own time zone
function nextWipe(now = new Date()) {
  const hour = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", hourCycle: "h23" });
  for (let i = 0; i < 3; i++) {
    const y = now.getUTCFullYear(), mo = now.getUTCMonth() + i;
    const first = 1 + (4 - new Date(Date.UTC(y, mo, 1)).getUTCDay() + 7) % 7;
    for (const day of [first, first + 14]) {
      const t = Date.UTC(y, mo, day, 19), at = new Date(t - (Number(hour.format(new Date(t))) - 19) * 3600000);
      if (at > now) return at;
    }
  }
}
const wipeLocal = () => nextWipe().toLocaleString(LOC(), { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZoneName: "short" });

function heroCard() {
  const c = el("div", "card hero");
  const img = el("img"); img.src = "assets/pax-oxide-banner.png"; img.alt = "Pax Oxide – PvE, no PvP, no raiding"; img.width = 512; img.height = 256;
  const x = el("div", "hx");
  const a = el("a", "btn", "Join our Discord ↗"); a.href = "https://discord.gg/XjWprkCNVp"; a.target = "_blank"; a.rel = "noopener";
  x.append(el("h2", null, "PAX OXIDE | PvE | EU"), el("p", null, "Relaxed PvE · No PvP · No raiding"),
    el("p", "muted", `Wipe: 1st & 3rd Thursday · Next wipe: ${wipeLocal()} · blueprints are kept`), a);
  c.append(img, x);
  return c;
}

/* ---------- pages ---------- */
function pageDashboard(main) {
  main.append(heroCard());
  main.append(el("h1", null, SCOPE_TITLE[scope]), metaLine());
  const tiles = el("div", "grid g-tiles");
  tiles.append(tile("👥", num(D().players.length), "Players"), tile("⏱️", num(sum("playtime") / 60), "Hours played"),
    tile("🎯", num(sum("kill.npc")), "Scientists killed"), tile("📦", num(sum("loot.crates")), "Crates looted"),
    tile("🪓", compact(D().players.reduce((a, p) => a + resTotal(p), 0)), "Resources gathered"),
    tile("🚩", num(sum("monument.claims")), "Monument claims"));
  main.append(tiles);
  const mc = mapCard(); if (mc) main.append(mc);

  main.append(section("🏆 Top 3 per category"));
  const cg = el("div", "grid g-3");
  for (const [id, cat] of Object.entries(CATS)) {
    const c = el("div", "card cat"), h = el("div", "cat-h"), a = el("a", null, "Details →");
    a.href = "#/" + id; h.append(el("h3", null, `${cat.icon} ${cat.title}`), a); c.append(h);
    const used = cat.keys.filter(([k]) => sum(k) > 0).slice(0, 4);
    if (!used.length) c.append(el("div", "empty", "No one yet"));
    for (const [key, label, icon, unit] of used) {
      const st = el("div", "stat"); st.append(el("div", "t", `${icon} ${label}`), podium(key, unit)); c.append(st);
    }
    cg.append(c);
  }
  main.append(cg);

  main.append(section("📊 Overview"));
  const g = el("div", "grid g-2w");
  g.append(card("Resources by type", donut(RES.map(([k, l]) => ({ label: l, value: sum(k) })), "total")));
  const mons = D().monuments.filter(m => m.VisitMinutes > 0).sort((a, b) => b.VisitMinutes - a.VisitMinutes).slice(0, 6);
  g.append(card("Most visited monuments", bars(mons.map(m => ({ label: m.name, value: m.VisitMinutes, text: mins(m.VisitMinutes),
    tip: `${mins(m.VisitMinutes)} · ${m.Visitors} players · ${m.Claims} claims · ${m.Crates} crates` })))));
  g.append(card("Playtime per player", bars(topN("playtime", 8).map(p => ({ label: p.name, href: "#/player/" + encodeURIComponent(p.name),
    value: S(p, "playtime"), text: mins(S(p, "playtime")) })))));
  g.append(card("How players died", deathBars()));
  main.append(g);
}

function deathBars(p) {
  const src = p ? [p] : D().players;
  const rows = Object.keys(DEATHS).map(k => ({ label: DEATHS[k], value: src.reduce((a, x) => a + S(x, "death." + k), 0) }))
    .filter(r => r.value > 0).sort((a, b) => b.value - a.value).map(r => ({ ...r, text: num(r.value) }));
  return rows.length ? bars(rows, "var(--s1)") : el("div", "empty", p ? "Never died. Impressive." : "Nobody died yet.");
}

function pageCategory(main, id) {
  const cat = CATS[id];
  main.append(el("h1", null, `${cat.icon} ${cat.title}`), metaLine());
  if (id === "gathering") {
    const g = el("div", "grid g-2");
    g.append(card("Resources by type", donut(RES.map(([k, l]) => ({ label: l, value: sum(k) })), "total")));
    g.append(card("Resources per player", bars(D().players.filter(p => resTotal(p) > 0).sort((a, b) => resTotal(b) - resTotal(a)).slice(0, 10)
      .map(p => ({ label: p.name, href: "#/player/" + encodeURIComponent(p.name), value: resTotal(p), text: num(resTotal(p)) })))));
    main.append(g);
  }
  if (id === "hunting") {
    main.append(typeSection("🐾 Animals", typesOf("kill.animal.", animalLabel), "killed", "No animals hunted yet.", "kill.animal", "Top hunters"));
    main.append(typeSection("🎣 Fishing", typesOf("fish.", itemLabel), "caught", "No fish caught yet.", "fish", "Top anglers"));
  }
  if (id === "farming") {
    main.append(typeSection("🌱 Harvest from plants", typesOf("farm.", itemLabel), "harvested", "Nothing harvested yet.", null, null));
    main.append(typeSection("🍄 Picked up in the wild", typesOf("collect.", itemLabel), "picked up", "Nothing picked up yet.", "collect.count", "Most pickups"));
  }
  if (id === "deaths") {
    const all = D().players, tot = {};
    for (const k of Object.keys(DEATHS)) tot[k] = all.reduce((a, x) => a + S(x, "death." + k), 0);
    const topC = Object.keys(tot).filter(k => tot[k] > 0).sort((a, b) => tot[b] - tot[a])[0];
    const best = topN("survive.best", 1)[0];
    const tiles = el("div", "grid g-tiles");
    tiles.append(tile("💀", num(sum("deaths")), "Deaths"), tile("⏳", best ? mins(S(best, "survive.best")) : "–", "Longest life"),
      tile("⚠️", topC ? DEATHS[topC] : "–", "Top cause of death"));
    main.append(tiles);
    const g2 = el("div", "grid g-2");
    g2.append(card("How players died", deathBars()));
    main.append(g2);
  }
  if (id === "travel") {
    const parts = cat.keys.slice(1).map(([k, l, i]) => ({ label: `${i} ${l}`, value: sum(k) })).filter(x => x.value > 0)
      .sort((a, b) => b.value - a.value);
    const top = parts.slice(0, parts.length === 5 ? 5 : 4), rest = parts.slice(top.length).reduce((a, x) => a + x.value, 0);
    if (rest) top.push({ label: "🔹 Other", value: rest });
    const g2 = el("div", "grid g-2");
    g2.append(card("By type", donut(top.map(x => ({ ...x, value: Math.round(x.value / 1000) })), "km")));
    g2.append(card("Total distance", bars(topN("travel.total", 10).map(p => ({ label: p.name, href: "#/player/" + encodeURIComponent(p.name),
      value: S(p, "travel.total"), text: km(S(p, "travel.total")) })))));
    main.append(g2);
  }
  const g = el("div", "grid g-2");
  for (const [key, label, icon, unit] of cat.keys) {
    if (id === "travel" && key !== "travel.total" && !sum(key)) continue;
    const rows = topN(key, 10).map(p => ({ label: p.name, href: "#/player/" + encodeURIComponent(p.name), value: S(p, key), text: fmt(S(p, key), unit) }));
    const total = sum(key);
    const c = card(`${icon} ${label}`, bars(rows));
    if (key !== "survive.best") {
      c.append(el("div", "muted", `Server total: ${fmt(total, unit)}`));
      c.lastChild.style.cssText = "font-size:13px;margin-top:10px";
    }
    g.append(c);
  }
  main.append(section("Top 10 per stat"), g);
}

// section with donut by type (max 5 slices, rest = Other), optional top-player list and one top-10 card per type
function typeSection(title, rawTypes, word, emptyText, totalKey, topTitle) {
  const frag = document.createDocumentFragment();
  frag.append(section(title));
  const TV = (p, t) => t.keys.reduce((a, k) => a + S(p, k), 0);
  const types = rawTypes.map(t => ({ ...t, total: D().players.reduce((a, p) => a + TV(p, t), 0) })).filter(t => t.total > 0)
    .sort((a, b) => b.total - a.total);
  if (!types.length) { frag.append(card(null, el("div", "empty", emptyText))); return frag; }
  const g = el("div", "grid g-2");
  const parts = types.slice(0, types.length === 5 ? 5 : 4).map(t => ({ label: `${t.icon} ${t.label}`, value: t.total }));
  const rest = types.length > 5 ? types.slice(4).reduce((a, t) => a + t.total, 0) : 0;
  if (rest) parts.push({ label: "🔹 Other", value: rest });
  g.append(card("By type", donut(parts, word)));
  const tv = p => totalKey ? S(p, totalKey) : types.reduce((a, t) => a + TV(p, t), 0);
  const top = D().players.map(p => ({ p, v: tv(p) })).filter(x => x.v > 0).sort((a, b) => b.v - a.v).slice(0, 10);
  g.append(card(topTitle || "Top players", bars(top.map(({ p, v }) => ({ label: p.name, href: "#/player/" + encodeURIComponent(p.name), value: v, text: num(v),
    tip: types.map(t => [t, TV(p, t)]).filter(x => x[1] > 0).map(([t, n]) => `${t.icon} ${num(n)}`).join("  ") || num(v) })))));
  for (const t of types) {
    const rows = D().players.filter(p => TV(p, t) > 0).sort((a, b) => TV(b, t) - TV(a, t)).slice(0, 10)
      .map(p => ({ label: p.name, href: "#/player/" + encodeURIComponent(p.name), value: TV(p, t), text: num(TV(p, t)) }));
    const c = card(`${t.icon} ${t.label}`, bars(rows, "var(--s3)"));
    c.append(el("div", "muted small", `Server total: ${num(t.total)}`));
    g.append(c);
  }
  frag.append(g);
  return frag;
}

function pageMonuments(main) {
  main.append(el("h1", null, "🗺️ Monuments"), metaLine());
  const visited = D().monuments.filter(m => m.VisitMinutes > 0 || m.Claims > 0);
  const g = el("div", "grid g-2");
  const by = (k, f) => visited.filter(m => m[k] > 0).sort((a, b) => b[k] - a[k]).slice(0, 10).map(m => ({ label: m.name, value: m[k], text: f(m[k]) }));
  g.append(card("Time spent by players", bars(by("VisitMinutes", mins))), card("Claims", bars(by("Claims", num), "var(--s3)")),
    card("Crates looted", bars(by("Crates", num), "var(--s1)")), card("Scientists killed", bars(by("NpcKills", num), "var(--s5)")));
  main.append(g, section("All monuments"));
  const cols = [["name", "Monument"], ["VisitMinutes", "Time spent", mins], ["Visitors", "Players", num], ["Claims", "Claims", num],
    ["ClaimMinutes", "Claimed for", mins], ["Crates", "Crates", num], ["NpcKills", "Scientists", num]];
  const t = el("table"), head = el("tr");
  for (const [k, l] of cols) {
    const th = el("th", k === monSort.k ? "sorted" : null, l);
    if (k !== "name") th.addEventListener("click", () => { monSort.k = k; route(); });
    head.append(th);
  }
  t.append(head);
  const rows = visited.slice().sort((a, b) => (b[monSort.k] || 0) - (a[monSort.k] || 0));
  if (!rows.length) { const tr = el("tr"), td = el("td", "empty", "No monument visits yet."); td.colSpan = cols.length; tr.append(td); t.append(tr); }
  for (const m of rows) { const tr = el("tr"); for (const [k, , f] of cols) tr.append(el("td", null, f ? f(m[k]) : m[k])); t.append(tr); }
  const wrap = card(null, el("div", "tbl")); wrap.firstChild.append(t); main.append(wrap);
}

function pagePlayers(main) {
  main.append(el("h1", null, "👥 Players"), metaLine());
  const input = el("input", "search"); input.type = "search"; input.placeholder = "Find a player…"; input.autocomplete = "off";
  main.append(input);
  const cols = [["name", "Player"], ["playtime", "Playtime", mins], ["kill.npc", "Scientists", num], ["kill.animal", "Animals", num],
    ["loot.crates", "Crates", num], ["res", "Resources", num], ["monument.claims", "Claims", num], ["deaths", "Deaths", num]];
  const val = (p, k) => k === "res" ? resTotal(p) : S(p, k);
  const box = card(null, el("div", "tbl")); main.append(box);
  const draw = () => {
    const q = input.value.trim().toLowerCase(), t = el("table"), head = el("tr");
    for (const [k, l] of cols) {
      const th = el("th", k === plSort.k ? "sorted" : null, l);
      if (k !== "name") th.addEventListener("click", () => { plSort.k = k; draw(); });
      head.append(th);
    }
    t.append(head);
    const rows = D().players.filter(p => !q || p.name.toLowerCase().includes(q)).sort((a, b) => val(b, plSort.k) - val(a, plSort.k));
    if (!rows.length) { const tr = el("tr"), td = el("td", "empty", "No player found."); td.colSpan = cols.length; tr.append(td); t.append(tr); }
    for (const p of rows) {
      const tr = el("tr", "click");
      for (const [k, , f] of cols) tr.append(el("td", null, f ? f(val(p, k)) : p.name));
      tr.addEventListener("click", () => { location.hash = "#/player/" + encodeURIComponent(p.name); });
      t.append(tr);
    }
    box.firstChild.textContent = ""; box.firstChild.append(t);
  };
  input.addEventListener("input", draw); draw();
}

function pagePlayer(main, name) {
  const p = D().players.find(x => x.name === name);
  const back = el("a", "back", "← All players"); back.href = "#/players"; main.append(back);
  if (!p) { main.append(el("h1", null, name), el("p", "muted", scope === "alltime" ? "Player not found." : "No stats for this player in this wipe.")); return; }
  const head = el("div", "prof-head"), info = el("div");
  info.append(el("h1", null, p.name), metaLine());
  head.append(el("div", "avatar", (p.name.replace(/^\[[^\]]*\]/, "")[0] || "?").toUpperCase()), info);
  main.append(head);
  const tiles = el("div", "grid g-tiles");
  tiles.append(tile("⏱️", (S(p, "playtime") / 60).toFixed(1) + " h", "Playtime"), tile("🎯", num(S(p, "kill.npc")), "Scientists killed"),
    tile("📦", num(S(p, "loot.crates")), "Crates looted"), tile("🪓", compact(resTotal(p)), "Resources gathered"),
    tile("🚩", num(S(p, "monument.claims")), "Monuments claimed"), tile("💀", num(S(p, "deaths")), "Deaths"));
  main.append(tiles);
  const g = el("div", "grid g-2");
  g.append(card("Resources by type", donut(RES.map(([k, l]) => ({ label: l, value: S(p, k) })), "total")));
  const share = ALLKEYS.filter(([k]) => k !== "survive.best" && sum(k) > 0 && S(p, k) > 0).map(([k, l, , u]) => ({ label: l, value: S(p, k) / sum(k) * 100,
    text: Math.round(S(p, k) / sum(k) * 100) + " %", tip: `${fmt(S(p, k), u)} of ${fmt(sum(k), u)} on the server` }));
  g.append(card("Share of the server total", bars(share.sort((a, b) => b.value - a.value).slice(0, 10), "var(--s3)")));
  g.append(card("How they died", deathBars(p)));
  const hunted = animalTypes().map(t => ({ label: `${t.icon} ${t.label}`, value: AV(p, t) })).filter(x => x.value > 0).sort((a, b) => b.value - a.value);
  const crops = typesOf("farm.", itemLabel).map(t => ({ label: `${t.icon} ${t.label}`, value: t.keys.reduce((a, k) => a + S(p, k), 0) }))
    .filter(x => x.value > 0).sort((a, b) => b.value - a.value);
  if (crops.length) g.append(card("Harvest", bars(crops.map(x => ({ ...x, text: num(x.value) })), "var(--s4)")));
  g.append(card("Animals hunted", hunted.length ? bars(hunted.map(x => ({ ...x, text: num(x.value) })), "var(--s3)") : el("div", "empty", "No animals hunted yet.")));
  main.append(g);
  for (const cat of Object.values(CATS)) {
    main.append(section(`${cat.icon} ${cat.title}`));
    const dl = el("dl", "kv");
    for (const [key, label, , unit] of cat.keys) {
      const v = S(p, key), rank = v > 0 ? 1 + D().players.filter(x => S(x, key) > v).length : null;
      const row = el("div"), dd = el("dd", null, fmt(v, unit));
      if (rank) dd.append(el("span", "rankchip" + (rank <= 3 ? " top" : ""), "#" + rank));
      row.append(el("dt", null, label), dd); dl.append(row);
    }
    main.append(card(null, dl));
  }
}

/* ---------- router ---------- */
function route() {
  const main = $("#main"); main.textContent = ""; tip.hidden = true;
  const parts = location.hash.replace(/^#\/?/, "").split("/");
  const page = parts[0] || "";
  document.querySelectorAll("#pages a").forEach(a => a.classList.toggle("on", a.dataset.page === (page === "player" ? "players" : page)));
  if (!data) { main.append(el("p", "muted", "Loading…")); return; }
  if (!D()) { main.append(el("p", "muted", "No stats yet.")); translate(main); return; }
  if (scope === "lastwipe" && !D().players.length) {
    main.append(el("h1", null, "Last wipe"), el("p", "muted", "Stats for the last wipe will appear here after the next wipe."));
    translate(main); return;
  }
  if (CATS[page] && page !== "monuments") pageCategory(main, page);
  else if (page === "monuments") pageMonuments(main);
  else if (page === "players") pagePlayers(main);
  else if (page === "player") pagePlayer(main, decodeURIComponent(parts.slice(1).join("/")));
  else pageDashboard(main);
  translate(main); iconize(main);
}

document.querySelectorAll(".scope button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".scope button").forEach(x => x.classList.toggle("on", x === b));
  scope = b.dataset.scope; route();
}));
addEventListener("hashchange", () => { route(); scrollTo(0, 0); });
{
  const sel = $("#lang");
  for (const [c, n] of LANGS) { const o = el("option", null, n); o.value = c; sel.append(o); }
  sel.addEventListener("change", () => setLang(sel.value));
  const saved = new URLSearchParams(location.search).get("lang") || localStorage.getItem("pax.lang");
  const guess = saved || (LANGS.find(l => l[0].toLowerCase() === navigator.language.toLowerCase()) ||
    LANGS.find(l => l[0] === navigator.language.slice(0, 2)) || ["en"])[0];
  if (guess !== "en") setLang(guess); else sel.value = "en";
}
route();
fetch("data.json?" + Date.now()).then(r => r.json()).then(d => { data = d; data.lastwipe = data.lastwipe || { players: [], monuments: [] }; route(); })
  .catch(() => { $("#main").textContent = "Stats are not available right now."; });
