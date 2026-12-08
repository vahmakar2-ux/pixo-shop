// Генерирует демонстрационные SVG-иллюстрации товаров в public/products.
// Запуск: node scripts/generate-images.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "public", "products");
mkdirSync(out, { recursive: true });

const wrap = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
<defs>
  <radialGradient id="shine" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="12"/></filter>
</defs>
<ellipse cx="300" cy="530" rx="190" ry="26" fill="#000" opacity=".12" filter="url(#soft)"/>
${body}
</svg>`;

const shade = (hex, amt) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, Math.round(v + amt)));
  const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

// цепочка «шарнирных» сегментов вдоль кривой Безье
function chain(p0, p1, p2, n, r0, r1, color) {
  let s = "";
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0];
    const y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1];
    const r = r0 + (r1 - r0) * t;
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${color}" stroke="${shade(color, -45)}" stroke-width="3"/>`;
    s += `<circle cx="${(x - r * 0.3).toFixed(1)}" cy="${(y - r * 0.35).toFixed(1)}" r="${(r * 0.3).toFixed(1)}" fill="#fff" opacity=".25"/>`;
  }
  return s;
}

const eye = (x, y, r = 22) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#111" stroke-width="3"/><circle cx="${x + r * 0.2}" cy="${y + r * 0.1}" r="${r * 0.5}" fill="#111"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.1}" r="${r * 0.15}" fill="#fff"/>`;

const octopus = (c) => {
  const legs = [
    [[250, 330], [140, 360], [90, 300]],
    [[260, 345], [170, 430], [120, 450]],
    [[280, 350], [240, 450], [200, 500]],
    [[300, 352], [300, 450], [280, 510]],
    [[320, 350], [360, 450], [400, 500]],
    [[340, 345], [430, 430], [480, 450]],
    [[350, 330], [460, 360], [510, 300]],
    [[300, 340], [330, 420], [330, 470]],
  ];
  return wrap(
    legs.map(([a, b, d]) => chain(a, b, d, 11, 24, 12, c)).join("") +
      `<ellipse cx="300" cy="230" rx="120" ry="135" fill="${c}" stroke="${shade(c, -45)}" stroke-width="4"/>
       <ellipse cx="300" cy="230" rx="120" ry="135" fill="url(#shine)"/>
       ${eye(255, 270, 26)}${eye(345, 270, 26)}
       <path d="M280 320 q20 16 40 0" fill="none" stroke="#111" stroke-width="5" stroke-linecap="round"/>`
  );
};

const dragon = (c) =>
  wrap(
    `<path d="M250 320 C220 240 170 170 120 140 C170 150 190 190 205 205 C215 160 230 140 250 120 C255 170 265 210 300 300 Z" fill="${shade(c, 45)}" stroke="${shade(c, -45)}" stroke-width="5" stroke-linejoin="round"/>
     <path d="M310 320 C340 240 360 170 400 120 C405 160 400 190 395 210 C420 185 450 170 480 165 C430 210 380 260 350 330 Z" fill="${shade(c, 45)}" stroke="${shade(c, -45)}" stroke-width="5" stroke-linejoin="round"/>
     ${[[210, 370], [300, 370], [380, 380]].map(([x, y]) => `<rect x="${x - 16}" y="${y}" width="32" height="105" rx="16" fill="${c}" stroke="${shade(c, -45)}" stroke-width="4"/><path d="M${x - 28} ${y + 108} h56 l-10 -16 h-36z" fill="${shade(c, -30)}"/>`).join("")}
     ${chain([70, 480], [170, 330], [330, 345], 15, 16, 42, c)}
     ${chain([330, 345], [410, 340], [430, 280], 5, 40, 34, c)}
     <ellipse cx="455" cy="230" rx="72" ry="58" fill="${c}" stroke="${shade(c, -45)}" stroke-width="4"/>
     <ellipse cx="455" cy="230" rx="72" ry="58" fill="url(#shine)"/>
     <path d="M415 185 l-25 -55 l50 40z M470 176 l15 -58 l20 62z" fill="${shade(c, -25)}"/>
     <ellipse cx="515" cy="252" rx="38" ry="28" fill="${shade(c, 15)}" stroke="${shade(c, -45)}" stroke-width="4"/>
     <circle cx="525" cy="244" r="5" fill="#111"/><circle cx="537" cy="256" r="5" fill="#111"/>
     ${eye(450, 218, 19)}`
  );

const mystery = () =>
  wrap(
    `<path d="M170 210 L300 150 L430 210 L430 440 L300 500 L170 440 Z" fill="#14161c"/>
     <path d="M300 150 L430 210 L430 440 L300 500 Z" fill="#000"/>
     <path d="M170 210 L300 270 L430 210" fill="none" stroke="#2b2f3a" stroke-width="6"/>
     <path d="M300 270 V500" stroke="#2b2f3a" stroke-width="6"/>
     <rect x="282" y="150" width="36" height="350" fill="#3078F5" opacity=".9" transform="skewY(0)"/>
     <path d="M300 150 c-60 -70 -120 -20 -70 20 c30 20 60 0 70 -20 c10 20 40 40 70 20 c50 -40 -10 -90 -70 -20z" fill="#3078F5" stroke="#1d5fd6" stroke-width="5"/>
     <text x="236" y="420" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="170" fill="#fff">?</text>`
  );

const catAstro = () =>
  wrap(
    `<rect x="215" y="330" width="170" height="160" rx="60" fill="#f2f4f8" stroke="#9aa3b5" stroke-width="5"/>
     <rect x="250" y="370" width="100" height="60" rx="14" fill="#3078F5"/>
     <circle cx="275" cy="400" r="9" fill="#ffd34d"/><circle cx="305" cy="400" r="9" fill="#ff5a5a"/><circle cx="330" cy="400" r="9" fill="#5be08a"/>
     <rect x="170" y="350" width="55" height="110" rx="27" fill="#f2f4f8" stroke="#9aa3b5" stroke-width="5"/>
     <rect x="375" y="350" width="55" height="110" rx="27" fill="#f2f4f8" stroke="#9aa3b5" stroke-width="5"/>
     <circle cx="300" cy="230" r="140" fill="#cfe2ff" stroke="#9aa3b5" stroke-width="8"/>
     <path d="M215 200 l10 -70 l50 45z M385 200 l-10 -70 l-50 45z" fill="#ff9f43" stroke="#c46a17" stroke-width="4"/>
     <ellipse cx="300" cy="240" rx="100" ry="85" fill="#ff9f43" stroke="#c46a17" stroke-width="4"/>
     <path d="M250 190 q10 -20 20 0 M330 190 q10 -20 20 0" stroke="#c46a17" stroke-width="6" fill="none"/>
     ${eye(262, 235, 20)}${eye(338, 235, 20)}
     <path d="M292 268 h16 l-8 10z" fill="#ff5a8a"/>
     <path d="M300 278 q-12 16 -26 6 M300 278 q12 16 26 6" stroke="#5a2e0c" stroke-width="4" fill="none" stroke-linecap="round"/>
     <circle cx="300" cy="230" r="140" fill="url(#shine)"/>
     <path d="M200 150 a120 120 0 0 1 80 -50" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>`
  );

const vase = (c) =>
  wrap(
    `<path d="M220 110 h160 c-10 60 70 120 60 230 c-8 90 -60 150 -140 150 c-80 0 -132 -60 -140 -150 c-10 -110 70 -170 60 -230z" fill="${c}" stroke="${shade(c, -50)}" stroke-width="5"/>
     ${Array.from({ length: 12 }, (_, i) => { const y = 140 + i * 30; return `<path d="M${200 - Math.sin(i / 2) * 30} ${y} q100 ${i % 2 ? 18 : -18} 200 0" stroke="${shade(c, -30)}" stroke-width="4" fill="none" opacity=".7" transform="translate(${Math.sin(i / 2) * 30} 0)"/>`; }).join("")}
     <path d="M220 110 h160 c-10 60 70 120 60 230 c-8 90 -60 150 -140 150 c-80 0 -132 -60 -140 -150 c-10 -110 70 -170 60 -230z" fill="url(#shine)"/>
     <ellipse cx="300" cy="110" rx="80" ry="14" fill="${shade(c, -60)}"/>
     <path d="M300 110 q-30 -60 -80 -70 M300 110 q20 -70 70 -80 M300 110 q0 -50 10 -80" stroke="#3b9a4d" stroke-width="7" fill="none" stroke-linecap="round"/>
     <circle cx="220" cy="40" r="22" fill="#ffd34d"/><circle cx="370" cy="30" r="22" fill="#ff7aa8"/><circle cx="310" cy="28" r="18" fill="#fff" stroke="#ddd" stroke-width="3"/>`
  );

const hedgehog = () =>
  wrap(
    `${Array.from({ length: 15 }, (_, i) => { const a = Math.PI + (i / 14) * Math.PI; const x = 300 + Math.cos(a) * 150, y = 300 + Math.sin(a) * 110; const x2 = 300 + Math.cos(a) * 200, y2 = 300 + Math.sin(a) * 210; return `<path d="M${x - 18} ${y} L${x2} ${y2} L${x + 18} ${y}z" fill="#3a8a4a" stroke="#256b34" stroke-width="3"/>`; }).join("")}
     <path d="M130 300 h340 l-40 190 h-260z" fill="#f4e6d4" stroke="#b9987a" stroke-width="5"/>
     <path d="M130 300 h340 v30 h-340z" fill="#e8d3b9" stroke="#b9987a" stroke-width="5"/>
     ${eye(250, 380, 20)}${eye(350, 380, 20)}
     <ellipse cx="300" cy="420" rx="16" ry="12" fill="#2a2a2a"/>
     <ellipse cx="225" cy="425" rx="20" ry="11" fill="#ffb1c4"/><ellipse cx="375" cy="425" rx="20" ry="11" fill="#ffb1c4"/>
     <circle cx="300" cy="140" r="26" fill="#ff7aa8"/><circle cx="300" cy="140" r="10" fill="#ffd34d"/>`
  );

const moon = () =>
  wrap(
    `<circle cx="300" cy="250" r="230" fill="#ffe9a8" opacity=".35" filter="url(#soft)"/>
     <rect x="285" y="400" width="30" height="80" fill="#c9a26b"/>
     <ellipse cx="300" cy="490" rx="110" ry="26" fill="#a07a48"/>
     <rect x="190" y="470" width="220" height="22" rx="11" fill="#b88b55"/>
     <circle cx="300" cy="250" r="170" fill="#fff3d1" stroke="#e6cf91" stroke-width="5"/>
     <circle cx="240" cy="200" r="36" fill="#f3e2b3"/><circle cx="360" cy="300" r="48" fill="#f3e2b3"/><circle cx="330" cy="170" r="20" fill="#f3e2b3"/><circle cx="230" cy="320" r="22" fill="#f3e2b3"/>
     <circle cx="300" cy="250" r="170" fill="url(#shine)"/>`
  );

const star = (c) =>
  wrap(
    `<circle cx="300" cy="95" r="42" fill="none" stroke="#b8bfcc" stroke-width="14"/>
     <rect x="290" y="130" width="20" height="50" rx="8" fill="#b8bfcc"/>
     <path d="M300 170 L345 275 L460 285 L372 360 L400 475 L300 415 L200 475 L228 360 L140 285 L255 275 Z" fill="${c}" stroke="${shade(c, -50)}" stroke-width="6" stroke-linejoin="round"/>
     <path d="M300 170 L345 275 L460 285 L372 360 L400 475 L300 415 L200 475 L228 360 L140 285 L255 275 Z" fill="url(#shine)"/>
     ${eye(268, 320, 16)}${eye(332, 320, 16)}
     <path d="M285 360 q15 14 30 0" stroke="#111" stroke-width="5" fill="none" stroke-linecap="round"/>`
  );

const heart = (c) =>
  wrap(
    `<circle cx="300" cy="95" r="42" fill="none" stroke="#b8bfcc" stroke-width="14"/>
     <rect x="290" y="130" width="20" height="50" rx="8" fill="#b8bfcc"/>
     <path d="M300 470 C120 360 110 240 180 200 C240 165 290 200 300 230 C310 200 360 165 420 200 C490 240 480 360 300 470Z" fill="${c}" stroke="${shade(c, -50)}" stroke-width="6"/>
     <path d="M300 470 C120 360 110 240 180 200 C240 165 290 200 300 230 C310 200 360 165 420 200 C490 240 480 360 300 470Z" fill="url(#shine)"/>
     ${eye(260, 300, 16)}${eye(340, 300, 16)}
     <path d="M285 340 q15 14 30 0" stroke="#111" stroke-width="5" fill="none" stroke-linecap="round"/>`
  );

const robot = () =>
  wrap(
    `<line x1="300" y1="70" x2="300" y2="130" stroke="#5a6478" stroke-width="8"/><circle cx="300" cy="62" r="16" fill="#ff5a5a"/>
     <rect x="190" y="125" width="220" height="160" rx="40" fill="#e9edf5" stroke="#5a6478" stroke-width="6"/>
     <rect x="215" y="155" width="170" height="95" rx="26" fill="#1c2333"/>
     <circle cx="260" cy="200" r="20" fill="#4de1ff"/><circle cx="340" cy="200" r="20" fill="#4de1ff"/>
     <path d="M275 230 q25 14 50 0" stroke="#4de1ff" stroke-width="6" fill="none" stroke-linecap="round"/>
     <rect x="210" y="300" width="180" height="150" rx="30" fill="#3078F5" stroke="#1d4fb0" stroke-width="6"/>
     <rect x="245" y="330" width="110" height="50" rx="12" fill="#e9edf5"/>
     <circle cx="270" cy="355" r="9" fill="#ffd34d"/><circle cx="300" cy="355" r="9" fill="#5be08a"/><circle cx="330" cy="355" r="9" fill="#ff5a5a"/>
     <rect x="140" y="310" width="55" height="120" rx="27" fill="#e9edf5" stroke="#5a6478" stroke-width="6"/>
     <rect x="405" y="310" width="55" height="120" rx="27" fill="#e9edf5" stroke="#5a6478" stroke-width="6"/>
     <rect x="235" y="450" width="50" height="60" rx="14" fill="#5a6478"/><rect x="315" y="450" width="50" height="60" rx="14" fill="#5a6478"/>
     <rect x="190" y="125" width="220" height="160" rx="40" fill="url(#shine)"/>`
  );

const dino = (c) =>
  wrap(
    `<path d="M140 420 C60 430 40 380 90 370 C150 360 180 360 220 330 Z" fill="${c}" stroke="${shade(c, -50)}" stroke-width="5"/>
     ${[0, 1, 2, 3, 4].map((i) => `<path d="M${220 + i * 38} ${300 - Math.sin(i / 1.3) * 30} l20 -40 l20 40z" fill="#ffd34d" stroke="#c9a21f" stroke-width="3"/>`).join("")}
     <ellipse cx="300" cy="370" rx="130" ry="95" fill="${c}" stroke="${shade(c, -50)}" stroke-width="5"/>
     <ellipse cx="310" cy="395" rx="75" ry="55" fill="${shade(c, 50)}"/>
     <rect x="220" y="430" width="50" height="80" rx="20" fill="${c}" stroke="${shade(c, -50)}" stroke-width="5"/>
     <rect x="330" y="430" width="50" height="80" rx="20" fill="${c}" stroke="${shade(c, -50)}" stroke-width="5"/>
     <path d="M360 300 C370 200 400 150 460 150 C530 150 545 220 510 250 C480 275 430 260 420 330 Z" fill="${c}" stroke="${shade(c, -50)}" stroke-width="5"/>
     ${eye(465, 195, 18)}
     <path d="M480 240 q20 0 32 -14" stroke="#111" stroke-width="5" fill="none" stroke-linecap="round"/>
     <path d="M395 330 l30 10 M400 350 l28 14" stroke="${shade(c, -50)}" stroke-width="10" stroke-linecap="round"/>
     <ellipse cx="300" cy="370" rx="130" ry="95" fill="url(#shine)"/>`
  );

const cube = () => {
  const cols = { top: ["#ffd34d", "#fff", "#ff5a5a"], left: ["#3078F5", "#5be08a", "#ff9f43"], right: ["#ff5a5a", "#3078F5", "#ffd34d"] };
  let s = "";
  const S = 70;
  // изометрическая проекция
  const iso = (x, y, z) => [300 + (x - y) * S * 0.87, 260 + (x + y) * S * 0.5 - z * S];
  const poly = (pts, fill) => `<polygon points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ")}" fill="${fill}" stroke="#1c2333" stroke-width="6" stroke-linejoin="round"/>`;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    s += poly([iso(i - 1.5, j - 1.5, 1.5), iso(i - 0.5, j - 1.5, 1.5), iso(i - 0.5, j - 0.5, 1.5), iso(i - 1.5, j - 0.5, 1.5)], cols.top[(i + j * 2) % 3]);
    s += poly([iso(i - 1.5, 1.5, 1.5 - j), iso(i - 0.5, 1.5, 1.5 - j), iso(i - 0.5, 1.5, 0.5 - j), iso(i - 1.5, 1.5, 0.5 - j)], cols.left[(i + j) % 3]);
    s += poly([iso(1.5, i - 1.5, 1.5 - j), iso(1.5, i - 0.5, 1.5 - j), iso(1.5, i - 0.5, 0.5 - j), iso(1.5, i - 1.5, 0.5 - j)], cols.right[(i * 2 + j) % 3]);
  }
  return wrap(`<g transform="translate(0 70)">${s}</g>`);
};

const owl = (c) =>
  wrap(
    `<rect x="140" y="470" width="320" height="30" rx="15" fill="#8a5a33"/>
     <path d="M300 110 C420 110 450 230 440 330 C430 440 370 480 300 480 C230 480 170 440 160 330 C150 230 180 110 300 110Z" fill="${c}" stroke="${shade(c, -50)}" stroke-width="5"/>
     <path d="M190 150 l-10 -60 l60 40z M410 150 l10 -60 l-60 40z" fill="${shade(c, -30)}"/>
     <ellipse cx="300" cy="380" rx="90" ry="85" fill="${shade(c, 60)}"/>
     ${[0, 1, 2].map((r) => [0, 1, 2].map((k) => `<path d="M${255 + k * 30 + (r % 2) * 15} ${340 + r * 28} q12 14 24 0" stroke="${shade(c, -10)}" stroke-width="4" fill="none"/>`).join("")).join("")}
     <circle cx="245" cy="230" r="55" fill="#fff" stroke="${shade(c, -50)}" stroke-width="5"/><circle cx="355" cy="230" r="55" fill="#fff" stroke="${shade(c, -50)}" stroke-width="5"/>
     <circle cx="252" cy="235" r="26" fill="#111"/><circle cx="348" cy="235" r="26" fill="#111"/>
     <circle cx="260" cy="225" r="8" fill="#fff"/><circle cx="356" cy="225" r="8" fill="#fff"/>
     <path d="M285 270 h30 l-15 30z" fill="#ffb43d" stroke="#c98314" stroke-width="3"/>
     <path d="M230 470 v-20 M250 470 v-20 M350 470 v-20 M370 470 v-20" stroke="#ffb43d" stroke-width="10" stroke-linecap="round"/>
     <path d="M300 110 C420 110 450 230 440 330 C430 440 370 480 300 480 C230 480 170 440 160 330 C150 230 180 110 300 110Z" fill="url(#shine)"/>`
  );

const files = {
  "mystery.svg": mystery(),
  "octopus-red.svg": octopus("#ef2b2b"),
  "octopus-blue.svg": octopus("#3078F5"),
  "octopus-yellow.svg": octopus("#ffc531"),
  "dragon-blue.svg": dragon("#2f6ef0"),
  "dragon-green.svg": dragon("#36b25b"),
  "cat-astronaut.svg": catAstro(),
  "vase-wave.svg": vase("#ffffff"),
  "vase-wave-pink.svg": vase("#ffb1c4"),
  "planter-hedgehog.svg": hedgehog(),
  "lamp-moon.svg": moon(),
  "keychain-star.svg": star("#ffc531"),
  "keychain-heart.svg": heart("#ff4f7b"),
  "robot.svg": robot(),
  "dino.svg": dino("#5bc96b"),
  "dino-purple.svg": dino("#9b6bff"),
  "cube-puzzle.svg": cube(),
  "owl.svg": owl("#a0714a"),
};

for (const [name, svg] of Object.entries(files)) writeFileSync(join(out, name), svg);
console.log(`Создано ${Object.keys(files).length} изображений в public/products`);
