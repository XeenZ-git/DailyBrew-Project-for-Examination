// Generates the SVG illustrations used on the site (no external image hosts needed).
import { writeFileSync } from "node:fs";

const W = 800, H = 600;
const wrap = (bg1, bg2, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient>
<radialGradient id="glow" cx="0.5" cy="0.35" r="0.6"><stop offset="0" stop-color="#ffffff" stop-opacity="0.35"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#glow)"/>
<ellipse cx="400" cy="500" rx="250" ry="28" fill="#000" opacity="0.14"/>
${body}</svg>`;

// cup seen from the front with saucer; liquid colour and optional art
function cup({ w = 220, h = 170, liquid, art = "", steam = true, handle = true, label = "" }) {
  const x = 400 - w / 2, y = 470 - h;
  return `
<ellipse cx="400" cy="474" rx="${w / 2 + 70}" ry="22" fill="#f4ece1"/><ellipse cx="400" cy="470" rx="${w / 2 + 70}" ry="20" fill="#fffaf2"/>
${handle ? `<path d="M${x + w - 6} ${y + 30} q70 0 66 48 q-4 40 -62 40" fill="none" stroke="#fffaf2" stroke-width="22" stroke-linecap="round"/>` : ""}
<path d="M${x} ${y} h${w} v${h * 0.45} q0 ${h * 0.55} -${w * 0.5} ${h * 0.55} q-${w * 0.5} 0 -${w * 0.5} -${h * 0.55} z" fill="#fffaf2"/>
<ellipse cx="400" cy="${y}" rx="${w / 2}" ry="26" fill="#fffaf2" stroke="#e8dccb" stroke-width="3"/>
<ellipse cx="400" cy="${y + 2}" rx="${w / 2 - 12}" ry="19" fill="${liquid}"/>
${art}
${steam ? `<g fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="7" stroke-linecap="round"><path d="M360 ${y - 40} q-18 -30 0 -55 q18 -25 0 -50"/><path d="M400 ${y - 46} q-18 -30 0 -55 q18 -25 0 -50"/><path d="M440 ${y - 40} q-18 -30 0 -55 q18 -25 0 -50"/></g>` : ""}
<path d="M${x + 22} ${y + 30} v${h * 0.35}" stroke="#fff" stroke-opacity="0.6" stroke-width="8" stroke-linecap="round"/>`;
}
const heart = (c, y = 0) => `<g transform="translate(400 ${y})" fill="${c}"><path d="M0 18 C-60 -8 -34 -26 0 -4 C34 -26 60 -8 0 18z" transform="scale(0.9)"/></g>`;
const leaf = (c, y) => `<g transform="translate(400 ${y})" fill="${c}"><ellipse rx="52" ry="9"/><ellipse rx="40" ry="8" cy="-12" opacity=".9"/><ellipse rx="26" ry="7" cy="-23" opacity=".8"/></g>`;

function glass({ liquid, top, ice = true, straw = "#c0563b", garnish = "" }) {
  return `
<path d="M300 150 h200 l-24 330 h-152 z" fill="#ffffff" fill-opacity="0.35" stroke="#fff" stroke-width="5"/>
<path d="M306 ${top} h188 l-20 ${470 - top} h-148 z" fill="${liquid}"/>
${ice ? `<g fill="#fff" fill-opacity="0.45"><rect x="330" y="${top + 20}" width="62" height="62" rx="10" transform="rotate(-12 360 ${top + 50})"/><rect x="410" y="${top + 60}" width="58" height="58" rx="10" transform="rotate(10 440 ${top + 90})"/><rect x="345" y="${top + 120}" width="56" height="56" rx="10" transform="rotate(8 370 ${top + 150})"/></g>` : ""}
<rect x="430" y="90" width="14" height="300" rx="7" fill="${straw}" transform="rotate(8 437 240)"/>
${garnish}
<path d="M322 200 v220" stroke="#fff" stroke-opacity="0.7" stroke-width="8" stroke-linecap="round"/>`;
}

const croissant = `
<path d="M180 400 C170 300 260 230 400 230 C540 230 630 300 620 400 C560 450 480 430 400 430 C320 430 240 450 180 400z" fill="#d9903f"/>
<g fill="none" stroke="#a65f1e" stroke-width="9" stroke-linecap="round"><path d="M300 245 q-30 80 -20 175"/><path d="M360 232 q-22 90 -12 200"/><path d="M440 232 q22 90 12 200"/><path d="M500 245 q30 80 20 175"/></g>
<path d="M230 300 q60 -50 140 -52" fill="none" stroke="#f3c07a" stroke-width="12" stroke-linecap="round" opacity=".8"/>`;

const roll = `
<ellipse cx="400" cy="400" rx="190" ry="90" fill="#e5b982"/>
<g fill="none" stroke="#9a5a2c" stroke-width="18" stroke-linecap="round"><path d="M400 400 m-12 0 a12 8 0 1 1 24 0 a34 22 0 1 1 -48 0 a60 38 0 1 1 96 0 a90 56 0 1 1 -144 0"/></g>
<ellipse cx="400" cy="380" rx="170" ry="62" fill="#fff" opacity=".75"/>
<g fill="none" stroke="#e5b982" stroke-width="12" stroke-linecap="round" opacity=".9"><path d="M400 380 m-8 0 a8 5 0 1 1 16 0 a28 18 0 1 1 -40 0 a54 32 0 1 1 90 0"/></g>`;

const cake = `
<path d="M220 440 L560 440 L600 300 L260 330 z" fill="#f6dfa8"/>
<path d="M260 330 L600 300 L640 250 L300 270 z" fill="#fff3cf"/>
<path d="M220 440 L560 440 L560 470 L220 470 z" fill="#c9884a"/>
<path d="M560 440 L600 300 L600 330 L560 470 z" fill="#e8c77f"/>
<g fill="#b3283a"><circle cx="360" cy="285" r="22"/><circle cx="440" cy="278" r="20"/><circle cx="520" cy="270" r="21"/></g>
<path d="M300 270 q40 -26 80 -8" stroke="#7a1824" stroke-width="5" fill="none"/>`;

const bread = `
<path d="M180 420 C170 330 250 300 400 300 C560 300 640 330 620 420 z" fill="#c08a4a"/>
<rect x="180" y="410" width="440" height="60" rx="14" fill="#a8702f"/>
<g stroke="#7a4b18" stroke-width="8" stroke-linecap="round" fill="none"><path d="M260 330 l40 -4"/><path d="M360 318 l50 -4"/><path d="M470 322 l46 6"/></g>
<g fill="#f7e3b2"><ellipse cx="300" cy="372" rx="16" ry="10"/><ellipse cx="420" cy="368" rx="15" ry="9"/><ellipse cx="530" cy="374" rx="16" ry="10"/></g>
<g fill="#7a4b18" opacity=".8"><circle cx="350" cy="395" r="6"/><circle cx="470" cy="395" r="6"/><circle cx="270" cy="400" r="5"/></g>`;

const bean = (x, y, r, s = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="38" ry="26" fill="#4a2a17"/><path d="M-34 0 q34 -14 68 0" stroke="#2a150a" stroke-width="5" fill="none"/></g>`;

const files = {
  espresso: wrap("#d6b48b", "#8a5a36", cup({ w: 150, h: 120, liquid: "#3b1d0e", art: `<ellipse cx="400" cy="${470 - 120 + 2}" rx="52" ry="9" fill="#c98a52" opacity=".85"/>` })),
  doppio: wrap("#c9a27a", "#6e4426", cup({ w: 175, h: 130, liquid: "#2f160a", art: `<ellipse cx="400" cy="${470 - 130 + 2}" rx="66" ry="11" fill="#b87642" opacity=".85"/>` })),
  americano: wrap("#e0c9a8", "#9a6a43", cup({ w: 240, h: 150, liquid: "#4b2a16" })),
  cappuccino: wrap("#e8cfae", "#b07a4d", cup({ w: 240, h: 150, liquid: "#e9d3b6", art: heart("#7a4524", 470 - 150 + 2) })),
  "flat-white": wrap("#efd9ba", "#a67345", cup({ w: 230, h: 140, liquid: "#c79566", art: `<ellipse cx="400" cy="${470 - 140 + 2}" rx="62" ry="10" fill="#f4e6d0"/>` })),
  latte: wrap("#f0dcc1", "#c08a58", cup({ w: 270, h: 170, liquid: "#d5a574", art: leaf("#f8ecd9", 470 - 170 + 8) })),
  mocha: wrap("#d9b690", "#6d3f26", cup({ w: 250, h: 160, liquid: "#5b2f1b", art: `<path d="M330 ${470 - 160 - 4} q70 22 140 0" stroke="#f1dfc4" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M345 ${470 - 160 + 6} q55 14 110 0" stroke="#f1dfc4" stroke-width="7" fill="none" stroke-linecap="round"/>` })),
  "iced-latte": wrap("#cfe3df", "#6fa39a", glass({ liquid: "#c99763", top: 210 })),
  "cold-brew": wrap("#c7d6dc", "#4f6f7d", glass({ liquid: "#34190c", top: 200, straw: "#e0a339" })),
  "espresso-tonic": wrap("#e8e3c9", "#8fa66c", glass({ liquid: "#d9b67f", top: 215, straw: "#4d7a3a", garnish: `<path d="M470 170 q40 -10 64 20 q-34 22 -64 -20z" fill="#e8c33d"/><circle cx="500" cy="182" r="14" fill="#fff6c2"/>` })),
  croissant: wrap("#f3dcb8", "#c88e4f", croissant),
  "cinnamon-roll": wrap("#ead2b9", "#a96e45", roll),
  cheesecake: wrap("#f7e1e2", "#c97b87", cake),
  "banana-bread": wrap("#efe1b8", "#b99244", bread),
  hero: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" role="img">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1d8b5"/><stop offset="1" stop-color="#9a5f34"/></linearGradient>
<radialGradient id="glow" cx="0.5" cy="0.4" r="0.6"><stop offset="0" stop-color="#fff" stop-opacity="0.4"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="900" fill="url(#bg)"/><rect width="1200" height="900" fill="url(#glow)"/>
${bean(260, 770, 20, 1.3)}${bean(350, 820, -30, 1)}${bean(930, 780, 40, 1.4)}${bean(850, 835, -15, 1)}${bean(1040, 820, 25, 1)}
<g transform="translate(0 -90) scale(1.5)">${cup({ w: 300, h: 210, liquid: "#d9ac78", art: leaf("#f8ecd9", 470 - 210 + 8) })}</g>
</svg>`,
  story: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 700" role="img">
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2315"/><stop offset="1" stop-color="#1f120a"/></linearGradient></defs>
<rect width="800" height="700" fill="url(#bg)"/>
<g fill="#f0b45b" opacity=".9"><circle cx="150" cy="120" r="14"/><circle cx="400" cy="90" r="14"/><circle cx="650" cy="120" r="14"/></g>
<g stroke="#f0b45b" stroke-width="3" opacity=".6"><path d="M150 0 v106"/><path d="M400 0 v76"/><path d="M650 0 v106"/></g>
<rect x="90" y="430" width="620" height="40" rx="8" fill="#8a5a36"/><rect x="110" y="470" width="30" height="190" fill="#6d4426"/><rect x="660" y="470" width="30" height="190" fill="#6d4426"/>
<rect x="130" y="250" width="540" height="150" rx="10" fill="#5a3722"/>
<g fill="#c9884a"><rect x="160" y="276" width="60" height="100" rx="6"/><rect x="240" y="276" width="60" height="100" rx="6"/><rect x="320" y="276" width="60" height="100" rx="6"/><rect x="400" y="276" width="60" height="100" rx="6"/><rect x="480" y="276" width="60" height="100" rx="6"/><rect x="560" y="276" width="80" height="100" rx="6"/></g>
<rect x="250" y="360" width="300" height="70" rx="12" fill="#e4d2b4"/><rect x="480" y="330" width="50" height="40" rx="8" fill="#b53f2a"/>
</svg>`,
};
for (const [name, svg] of Object.entries(files)) writeFileSync(`public/images/${name}.svg`, svg);
console.log("generated", Object.keys(files).length, "images");
