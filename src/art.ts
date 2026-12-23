/* ============================================================
   art.ts — drawings for items that have no fitting emoji.
   Each one is the inside of a 64 x 64 SVG, keyed by item name.
   ============================================================ */

import type { WasteItem } from "./data";

const jar = (inside: string): string => `
  <path d="M17 20q-5 3-5 9v24q0 7 7 7h26q7 0 7-7V29q0-6-5-9z" fill="#d6eef5" stroke="#5d8ea1" stroke-width="2"/>
  ${inside}
  <rect x="15" y="7" width="34" height="12" rx="3" fill="#e0a72e" stroke="#9a6d12" stroke-width="2"/>
  <path d="M21 9v8M27 9v8M33 9v8M39 9v8M45 9v8" stroke="#9a6d12" stroke-width="1.5"/>
  <path d="M18 30v20" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;

const bottle = (inside: string, cap: string): string => `
  <path d="M26 13h12v5q0 4 5 8 4 3 4 8v21q0 6-6 6H23q-6 0-6-6V34q0-5 4-8 5-4 5-8z" fill="#cfeaf7" stroke="#4a8bab" stroke-width="2"/>
  ${inside}
  <rect x="25" y="4" width="14" height="9" rx="2" fill="${cap}"/>`;

const pizzaBox = (lid: string, base: string): string => `
  <path d="M8 34 14 6h36l6 28z" fill="#e2bd86" stroke="#94683a" stroke-width="2" stroke-linejoin="round"/>
  ${lid}
  <path d="M5 34h54l-4 22H9z" fill="#d3a769" stroke="#94683a" stroke-width="2" stroke-linejoin="round"/>
  ${base}`;

const ART: Record<string, string> = {
  Eggshells: `
    <path d="M9 34q0 23 23 24 23-1 23-24l-7 5-6-7-7 7-6-7-7 7-6-6z" fill="#f6e3cb" stroke="#b08a5e" stroke-width="2" stroke-linejoin="round"/>
    <path d="M15 27Q19 7 33 6q14 1 18 19l-7-4-5 6-7-6-6 6-5-5z" fill="#fdf2e3" stroke="#b08a5e" stroke-width="2" stroke-linejoin="round"/>
    <path d="M17 45q3 7 10 9" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>`,
  "Coffee Grounds": `
    <path d="M6 54q3-20 17-24 9-9 18 0 14 4 17 24z" fill="#4b2e1c" stroke="#2d1a0e" stroke-width="2" stroke-linejoin="round"/>
    <path d="M17 44l3-2M27 37l3 1M38 40l3-2M46 47l3 1M31 48l3-2M22 50l2 1M41 51l2-1" stroke="#a67850" stroke-width="3" stroke-linecap="round"/>
    <g fill="#7a4a2a" stroke="#2d1a0e" stroke-width="1.5"><ellipse cx="20" cy="18" rx="8" ry="5.5" transform="rotate(-30 20 18)"/><ellipse cx="42" cy="15" rx="8" ry="5.5" transform="rotate(25 42 15)"/></g>
    <path d="M14 21q6-1 12-7M35 12q6 5 14 6" stroke="#2d1a0e" stroke-width="1.5" fill="none"/>`,
  "Tea Bags": `
    <path d="M32 26Q34 8 50 12" stroke="#8a8f98" stroke-width="2" fill="none"/>
    <rect x="45" y="5" width="14" height="14" rx="2" fill="#2f8c4f" stroke="#1d5c33" stroke-width="2"/>
    <path d="M49 12q3-4 6 0-3 4-6 0" fill="#fff"/>
    <path d="M20 27h24l8 10v18q0 4-4 4H16q-4 0-4-4V37z" fill="#f7efe0" stroke="#b79b6b" stroke-width="2" stroke-linejoin="round"/>
    <path d="M17 42h30v9q0 3-3 3H20q-3 0-3-3z" fill="#8a5a33"/>
    <path d="M22 47h2M29 50h2M36 46h2M41 50h2" stroke="#5a3719" stroke-width="2.5" stroke-linecap="round"/>`,
  "Plastic Bottle": bottle(
    `<rect x="17" y="37" width="30" height="13" fill="#2f86c9"/><path d="M23 44q4-5 9 0t9 0" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M23 31v2M23 54v2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    "#2f86c9",
  ),
  "Oily Bottle": bottle(
    `<path d="M18 43q7-4 14 0t14 0v12q0 5-5 5H23q-5 0-5-5z" fill="#d79a16"/><path d="M23 31q3 5 0 9-3-4 0-9M40 29q4 6 0 10-4-4 0-10" fill="#d79a16"/><path d="M44 5q5 3 5 10-3 3-5 0z" fill="#b87d0a"/>`,
    "#8a5a12",
  ),
  "Glass Jar": jar(
    `<path d="M46 32v18" stroke="#a9d3e0" stroke-width="3" stroke-linecap="round"/>`,
  ),
  "Dirty Sauce Jar": jar(
    `<path d="M13 42q7-7 12 0 5 5 11-2 7-6 15 1v12q0 6-6 6H19q-6 0-6-6z" fill="#c8341f"/><path d="M24 24q4 7 1 12-5-4-1-12M41 23q5 8 1 14-5-5-1-14" fill="#c8341f"/><path d="M22 51h4M33 48h5M42 53h3" stroke="#7d1a0c" stroke-width="3" stroke-linecap="round"/>`,
  ),
  "Aluminium Can": `
    <path d="M17 11 14 16v34l4 8h28l4-8V16l-3-5z" fill="#e2463a" stroke="#8f1f17" stroke-width="2" stroke-linejoin="round"/>
    <path d="M14 16h36M14 50h36l-4 8H18z" fill="#c9d1d8" stroke="#77828c" stroke-width="2" stroke-linejoin="round"/>
    <ellipse cx="32" cy="11" rx="15" ry="5" fill="#dfe5ea" stroke="#77828c" stroke-width="2"/>
    <ellipse cx="33" cy="10.500" rx="5" ry="2" fill="#77828c"/>
    <path d="M14 38q18-20 36-12v8q-18-6-36 12z" fill="#fff"/>`,
  "Clean Pizza Box": pizzaBox(
    `<path d="M32 11l4 7h8l-6 5 2 7-8-4-8 4 2-7-6-5h8z" fill="#fff" opacity=".85"/>`,
    `<path d="M19 45h26" stroke="#94683a" stroke-width="2.500" stroke-linecap="round"/>`,
  ),
  "Pizza Box": pizzaBox(
    `<g fill="#9a6420" opacity=".75"><circle cx="25" cy="17" r="6"/><circle cx="41" cy="24" r="7"/><circle cx="22" cy="28" r="3"/></g>`,
    `<path d="M21 38h24L33 56z" fill="#f4c542" stroke="#b9791a" stroke-width="2" stroke-linejoin="round"/><path d="M19 38h28" stroke="#b9791a" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="44" r="2.800" fill="#c8341f"/><circle cx="36" cy="46" r="2.800" fill="#c8341f"/>`,
  ),
  "Paint Can": `
    <path d="M12 22Q32-10 52 22" stroke="#77828c" stroke-width="3" fill="none"/>
    <path d="M12 21v32q0 6 20 6t20-6V21z" fill="#dfe5ea" stroke="#77828c" stroke-width="2"/>
    <ellipse cx="32" cy="21" rx="20" ry="7" fill="#7a3fb0" stroke="#77828c" stroke-width="2"/>
    <path d="M13 24q5 4 7 4v14q0 4 3.500 4t3.500-4V29h5v7q0 3 3 3t3-3v-7q8-1 13-5-2-2-6-3-14 6-26 0-5 1-6 3" fill="#7a3fb0"/>`,
  "Spray Can": `
    <path d="M22 24q0-7 10-7t10 7v31q0 4-4 4H26q-4 0-4-4z" fill="#f28a1c" stroke="#9c5104" stroke-width="2"/>
    <path d="M22 55h20v0q0 4-4 4H26q-4 0-4-4" fill="#77828c"/>
    <rect x="27" y="7" width="10" height="10" rx="2" fill="#4b5563"/>
    <g stroke="#8fa3b5" stroke-width="2.500" stroke-linecap="round"><path d="M22 10H12M22 7 13 3M22 13l-9 4"/></g>
    <path d="M32 29l9 15H23z" fill="#fff" stroke="#1b2733" stroke-width="2" stroke-linejoin="round"/><path d="M32 34v5M32 41.500v.1" stroke="#1b2733" stroke-width="2.500" stroke-linecap="round"/>`,
  "Face Mask": `
    <path d="M12 27Q1 24 4 35q2 9 11 10M52 27q11-3 8 8-2 9-11 10" fill="none" stroke="#8ba6b8" stroke-width="2.500"/>
    <path d="M11 22q21-9 42 0v20q-4 12-21 14-17-2-21-14z" fill="#8fd0e6" stroke="#3f8aa6" stroke-width="2" stroke-linejoin="round"/>
    <path d="M12 30q20-5 40 0M12 37q20-5 40 0M14 44q18-4 36 0" stroke="#3f8aa6" stroke-width="2" fill="none"/>
    <path d="M25 19q7-2 14 0" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>`,
  "Plastic Film": `
    <path d="M14 26q20 5 44-1l-3 31-7-5-7 6-7-6-7 6-6-6-5 4z" fill="#cdeaf7" stroke="#69a6c4" stroke-width="2" stroke-linejoin="round" opacity=".9"/>
    <path d="M24 32q-3 9 0 17M37 32q3 8-1 17M48 32q-2 8 0 14" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>
    <rect x="8" y="10" width="50" height="17" rx="8.500" fill="#e8f6fc" stroke="#69a6c4" stroke-width="2"/>
    <ellipse cx="14" cy="18.500" rx="6" ry="8.500" fill="#cfa36a" stroke="#8a6535" stroke-width="2"/><ellipse cx="14" cy="18.500" rx="2.500" ry="4" fill="#5b3f1c"/>`,
  Styrofoam: `
    <path d="M8 28h48l-5 26q-1 4-5 4H18q-4 0-5-4z" fill="#fafafa" stroke="#97a3af" stroke-width="2" stroke-linejoin="round"/>
    <path d="M8 28 15 8h34l7 20z" fill="#eef1f4" stroke="#97a3af" stroke-width="2" stroke-linejoin="round"/>
    <path d="M26 28v6h12v-6" fill="#dfe4e9" stroke="#97a3af" stroke-width="2"/>
    <g fill="#cbd3da"><circle cx="19" cy="38" r="2"/><circle cx="27" cy="45" r="2"/><circle cx="37" cy="41" r="2"/><circle cx="45" cy="47" r="2"/><circle cx="20" cy="50" r="2"/><circle cx="45" cy="36" r="2"/><circle cx="35" cy="52" r="2"/><circle cx="25" cy="16" r="2"/><circle cx="39" cy="19" r="2"/></g>`,
  "Glass Bottle": `
    <path d="M27 5h10v14q0 5 5 9 4 4 4 9v18q0 5-5 5H23q-5 0-5-5V37q0-5 4-9 5-4 5-9z" fill="#5fae72" stroke="#256b3a" stroke-width="2" stroke-linejoin="round"/>
    <rect x="25" y="4" width="14" height="5" rx="2" fill="#3f8d55" stroke="#256b3a" stroke-width="2"/>
    <rect x="18" y="38" width="28" height="13" fill="#f4ecd4" stroke="#256b3a" stroke-width="1.500"/>
    <path d="M23 32q-1 2-1 4M23 54v2" stroke="#d6f2dc" stroke-width="3" stroke-linecap="round"/>`,
  "Light Bulb": `
    <path d="M22 36V14q0-7 5-7t5 7v18q0 4 0-18 0-7 5-7t5 7v22" fill="none" stroke="#b9c4ce" stroke-width="10" stroke-linecap="round"/>
    <path d="M22 36V14q0-7 5-7t5 7v18q0 4 0-18 0-7 5-7t5 7v22" fill="none" stroke="#fbfdff" stroke-width="6.500" stroke-linecap="round"/>
    <path d="M16 36h32l-3 11H19z" fill="#f1f4f7" stroke="#77828c" stroke-width="2" stroke-linejoin="round"/>
    <path d="M23 47h18v9l-5 4h-8l-5-4z" fill="#a7b0b8" stroke="#5c6670" stroke-width="2" stroke-linejoin="round"/>
    <path d="M23 51h18M23 55h18" stroke="#5c6670" stroke-width="2"/>`,
  "Household Chemicals": `
    <path d="M24 14h16v6q8 4 8 14v21q0 5-5 5H21q-5 0-5-5V34q0-10 8-14z" fill="#2f86c9" stroke="#17507d" stroke-width="2" stroke-linejoin="round"/>
    <rect x="23" y="4" width="18" height="11" rx="2" fill="#e2463a" stroke="#8f1f17" stroke-width="2"/>
    <path d="M27 6v7M32 6v7M37 6v7" stroke="#8f1f17" stroke-width="1.500"/>
    <path d="M32 27l12 12-12 12-12-12z" fill="#fff" stroke="#d3261a" stroke-width="2.500" stroke-linejoin="round"/>
    <path d="M32 33v6M32 43.500v.1" stroke="#1b2733" stroke-width="3" stroke-linecap="round"/>`,
  "Nail Polish": `
    <path d="M25 4h14l2 26H23z" fill="#2b2f38" stroke="#14171c" stroke-width="2" stroke-linejoin="round"/>
    <path d="M28 8l-1 18" stroke="#6d7480" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M22 30h20q9 3 9 14v9q0 7-7 7H20q-7 0-7-7v-9q0-11 9-14z" fill="#e0316f" stroke="#8d1541" stroke-width="2" stroke-linejoin="round"/>
    <path d="M20 39q-2 3-2 10" stroke="#ffb3cd" stroke-width="3.500" stroke-linecap="round" fill="none"/>`,
  "Candy Wrapper": `
    <path d="M18 22 4 12l3 12-4 7 5 5-2 12 13-8z" fill="#f59ac0" stroke="#a42a63" stroke-width="2" stroke-linejoin="round"/>
    <path d="M46 22l14-10-3 12 4 7-5 5 2 12-13-8z" fill="#f59ac0" stroke="#a42a63" stroke-width="2" stroke-linejoin="round"/>
    <path d="M17 21l8 3 6-4 8 4 8-3-2 10 3 9-8-2-7 4-7-4-10 3 3-10z" fill="#e8447f" stroke="#a42a63" stroke-width="2" stroke-linejoin="round"/>
    <path d="M24 27l5 9M34 25l-3 11M43 27l-6 9" stroke="#ffd0e2" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M20 24l1 13M45 25l-1 12" stroke="#a42a63" stroke-width="1.500"/>`,
  "Cigarette Butt": `
    <g transform="rotate(-18 32 36)"><rect x="8" y="29" width="27" height="14" rx="2" fill="#e09a4a" stroke="#8d5417" stroke-width="2"/>
    <path d="M14 33h.1M20 37h.1M26 32h.1M17 40h.1M29 39h.1" stroke="#8d5417" stroke-width="2.500" stroke-linecap="round"/>
    <path d="M35 29h11l4 3-3 3 4 4-5 4H35z" fill="#fbfaf6" stroke="#8a8f98" stroke-width="2" stroke-linejoin="round"/>
    <path d="M46 29l6 1 3 5-2 5-7 3 3-4-3-4 4-3z" fill="#4b4f56" stroke="#25282d" stroke-width="2" stroke-linejoin="round"/>
    </g><g fill="#8a8f98"><circle cx="55" cy="47" r="2"/>
    <circle cx="49" cy="51" r="1.500"/>
    <circle cx="58" cy="53" r="1.500"/>
    </g>`,
  "Broken Wine Glass": `
    <path d="M17 24l6-5 4 6 6-9 4 8 6-6 4 6q1 14-15 15-16-1-15-15z" fill="#d6eef5" stroke="#4a8bab" stroke-width="2" stroke-linejoin="round"/>
    <path d="M32 39v16M21 58q11-6 22 0z" fill="#d6eef5" stroke="#4a8bab" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M12 6l9 3-5 6zM39 3l8 5-8 4zM51 15l7-2-2 8zM50 50l8 3-7 5z" fill="#d6eef5" stroke="#4a8bab" stroke-width="2" stroke-linejoin="round"/>
    <path d="M22 28q1 5 5 7" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>`,
  "Broken Mirror": `
    <path d="M29 44h6v14q0 3-3 3t-3-3z" fill="#a3672e" stroke="#6b3f16" stroke-width="2"/>
    <ellipse cx="32" cy="25" rx="19" ry="21" fill="#a3672e" stroke="#6b3f16" stroke-width="2"/>
    <ellipse cx="32" cy="25" rx="14.500" ry="16.500" fill="#cfe9f3"/>
    <path d="M34 23l-10-7M34 23l1-14M34 23l11-6M34 23l10 10M34 23l-3 18M34 23l-15 7" stroke="#3d6c82" stroke-width="2" stroke-linecap="round"/>
    <path d="M34 23l-3-14 4 0zM34 23l12-3-1 9z" fill="#fff" opacity=".75"/>`,
  "Used Paper Towel": `
    <path d="M9 14l12-5 11 4 12-5 11 6-3 13 4 11-5 17-14 1-10-4-12 4-9-8 3-12-4-9z" fill="#fbfaf6" stroke="#8f8a7c" stroke-width="2" stroke-linejoin="round"/>
    <path d="M21 9l4 12-15 6M44 8l-6 13 14 6M25 21l13 0M25 21l-4 16-12 11M38 21l5 17 8 17M21 37l22 1M21 37l6 15M43 38l-6 18" stroke="#c9c3b3" stroke-width="2" fill="none" stroke-linejoin="round"/>
    <path d="M34 41q6-6 12-2 6 5 0 10-7 4-12 0-3-4 0-8z" fill="#8a4a1f" opacity=".8"/>
    <path d="M13 20q5-3 8 1 1 5-4 6-6-1-4-7z" fill="#c8341f" opacity=".7"/>
    <circle cx="30" cy="30" r="2.500" fill="#8a4a1f" opacity=".8"/>
    <circle cx="25" cy="45" r="1.800" fill="#8a4a1f" opacity=".8"/>`,
};

/** The item's picture as HTML. Its name is always written beside it. */
export function picture(item: WasteItem): string {
  const art = ART[item.name];
  const inside = art
    ? `<svg viewBox="0 0 64 64" focusable="false">${art}</svg>`
    : (item.emoji ?? "");
  return `<span class="pic" aria-hidden="true">${inside}</span>`;
}
