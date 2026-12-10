// Cadrans façon tableau de bord automobile (habillage « Mustang » de la brique Système).
// Tout est dessiné en SVG : lunette chromée, graduations rétroéclairées, zone rouge, aiguille.
import { el } from "../util.js";

const NS = "http://www.w3.org/2000/svg";
const svg = (tag, attrs = {}, ...kids) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...kids);
  return e;
};

let seq = 0;
const clamp01 = (x) => Math.max(0, Math.min(1, Number.isFinite(x) ? x : 0));
const C = 100; // centre du cadran (viewBox 200 × 200)

/** Point à l'angle `a` (degrés, 0 = midi, sens horaire) et au rayon `r`. */
const pt = (a, r) => {
  const t = (a * Math.PI) / 180;
  return [C + r * Math.sin(t), C - r * Math.cos(t)];
};
const f = (n) => n.toFixed(2);
const arc = (a0, a1, r) => {
  const [x0, y0] = pt(a0, r);
  const [x1, y1] = pt(a1, r);
  return `M${f(x0)},${f(y0)} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${f(x1)},${f(y1)}`;
};

/**
 * Un cadran.
 * - `big` : grand compteur (240°) ou petit cadran (180°, demi-cercle haut) ;
 * - `ticks` : libellés des graduations principales, répartis régulièrement ;
 * - `minor` : graduations secondaires entre deux principales ;
 * - `red` : début de la zone rouge (0–1), ou `redLow` : zone rouge en bas d'échelle (carburant) ;
 * - `caption` : légende peinte sur le cadran ; `second` : seconde aiguille (fantôme).
 */
export function dial({ big = false, ticks = [], minor = 4, red = null, redLow = null, caption = "", label = "", second = false }) {
  const id = `gz${++seq}`;
  const a0 = big ? -120 : -90;
  const a1 = big ? 120 : 90;
  const span = a1 - a0;
  const ang = (x) => a0 + clamp01(x) * span;

  const defs = svg(
    "defs",
    {},
    svg("radialGradient", { id: `${id}f`, cx: "50%", cy: "42%", r: "62%" },
      svg("stop", { offset: "0", "stop-color": "#2b2d31" }),
      svg("stop", { offset: ".72", "stop-color": "#0d0e10" }),
      svg("stop", { offset: "1", "stop-color": "#030303" })),
    svg("linearGradient", { id: `${id}b`, x1: "0", y1: "0", x2: "0.35", y2: "1" },
      svg("stop", { offset: "0", "stop-color": "#f6f7f9" }),
      svg("stop", { offset: ".28", "stop-color": "#7c8088" }),
      svg("stop", { offset: ".5", "stop-color": "#e3e5e8" }),
      svg("stop", { offset: ".75", "stop-color": "#3b3e44" }),
      svg("stop", { offset: "1", "stop-color": "#b9bcc2" })),
    svg("linearGradient", { id: `${id}g`, x1: "0", y1: "0", x2: "0", y2: "1" },
      svg("stop", { offset: "0", "stop-color": "#fff", "stop-opacity": ".16" }),
      svg("stop", { offset: "1", "stop-color": "#fff", "stop-opacity": "0" })),
    svg("radialGradient", { id: `${id}h`, cx: "40%", cy: "35%", r: "70%" },
      svg("stop", { offset: "0", "stop-color": "#f4f5f7" }),
      svg("stop", { offset: ".55", "stop-color": "#6d7179" }),
      svg("stop", { offset: "1", "stop-color": "#1d1f23" })),
  );

  const s = svg("svg", { class: "g-svg", viewBox: "0 0 200 200" }, defs);
  // Lunette chromée, puis fond du cadran.
  s.append(svg("circle", { cx: C, cy: C, r: 98, fill: `url(#${id}b)` }));
  s.append(svg("circle", { cx: C, cy: C, r: 92, fill: "#050505" }));
  s.append(svg("circle", { cx: C, cy: C, r: 90.5, fill: `url(#${id}f)` }));
  // Liseré lumineux (couleur d'ambiance).
  s.append(svg("path", { class: "g-halo", d: arc(a0, a1, 84) }));

  // Zones rouges.
  const R = 76;
  if (red != null) s.append(svg("path", { class: "g-red", d: arc(ang(red), a1, R - 3) }));
  if (redLow != null) s.append(svg("path", { class: "g-red", d: arc(a0, ang(redLow), R - 3) }));

  // Graduations et chiffres.
  const n = Math.max(1, ticks.length - 1);
  const steps = n * (minor + 1);
  for (let i = 0; i <= steps; i++) {
    const x = i / steps;
    const major = i % (minor + 1) === 0;
    const half = !major && minor % 2 === 1 && i % (minor + 1) === (minor + 1) / 2;
    const [ox, oy] = pt(ang(x), R + 4);
    const [ix, iy] = pt(ang(x), R + 4 - (major ? 13 : half ? 9 : 6));
    const hot = (red != null && x >= red - 1e-6) || (redLow != null && x <= redLow + 1e-6);
    s.append(svg("line", { class: `g-tick${major ? " major" : ""}${hot ? " hot" : ""}`, x1: f(ox), y1: f(oy), x2: f(ix), y2: f(iy) }));
    if (major) {
      const t = ticks[i / (minor + 1)];
      if (t === "" || t == null) continue;
      const [tx, ty] = pt(ang(x), R - (big ? 21 : 20));
      s.append(svg("text", { class: `g-num${hot ? " hot" : ""}${big ? "" : " small"}`, x: f(tx), y: f(ty) }, String(t)));
    }
  }

  // Légendes peintes sur le cadran.
  if (caption) s.append(svg("text", { class: "g-cap", x: C, y: big ? 66 : 80 }, caption));
  if (label) s.append(svg("text", { class: "g-label", x: C, y: big ? 158 : 142 }, label));
  // Afficheur numérique (grands compteurs).
  let lcd = null;
  if (big) {
    s.append(svg("rect", { class: "g-lcd-bg", x: 62, y: 120, width: 76, height: 22, rx: 3 }));
    lcd = svg("text", { class: "g-lcd", x: C, y: 136 });
    s.append(lcd);
  } else {
    lcd = svg("text", { class: "g-lcd small", x: C, y: 124 });
    s.append(lcd);
  }

  // Aiguilles.
  const needle = (cls) =>
    svg("g", { class: cls, style: `transform: rotate(${a0}deg)` },
      svg("path", { d: `M${C - 3.2},${C + 16} L${C - 1.1},${C - R + 2} L${C + 1.1},${C - R + 2} L${C + 3.2},${C + 16} Z` }));
  const ghost = second ? needle("g-needle ghost") : null;
  const main = needle("g-needle");
  if (ghost) s.append(ghost);
  s.append(main);
  s.append(svg("circle", { cx: C, cy: C, r: big ? 11 : 9, fill: `url(#${id}h)` }));
  s.append(svg("circle", { cx: C, cy: C, r: big ? 5 : 4, fill: "#0a0a0a" }));
  // Reflet du verre.
  s.append(svg("path", { d: "M18,92 A84,84 0 0 1 182,92 Q100,60 18,92 Z", fill: `url(#${id}g)`, "pointer-events": "none" }));

  const turn = (g, x) => (g.style.transform = `rotate(${ang(x)}deg)`);
  return {
    svg: s,
    set(x, text = "") {
      turn(main, x);
      lcd.textContent = text;
      s.classList.toggle("alarm", (red != null && x >= red) || (redLow != null && x <= redLow));
    },
    setSecond(x) {
      if (ghost) turn(ghost, x);
    },
  };
}

/**
 * Jauge de la brique Système : un cadran et, en dessous, le nom réel de la mesure
 * (le cadran porte la légende « automobile »). Même interface que les barres et anneaux.
 */
export function gauge(spec, name) {
  const d = dial(spec);
  const info = el("span", { class: "g-info" });
  const node = el("div", { class: `g-dial${spec.big ? " big" : ""}` }, d.svg, el("div", { class: "g-foot" }, el("span", { class: "m-label" }, name), info));
  return {
    node,
    // `x` : position de l'aiguille (0–1) ; `lcd` : afficheur du cadran ; `text` : détail sous le cadran.
    set(x, lcd, text = "") {
      d.set(x, lcd);
      info.textContent = text;
    },
    setSecond: d.setSecond,
  };
}

/** Rampe de témoins façon « shift lights » : une diode par cœur, verte → orange → rouge. */
export function shiftLights(count) {
  const leds = Array.from({ length: count }, () => el("span", { class: "sl-led" }));
  const node = el("div", { class: "shift-lights" }, ...leds);
  return {
    node,
    set(values) {
      leds.forEach((l, i) => {
        const v = values[i] ?? 0;
        l.dataset.lvl = v >= 85 ? "3" : v >= 60 ? "2" : v >= 15 ? "1" : "0";
      });
    },
  };
}

/** Compteur kilométrique à rouleaux (temps de fonctionnement, processus…). */
export function odometer(label) {
  const drums = el("span", { class: "odo-drums" });
  const node = el("div", { class: "odo" }, el("span", { class: "odo-k" }, label), drums);
  let last = "";
  return {
    node,
    set(text) {
      if (text === last) return;
      last = text;
      drums.replaceChildren(...[...text].map((ch) => (ch === " " ? el("span", { class: "odo-gap" }) : el("span", { class: /\d/.test(ch) ? "odo-d" : "odo-u" }, ch))));
    },
  };
}

// --- échelles ---------------------------------------------------------------

/** Débit réseau sur une échelle logarithmique de 100 o/s à 1 Go/s, comme un compteur de vitesse. */
export const NET_TICKS = ["0", "1k", "10k", "100k", "1M", "10M", "100M", "1G"];
export const netPos = (bytes) => clamp01((Math.log10(Math.max(100, bytes)) - 2) / 7);

/** Températures : 30 °C (C) à 100 °C (H). */
export const tempPos = (t) => (t == null ? 0 : clamp01((t - 30) / 70));
