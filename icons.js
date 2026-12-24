/* Pax Oxide – icons. Keyed by the emoji they replace.
   RI_IMG = Rust item images (assets/icons/*.webp, game artwork (c) Facepunch Studios).
   RI = own drawings, used as fallback where no image exists. \uE0xx keys = items without an own emoji. */
const RI_DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="g-blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f8fd6"/><stop offset="1" stop-color="#1f4f8f"/></linearGradient>
<linearGradient id="g-visor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3ea"/><stop offset="1" stop-color="#3c7896"/></linearGradient>
<linearGradient id="g-olive" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f7a45"/><stop offset="1" stop-color="#3c4423"/></linearGradient>
<linearGradient id="g-dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5157"/><stop offset="1" stop-color="#1c2024"/></linearGradient>
<linearGradient id="g-barrel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6aa8"/><stop offset="1" stop-color="#173a66"/></linearGradient>
<linearGradient id="g-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3d8dc"/><stop offset="1" stop-color="#6c7378"/></linearGradient>
<linearGradient id="g-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d8a80"/><stop offset="1" stop-color="#4d4a43"/></linearGradient>
<linearGradient id="g-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a0703c"/><stop offset="1" stop-color="#5c3b1c"/></linearGradient>
<linearGradient id="g-rust" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9650b"/><stop offset="1" stop-color="#7a3606"/></linearGradient>
<linearGradient id="g-fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b6a4a"/><stop offset="1" stop-color="#4a3422"/></linearGradient>
<linearGradient id="g-grey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9aa0a6"/><stop offset="1" stop-color="#565c62"/></linearGradient>
<linearGradient id="g-green" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb43f"/><stop offset="1" stop-color="#3f6a1c"/></linearGradient>
<linearGradient id="g-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa3c9"/><stop offset="1" stop-color="#1d5873"/></linearGradient>
</defs></svg>`;
const K = 'stroke="#111" stroke-width="2" stroke-linejoin="round"';
const ROCK = (ore) => `<path d="M8 48l8-22 14-12 18 6 9 20-6 14H14z" fill="url(#g-rock)" ${K}/>` + ore;
const CRATE = (body, lid, front) => `<rect x="6" y="22" width="52" height="30" rx="2" fill="${body}" ${K}/><path d="M6 22l4-8h44l4 8z" fill="${lid}" ${K}/>` + front;
const VEH_WHEELS = (xs, y, r) => xs.map(x => `<circle cx="${x}" cy="${y}" r="${r}" fill="#222" ${K}/><circle cx="${x}" cy="${y}" r="${r / 2.5}" fill="#888"/>`).join("");
const FISH = (c) => `<path d="M8 32c8-10 22-12 34-6l12-8v28l-12-8C30 44 16 42 8 32z" fill="${c}" ${K}/><circle cx="16" cy="30" r="2.5" fill="#111"/><path d="M28 26c2 4 2 8 0 12" stroke="#111" stroke-width="1.5" fill="none" opacity=".5"/>`;
const BERRY = (c) => `<path d="M32 10v10" stroke="#3f6a1c" stroke-width="3"/><path d="M32 14c6-6 14-4 16 0-6 2-12 2-16 0z" fill="url(#g-green)" ${K}/>` +
  [[24, 34], [38, 32], [30, 46], [44, 44], [20, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}" ${K}/><circle cx="${x - 2}" cy="${y - 2}" r="2" fill="#fff" opacity=".5"/>`).join("");
const RI = {
"🎯": `<path d="M10 60c0-12 8-18 22-18s22 6 22 18z" fill="url(#g-blue)" ${K}/><path d="M14 30c0-13 8-23 18-23s18 10 18 23c0 9-5 15-10 17H24c-5-2-10-8-10-17z" fill="url(#g-blue)" ${K}/><path d="M20 22c3-5 7-7 12-7s9 2 12 7v8H20z" fill="url(#g-visor)" ${K}/><path d="M22 20c2-2 4-3 7-3" stroke="#fff" stroke-width="2" opacity=".7" fill="none"/><path d="M22 32h20l-3 12H25z" fill="#222" ${K}/><circle cx="24" cy="40" r="5" fill="#333" ${K}/><circle cx="40" cy="40" r="5" fill="#333" ${K}/><rect x="28" y="40" width="8" height="8" rx="2" fill="#444" ${K}/>`,
"⚔️": `<path d="M12 8l30 34-4 4L8 12z" fill="url(#g-steel)" ${K}/><path d="M52 8L22 42l4 4 30-34z" fill="url(#g-steel)" ${K}/><path d="M38 40l8 8M26 40l-8 8" stroke="#5c3b1c" stroke-width="6" stroke-linecap="round"/><path d="M14 54l6-6M50 54l-6-6" stroke="#5c3b1c" stroke-width="6" stroke-linecap="round"/><path d="M34 36l10 0M30 36H20" stroke="#111" stroke-width="3"/>`,
"🚁": `<path d="M4 13h56" stroke="#222" stroke-width="3" stroke-linecap="round"/><path d="M32 13v6" stroke="#111" stroke-width="3"/><path d="M10 30c0-6 7-11 16-11h10c9 0 13 6 13 12s-5 10-13 10H22c-7 0-12-5-12-11z" fill="url(#g-olive)" ${K}/><path d="M48 30h11l2-7" fill="none" stroke="#3c4423" stroke-width="4" stroke-linecap="round"/><path d="M14 29c0-4 4-6 9-6h5v10H17c-2 0-3-2-3-4z" fill="#2a2f33" ${K}/><path d="M16 25h6" stroke="#8fb1c4" stroke-width="2"/><path d="M16 49h26M22 41v8M36 41v8" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>`,
"🛡️": `<path d="M6 40h52l-4 10H10z" fill="#2a2d22" ${K}/>${VEH_WHEELS([14, 24, 34, 44, 52], 46, 4)}<path d="M8 40l4-12h40l4 12z" fill="url(#g-olive)" ${K}/><path d="M20 28l4-8h16l4 8z" fill="#5d683a" ${K}/><path d="M38 23h22" stroke="#2a2d22" stroke-width="4" stroke-linecap="round"/>`,
"🏰": `<path d="M8 56V24h10v6h8v-6h12v6h8v-6h10v32z" fill="url(#g-rock)" ${K}/><rect x="26" y="40" width="12" height="16" fill="#5c3b1c" ${K}/><path d="M12 34h6M46 34h6M12 44h6M46 44h6" stroke="#111" stroke-width="2"/><path d="M32 6v14" stroke="#111" stroke-width="2"/><path d="M32 6h12l-3 4 3 4H32z" fill="#7e3fb4" ${K}/>`,
"📦": CRATE("url(#g-olive)", "#7d8a4e", `<rect x="12" y="28" width="6" height="18" fill="#2e3519"/><rect x="46" y="28" width="6" height="18" fill="#2e3519"/><rect x="24" y="31" width="16" height="10" fill="#c9b247" ${K}/><rect x="29" y="18" width="6" height="6" fill="#999" ${K}/>`),
"💎": CRATE("url(#g-dark)", "#4a5157", `<path d="M10 34h44v8H10z" fill="#e1b32c" ${K}/><path d="M14 34l4 8M22 34l4 8M30 34l4 8M38 34l4 8M46 34l4 8" stroke="#1c2024" stroke-width="2.5"/>`),
"🔓": `<rect x="6" y="24" width="52" height="28" rx="2" fill="#2b2f33" ${K}/><path d="M6 24l4-8h44l4 8z" fill="#3d4247" ${K}/><rect x="12" y="30" width="22" height="14" rx="1" fill="#0d2a12" ${K}/><path d="M15 37h4l2-4 3 8 2-4h5" stroke="#3cff6a" stroke-width="1.8" fill="none"/><circle cx="46" cy="37" r="6" fill="#c0392b" ${K}/><path d="M43 37h6" stroke="#fff" stroke-width="2"/>`,
"🪂": `<path d="M8 26C10 12 20 6 32 6s22 6 24 20c-4-3-8-3-12 0-4-3-8-3-12 0-4-3-8-3-12 0-4-3-8-3-12 0z" fill="#e5e5e5" ${K}/><path d="M20 10c-2 6-2 10 0 16M44 10c2 6 2 10 0 16M32 6v20" stroke="#bbb" stroke-width="1.5"/><path d="M8 26l16 18M56 26L40 44M20 26l6 18M44 26l-6 18" stroke="#666" stroke-width="1.2"/><rect x="22" y="44" width="20" height="14" fill="#1e5aa8" ${K}/><path d="M22 51h20" stroke="#e1b32c" stroke-width="2"/>`,
"🛢️": `<path d="M16 8h32c2 8 3 16 3 24s-1 16-3 24H16c-2-8-3-16-3-24s1-16 3-24z" fill="url(#g-barrel)" ${K}/><path d="M14 20h36M14 44h36" stroke="#0f2747" stroke-width="3"/><path d="M20 12c-1 6-1 12 0 18" stroke="#6fa3db" stroke-width="2.5" opacity=".6"/><path d="M36 24c3 1 5 4 4 7-3 0-6-3-4-7zM24 48c2 0 4 2 3 4h-4z" fill="#a5541b"/>`,
"🪓": `<path d="M33 14l6 3-15 40c-1 3-6 2-6-1z" fill="url(#g-wood)" ${K}/><path d="M22 45l6 3M20 50l6 3" stroke="#d8cfb7" stroke-width="3"/><path d="M28 10c10-5 22-2 28 8-8 2-13 6-17 12l-12-7z" fill="url(#g-steel)" ${K}/><path d="M44 12c5 2 8 5 10 8" stroke="#fff" stroke-width="1.5" opacity=".8"/>`,
"🪵": `<rect x="8" y="30" width="44" height="14" rx="7" fill="url(#g-wood)" ${K} transform="rotate(-12 30 37)"/><rect x="12" y="16" width="44" height="14" rx="7" fill="url(#g-wood)" ${K} transform="rotate(8 34 23)"/><ellipse cx="54" cy="24" rx="5" ry="7" fill="#d9b27a" ${K}/><ellipse cx="50" cy="33" rx="5" ry="7" fill="#d9b27a" ${K}/><circle cx="54" cy="24" r="2" fill="#a0703c"/><circle cx="50" cy="33" r="2" fill="#a0703c"/>`,
"🪨": ROCK(`<path d="M18 26l12-12M30 14l18 6" stroke="#fff" stroke-width="1.5" opacity=".35"/><path d="M24 36l10 4 8-6" stroke="#3a3832" stroke-width="2" fill="none"/>`),
"⛏️": ROCK(`<g fill="#b9772f" stroke="#4a2a0c" stroke-width="1.5"><path d="M20 32l7-5 4 7-7 5z"/><path d="M36 24l8 2-2 8-7-2z"/><path d="M28 42l9-3 3 7-9 3z"/></g>`),
"🟡": ROCK(`<g fill="#f0d53a" stroke="#7a6410" stroke-width="1.5"><path d="M20 32l7-5 4 7-7 5z"/><path d="M36 24l8 2-2 8-7-2z"/><path d="M28 42l9-3 3 7-9 3z"/><path d="M44 38l5 1-1 5-5-1z"/></g>`),
"💠": ROCK(`<g fill="#8fd0e8" stroke="#1d5873" stroke-width="1.5"><path d="M20 32l7-5 4 7-7 5z"/><path d="M36 24l8 2-2 8-7-2z"/><path d="M28 42l9-3 3 7-9 3z"/></g>`),
"🔨": `<path d="M30 24l6 2-10 32c-1 3-6 2-6-1z" fill="url(#g-wood)" ${K}/><path d="M18 10l30 10-4 12-30-10z" fill="url(#g-steel)" ${K}/><path d="M20 12l26 9" stroke="#fff" stroke-width="1.5" opacity=".6"/>`,
"🏹": `<path d="M14 6c22 6 34 22 40 44" fill="none" stroke="#5c3b1c" stroke-width="5" stroke-linecap="round"/><path d="M14 6L54 50" stroke="#ddd" stroke-width="1.5"/><path d="M10 54L50 14" stroke="#8a5a2b" stroke-width="3"/><path d="M50 14l-8 1 7 7z" fill="url(#g-steel)" ${K}/><path d="M10 54l2-7M10 54l7-2" stroke="#c0392b" stroke-width="3"/>`,
"🐺": `<path d="M12 22l4-14 10 10h12l10-10 4 14c4 6 4 14 0 20l-8 10-12 6-12-6-8-10c-4-6-4-14 0-20z" fill="url(#g-grey)" ${K}/><path d="M24 50l8 8 8-8-8-4z" fill="#ddd" ${K}/><circle cx="24" cy="32" r="3" fill="#f0c419"/><circle cx="40" cy="32" r="3" fill="#f0c419"/><path d="M29 44h6l-3 3z" fill="#111"/>`,
"🐾": `<g fill="url(#g-fur)" stroke="#111" stroke-width="2"><ellipse cx="32" cy="42" rx="12" ry="10"/><ellipse cx="16" cy="28" rx="5" ry="7"/><ellipse cx="26" cy="18" rx="5" ry="7"/><ellipse cx="38" cy="18" rx="5" ry="7"/><ellipse cx="48" cy="28" rx="5" ry="7"/></g>`,
"🐻": `<circle cx="16" cy="16" r="7" fill="url(#g-fur)" ${K}/><circle cx="48" cy="16" r="7" fill="url(#g-fur)" ${K}/><circle cx="32" cy="34" r="22" fill="url(#g-fur)" ${K}/><ellipse cx="32" cy="44" rx="10" ry="8" fill="#b08a62" ${K}/><circle cx="24" cy="30" r="3" fill="#111"/><circle cx="40" cy="30" r="3" fill="#111"/><ellipse cx="32" cy="40" rx="4" ry="3" fill="#111"/>`,
"🐻‍❄️": `<circle cx="16" cy="16" r="7" fill="#eee" ${K}/><circle cx="48" cy="16" r="7" fill="#eee" ${K}/><circle cx="32" cy="34" r="22" fill="#f2f2ee" ${K}/><ellipse cx="32" cy="44" rx="10" ry="8" fill="#fff" ${K}/><circle cx="24" cy="30" r="3" fill="#111"/><circle cx="40" cy="30" r="3" fill="#111"/><ellipse cx="32" cy="40" rx="4" ry="3" fill="#111"/>`,
"🦌": `<path d="M20 20L12 6M14 12l-6 2M20 20l-2-12M44 20l8-14M50 12l6 2M44 20l2-12" stroke="#d9c39a" stroke-width="3" stroke-linecap="round"/><path d="M20 20c4-2 20-2 24 0l2 14-8 22h-12l-8-22z" fill="url(#g-fur)" ${K}/><ellipse cx="32" cy="52" rx="6" ry="4" fill="#2a1d14"/><circle cx="25" cy="30" r="2.5" fill="#111"/><circle cx="39" cy="30" r="2.5" fill="#111"/><path d="M14 22l8 4M50 22l-8 4" stroke="#8b6a4a" stroke-width="6" stroke-linecap="round"/>`,
"🐗": `<path d="M10 30c0-12 10-20 22-20s22 8 22 20c0 10-6 20-22 20S10 40 10 30z" fill="#5a3d2b" ${K}/><path d="M14 14l6 8M50 14l-6 8" stroke="#3a281c" stroke-width="5" stroke-linecap="round"/><ellipse cx="32" cy="40" rx="10" ry="7" fill="#c49a8a" ${K}/><circle cx="28" cy="40" r="2" fill="#111"/><circle cx="36" cy="40" r="2" fill="#111"/><path d="M20 42c-2 4-6 4-8 2M44 42c2 4 6 4 8 2" stroke="#eee" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="22" cy="28" r="2.5" fill="#111"/><circle cx="42" cy="28" r="2.5" fill="#111"/>`,
"🐔": `<ellipse cx="30" cy="38" rx="18" ry="14" fill="#f2efe6" ${K}/><circle cx="44" cy="22" r="9" fill="#f2efe6" ${K}/><path d="M42 12c2-4 6-4 6 0 2-2 5 0 3 3" fill="#c0392b" ${K}/><path d="M52 22l6 2-6 2z" fill="#f0a020" ${K}/><circle cx="46" cy="20" r="1.8" fill="#111"/><path d="M12 30c-4-6-2-12 2-14 0 6 2 10 6 12" fill="#ddd" ${K}/><path d="M26 52v8M34 52v8" stroke="#f0a020" stroke-width="3"/>`,
"🦈": `<path d="M4 36c12-10 30-14 44-8l12-10v30l-12-8C34 46 16 46 4 36z" fill="url(#g-grey)" ${K}/><path d="M26 28l8-14 4 14z" fill="#6b7178" ${K}/><path d="M8 38c10 4 24 4 36 0" stroke="#eee" stroke-width="3" fill="none"/><circle cx="14" cy="33" r="2" fill="#111"/><path d="M18 38l2 2 2-2 2 2 2-2" stroke="#fff" stroke-width="1.5" fill="none"/>`,
"🐊": `<path d="M4 34c10-8 30-10 52-6l4 6-4 6c-22 4-42 2-52-6z" fill="#4f6b2f" ${K}/><path d="M18 26l4-4 4 4 4-4 4 4 4-4 4 4" fill="none" stroke="#2f4419" stroke-width="2"/><circle cx="46" cy="28" r="2.5" fill="#f0c419" stroke="#111"/><path d="M30 36l2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2" stroke="#eee" stroke-width="1.5" fill="none"/>`,
"🐆": `<path d="M12 22l4-12 10 8h12l10-8 4 12c4 6 4 14 0 20l-8 10-12 6-12-6-8-10c-4-6-4-14 0-20z" fill="#2b2b2e" ${K}/><circle cx="24" cy="32" r="3" fill="#f0c419"/><circle cx="40" cy="32" r="3" fill="#f0c419"/><path d="M29 44h6l-3 3z" fill="#111"/>`,
"🐅": `<path d="M12 22l4-12 10 8h12l10-8 4 12c4 6 4 14 0 20l-8 10-12 6-12-6-8-10c-4-6-4-14 0-20z" fill="#e07a1f" ${K}/><path d="M32 18v8M22 20l4 6M42 20l-4 6M12 34h8M44 34h8" stroke="#111" stroke-width="2.5"/><path d="M24 48l8 6 8-6-8-4z" fill="#f2efe6"/><circle cx="24" cy="32" r="3" fill="#cfe06a" stroke="#111"/><circle cx="40" cy="32" r="3" fill="#cfe06a" stroke="#111"/>`,
"🐍": `<path d="M10 50c10 6 20-4 14-12s4-16 14-10 4 18 14 16" fill="none" stroke="#111" stroke-width="10" stroke-linecap="round"/><path d="M10 50c10 6 20-4 14-12s4-16 14-10 4 18 14 16" fill="none" stroke="#6b8f2a" stroke-width="7" stroke-linecap="round"/><circle cx="54" cy="44" r="6" fill="#6b8f2a" ${K}/><circle cx="56" cy="42" r="1.5" fill="#111"/>`,
"🐎": `<path d="M18 58l4-20c-6-4-8-12-4-20l10-10 4 6 18 6 6 10-6 4-10-4-4 8 4 20z" fill="#7a4e2c" ${K}/><path d="M28 8c-6 2-10 8-10 14l6-4-2 8 6-4" fill="#2a1a10" ${K}/><circle cx="44" cy="20" r="2" fill="#111"/>`,
"🎣": `<path d="M10 56L46 10" stroke="#5c3b1c" stroke-width="4" stroke-linecap="round"/><path d="M46 10c6 10 6 22 2 30" stroke="#ddd" stroke-width="1.2" fill="none"/><circle cx="18" cy="46" r="5" fill="url(#g-steel)" ${K}/><path d="M48 40c-4 0-6 4-4 8 2 3 6 2 6-1" stroke="#999" stroke-width="2" fill="none"/>`,
"🐟": FISH("url(#g-water)"), "🐠": FISH("#e0a030"),
"🟫": `<path d="M10 14c8 2 14-2 22 0s14 2 22 0c-2 8 2 14 0 22s2 14 0 18c-8-2-14 2-22 0s-14-2-22 0c2-6-2-12 0-20s2-12 0-20z" fill="#9a6a3e" ${K}/><path d="M18 22c6 2 20 2 28 0M18 42c6 2 20 2 28 0" stroke="#5c3b1c" stroke-width="2" stroke-dasharray="3 3" fill="none"/>`,
"🥓": `<path d="M12 18c10-6 24-6 40 0v28c-16-6-30-6-40 0z" fill="#f2e6c8" ${K}/><path d="M12 30c10-6 24-6 40 0" stroke="#d9a070" stroke-width="3" fill="none"/><path d="M18 22h4M30 22h4M42 22h4" stroke="#fff" stroke-width="2" opacity=".7"/>`,
"🦴": `<path d="M18 22l24 20" stroke="#111" stroke-width="10" stroke-linecap="round"/><path d="M18 22l24 20" stroke="#e8e0cc" stroke-width="7" stroke-linecap="round"/><g fill="#e8e0cc" ${K}><circle cx="12" cy="22" r="6"/><circle cx="18" cy="14" r="6"/><circle cx="48" cy="42" r="6"/><circle cx="42" cy="50" r="6"/></g>`,
"🌾": `<path d="M32 60V22M22 60l6-30M42 60l-6-30" stroke="#b89a3e" stroke-width="2.5"/><g fill="#e1c25a" ${K}><ellipse cx="32" cy="14" rx="4" ry="9"/><ellipse cx="26" cy="24" rx="3.5" ry="8" transform="rotate(-20 26 24)"/><ellipse cx="38" cy="24" rx="3.5" ry="8" transform="rotate(20 38 24)"/></g>`,
"🌱": `<path d="M32 58V34" stroke="#3f6a1c" stroke-width="4" stroke-linecap="round"/><path d="M32 40c-4-12-14-16-22-14 2 10 10 16 22 14z" fill="url(#g-green)" ${K}/><path d="M32 34c4-12 14-16 22-14-2 10-10 16-22 14z" fill="url(#g-green)" ${K}/><path d="M18 58h28" stroke="#5c3b1c" stroke-width="4" stroke-linecap="round"/>`,
"🌿": `<path d="M32 60V26" stroke="#5b7a2a" stroke-width="3" stroke-linecap="round"/><g fill="#5f9a2d" stroke="#2c4a12" stroke-width="1.2" stroke-linejoin="round"><path d="M32 28C27 18 29 9 32 3c3 6 5 15 0 25z"/><path d="M31 29C22 25 15 17 12 9c7 4 15 10 19 20z"/><path d="M33 29c9-4 16-12 19-20-7 4-15 10-19 20z"/><path d="M31 32C21 33 13 30 7 25c8 0 17 2 24 7z"/><path d="M33 32c10 1 18-2 24-7-8 0-17 2-24 7z"/></g>`,
"🧵": `<path d="M14 14h36l-4 6v24l4 6H14l4-6V20z" fill="#cdbb8f" ${K}/><path d="M18 24h28M18 30h28M18 36h28M18 42h28" stroke="#8a7650" stroke-width="2"/>`,
"🍄": `<path d="M8 30C8 16 20 8 32 8s24 8 24 22z" fill="#b5492f" ${K}/><circle cx="22" cy="20" r="3" fill="#f2e6c8"/><circle cx="38" cy="16" r="3" fill="#f2e6c8"/><circle cx="44" cy="24" r="2.5" fill="#f2e6c8"/><path d="M24 30h16l-2 24h-12z" fill="#efe4cc" ${K}/>`,
"🌽": `<path d="M32 6c8 6 10 20 8 36l-8 12-8-12c-2-16 0-30 8-36z" fill="#f0c419" ${K}/><path d="M28 16h8M27 24h10M27 32h10M28 40h8" stroke="#c9961a" stroke-width="2"/><path d="M24 42c-8-4-12-14-10-24 6 8 10 16 18 24zM40 42c8-4 12-14 10-24-6 8-10 16-18 24z" fill="url(#g-green)" ${K}/>`,
"🥔": `<path d="M12 34c0-12 10-20 22-20s20 8 20 18-10 20-22 20S12 44 12 34z" fill="#b9874f" ${K}/><circle cx="26" cy="28" r="2" fill="#7a5530"/><circle cx="40" cy="36" r="2" fill="#7a5530"/><circle cx="30" cy="42" r="1.5" fill="#7a5530"/>`,
"🎃": `<path d="M32 18c14 0 24 8 24 20s-10 20-24 20S8 50 8 38s10-20 24-20z" fill="#e07a1f" ${K}/><path d="M32 18c-6 8-6 32 0 40M32 18c6 8 6 32 0 40M20 22c-4 10-4 24 0 32M44 22c4 10 4 24 0 32" stroke="#a5541b" stroke-width="2" fill="none"/><path d="M32 18c0-6 2-10 6-12" stroke="#3f6a1c" stroke-width="4" stroke-linecap="round"/>`,
"🫐": BERRY("#3d4fa8"), "🍓": BERRY("#c0392b"),
"🧭": `<circle cx="32" cy="32" r="24" fill="url(#g-steel)" ${K}/><circle cx="32" cy="32" r="18" fill="#f2efe6" ${K}/><path d="M32 16l5 16h-10z" fill="#c0392b" ${K}/><path d="M32 48l-5-16h10z" fill="#333" ${K}/><circle cx="32" cy="32" r="2.5" fill="#111"/>`,
"🚶": `<path d="M14 40c0-6 4-10 10-10h8l4-18h10l-2 24c8 2 12 6 12 12v6H14z" fill="#5c3b1c" ${K}/><path d="M12 52h44v6H12z" fill="#2a1d14" ${K}/><path d="M38 18h6M37 24h7" stroke="#d8cfb7" stroke-width="2"/>`,
"🏊": `<circle cx="42" cy="18" r="6" fill="#e0b48a" ${K}/><path d="M10 34l16-10 14 6 10-4" stroke="#e0b48a" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 42c6-4 10-4 14 0s10 4 14 0 10-4 14 0 10 4 14 0M4 52c6-4 10-4 14 0s10 4 14 0 10-4 14 0 10 4 14 0" stroke="#4aa3c9" stroke-width="3" fill="none"/>`,
"🚗": `<path d="M6 38l4-10 10-2 8-8h14l8 8 8 2v10z" fill="url(#g-rust)" ${K}/><path d="M24 26l6-6h10l6 6z" fill="#6fb3d9" ${K}/><rect x="6" y="36" width="52" height="8" fill="#5a2a08" ${K}/>${VEH_WHEELS([18, 46], 46, 7)}`,
"🏍️": `${VEH_WHEELS([14, 50], 44, 9)}<path d="M14 44l12-14h16l8 14M26 30l-4-8h-6M42 30l4-10h6" fill="none" stroke="#111" stroke-width="3.5" stroke-linecap="round"/><path d="M24 30h20l-4 8H28z" fill="url(#g-rust)" ${K}/><rect x="30" y="22" width="10" height="5" rx="2" fill="#2a1d14" ${K}/>`,
"🚲": `${VEH_WHEELS([14, 50], 44, 10)}<path d="M14 44l10-18h18l8 18M24 26l8 18 10-18M30 22h-8M42 26l2-8h6" fill="none" stroke="url(#g-rust)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
"🚤": `<path d="M4 34h52l-8 14H12z" fill="#2f6aa8" ${K}/><path d="M8 34l10-10h18l4 10z" fill="#e5e5e5" ${K}/><path d="M20 26h12v6H16z" fill="#6fb3d9"/><path d="M2 52c6-4 10-4 14 0s10 4 14 0 10-4 14 0 10 4 14 0" stroke="#4aa3c9" stroke-width="3" fill="none"/>`,
"🤿": `<path d="M6 34c0-8 10-12 24-12h12c10 0 16 6 16 12s-6 12-16 12H30C16 46 6 42 6 34z" fill="#e1b32c" ${K}/><rect x="26" y="12" width="12" height="12" rx="2" fill="#c99a1c" ${K}/><path d="M32 12V6h6" stroke="#111" stroke-width="2.5" fill="none"/><circle cx="18" cy="34" r="4" fill="#6fb3d9" ${K}/><circle cx="30" cy="34" r="4" fill="#6fb3d9" ${K}/><path d="M58 34l4-6v12z" fill="#555" ${K}/>`,
"🛷": `<path d="M8 50h44c4 0 6-2 6-6" stroke="#111" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M12 42l6-14h20l14 8 4 6z" fill="#c0392b" ${K}/><path d="M24 28l4-10h8" stroke="#111" stroke-width="3" fill="none"/><rect x="18" y="38" width="22" height="6" fill="#2a2d22" ${K}/>`,
"🚆": `<rect x="12" y="8" width="40" height="40" rx="6" fill="url(#g-rust)" ${K}/><rect x="17" y="14" width="30" height="14" rx="2" fill="#6fb3d9" ${K}/><circle cx="22" cy="38" r="3" fill="#f0e06a"/><circle cx="42" cy="38" r="3" fill="#f0e06a"/><path d="M18 48l-6 10M46 48l6 10M8 58h48" stroke="#111" stroke-width="3"/>`,
"🛞": `<circle cx="32" cy="32" r="24" fill="#222" ${K}/><circle cx="32" cy="32" r="12" fill="url(#g-steel)" ${K}/><path d="M32 20v24M20 32h24M24 24l16 16M40 24L24 40" stroke="#555" stroke-width="2"/><circle cx="32" cy="32" r="3" fill="#333"/>`,
"💀": `<path d="M12 30c0-12 9-20 20-20s20 8 20 20c0 6-3 10-6 12v8H18v-8c-3-2-6-6-6-12z" fill="#e6dccb" ${K}/><path d="M20 30a5 5 0 1 0 10 0a5 5 0 1 0-10 0M34 30a5 5 0 1 0 10 0a5 5 0 1 0-10 0" fill="#111"/><path d="M30 38l2-4 2 4z" fill="#111"/><path d="M24 50v-6M32 50v-6M40 50v-6" stroke="#111" stroke-width="2.5"/>`,
"⏳": `<path d="M16 6h32M16 58h32" stroke="url(#g-wood)" stroke-width="6" stroke-linecap="round"/><path d="M20 9h24c0 12-8 16-10 23 2 7 10 11 10 23H20c0-12 8-16 10-23-2-7-10-11-10-23z" fill="#cfe8f2" fill-opacity=".35" ${K}/><path d="M24 14h16c-2 6-6 9-8 12-2-3-6-6-8-12zM22 54c2-8 8-10 10-14 2 4 8 6 10 14z" fill="#e1c25a"/>`,
"⏱️": `<circle cx="32" cy="36" r="22" fill="url(#g-steel)" ${K}/><circle cx="32" cy="36" r="17" fill="#f2efe6" ${K}/><rect x="28" y="6" width="8" height="6" fill="#555" ${K}/><path d="M32 36V24M32 36l8 6" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/>`,
"🗺️": `<path d="M6 14l16-6 20 6 16-6v42l-16 6-20-6-16 6z" fill="#d9c39a" ${K}/><path d="M22 8v42M42 14v42" stroke="#9c845a" stroke-width="2"/><path d="M12 30c6-6 12 4 18-2s10-8 16 0 6 6 8 4" stroke="#4aa3c9" stroke-width="2.5" fill="none"/><path d="M38 38l6 6M44 38l-6 6" stroke="#c0392b" stroke-width="3"/>`,
"🚩": `<path d="M16 6v54" stroke="#444" stroke-width="4" stroke-linecap="round"/><path d="M18 8h32l-8 10 8 10H18z" fill="url(#g-rust)" ${K}/><path d="M10 58h14" stroke="#2a1d14" stroke-width="4" stroke-linecap="round"/>`,
"👥": `<circle cx="22" cy="22" r="9" fill="url(#g-grey)" ${K}/><path d="M6 54c0-12 8-18 16-18s16 6 16 18z" fill="url(#g-grey)" ${K}/><circle cx="42" cy="20" r="9" fill="url(#g-rust)" ${K}/><path d="M26 52c0-12 8-18 16-18s16 6 16 18z" fill="url(#g-rust)" ${K}/>`,
"🏆": `<path d="M20 8h24v14c0 8-5 14-12 14s-12-6-12-14z" fill="url(#g-rust)" ${K}/><path d="M20 12h-8c0 8 4 12 10 12M44 12h8c0 8-4 12-10 12" fill="none" stroke="#111" stroke-width="2.5"/><path d="M28 36h8v10h-8z" fill="#7a3606" ${K}/><rect x="18" y="46" width="28" height="8" fill="#2a1d14" ${K}/>`,
"📊": `<rect x="8" y="34" width="12" height="22" fill="url(#g-grey)" ${K}/><rect x="26" y="20" width="12" height="36" fill="url(#g-rust)" ${K}/><rect x="44" y="10" width="12" height="46" fill="url(#g-olive)" ${K}/><path d="M4 58h56" stroke="#888" stroke-width="2"/>`,
"⚠️": `<path d="M32 6l28 50H4z" fill="#e1b32c" ${K}/><path d="M32 22v16" stroke="#111" stroke-width="5" stroke-linecap="round"/><circle cx="32" cy="46" r="3" fill="#111"/>`,
"🔹": `<path d="M32 10l18 22-18 22-18-22z" fill="url(#g-rust)" ${K}/>`,
};
const RI_IMG = {
  "🎯": "scientist", "⚔️": "rifle", "🚁": "heli", "🛡️": "bradley", "🏰": "raidbase",
  "📦": "crate", "🔓": "hackcrate", "🪂": "airdrop", "🛢️": "barrel", "🪓": "hatchet",
  "🪵": "wood", "🪨": "stones", "⛏️": "metal-ore", "🟡": "sulfur-ore", "💠": "hq-ore",
  "🔨": "hammer", "🏹": "bow", "🐺": "wolf", "🐾": "wolf", "🐻‍❄️": "bearmeat",
  "🐻": "bear", "🦌": "deer", "🐗": "boar", "🐔": "chicken", "🦈": "shark",
  "🐊": "crocodile", "🐆": "bigcat", "🐅": "bigcat", "🐍": "snake", "🐎": "horse",
  "🎣": "fishingrod", "🐟": "trout", "🟫": "leather", "🥓": "fat", "🦴": "bones",
  "🌾": "wheat", "🌱": "hemp-seed", "🌿": "cloth", "🧵": "cloth", "🍄": "mushroom",
  "🌽": "corn", "🥔": "potato", "🎃": "pumpkin", "🧭": "binoculars", "🚶": "boots",
  "🏊": "fins", "🚗": "car", "🏍️": "motorbike", "🚲": "bicycle", "🚤": "boat",
  "🤿": "submarine", "🛷": "snowmobile", "🚆": "train", "🛞": "chassis", "💀": "skull",
  "⏳": "clock", "⏱️": "clock", "🗺️": "map", "🚩": "flag", "👥": "player",
  "🏆": "trophy", "📊": "computer", "⚠️": "siren", "🔹": "scrap", "\uE001": "minicopter",
  "\uE002": "scrapheli", "\uE003": "attackheli", "\uE004": "black-berry", "\uE005": "blue-berry", "\uE006": "green-berry",
  "\uE007": "red-berry", "\uE008": "white-berry", "\uE009": "yellow-berry", "\uE00A": "anchovy", "\uE00B": "catfish",
  "\uE00C": "herring", "\uE00D": "minnows", "\uE00E": "orangeroughy", "\uE00F": "salmon", "\uE010": "sardine",
  "\uE011": "yellowperch",
  "\uE012": "rose", "\uE013": "orchid", "\uE014": "sunflower", "\uE015": "diesel",
};
const RI_KEYS = [...new Set([...Object.keys(RI), ...Object.keys(RI_IMG)])].sort((a, b) => b.length - a.length);
function riIcon(e) {
  if (!RI_IMG[e]) return riSvg(e);
  const i = new Image(); i.className = "ri"; i.alt = ""; i.decoding = "async"; i.setAttribute("aria-hidden", "true");
  i.onerror = () => RI[e] ? i.replaceWith(riSvg(e)) : i.remove();
  i.src = `assets/icons/${RI_IMG[e]}.webp?v=1`; return i;
}
function riSvg(e) { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 64 64"); s.setAttribute("class", "ri"); s.setAttribute("aria-hidden", "true"); s.innerHTML = RI[e]; return s; }
// replace a leading emoji in text nodes with a Rust-style icon (keeps ORIG in sync for re-translation)
function iconize(root) {
  if (!root) return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = []; let n;
  while ((n = w.nextNode())) list.push(n);
  for (const t of list) {
    const v = t.nodeValue, s = v.trimStart(); if (!s) continue;
    const e = RI_KEYS.find(k => s.startsWith(k) || s.startsWith(k.replace("\uFE0F", "")));
    if (!e) continue;
    const used = s.startsWith(e) ? e : e.replace("\uFE0F", "");
    const rest = s.slice(used.length).replace(/^\uFE0F/, "").replace(/^\s+/, "");
    const wrap = document.createElement("span"); wrap.className = "rit";
    t.parentNode.insertBefore(wrap, t); wrap.append(riIcon(e), t);
    t.nodeValue = rest;
    if (typeof ORIG !== "undefined" && ORIG.has(t)) { const o = ORIG.get(t).trimStart(); ORIG.set(t, o.startsWith(used) ? o.slice(used.length).replace(/^\uFE0F/, "").trimStart() : o); }
  }
}
document.body.insertAdjacentHTML("afterbegin", RI_DEFS);
