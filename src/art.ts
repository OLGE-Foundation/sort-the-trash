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
  "PET Bottle": bottle(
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
  Ceramic: `
    <path d="M29 6A26 26 0 0 0 14 52l9-11-4-9 9-7z" fill="#f4f7fa" stroke="#6f8296" stroke-width="2" stroke-linejoin="round"/>
    <path d="M36 7a26 26 0 0 1 21 28l-14-3-5-8z" fill="#f4f7fa" stroke="#6f8296" stroke-width="2" stroke-linejoin="round"/>
    <path d="M20 56q18 9 34-11l-14-6-7 3z" fill="#f4f7fa" stroke="#6f8296" stroke-width="2" stroke-linejoin="round"/>
    <path d="M23 13Q9 23 13 42M42 13q9 6 10 16M27 55q12 2 20-9" stroke="#2f6fb5" stroke-width="3" fill="none"/>`,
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
};

/** The item's picture as HTML. Its name is always written beside it. */
export function picture(item: WasteItem): string {
  const art = ART[item.name];
  const inside = art
    ? `<svg viewBox="0 0 64 64" focusable="false">${art}</svg>`
    : (item.emoji ?? "");
  return `<span class="pic" aria-hidden="true">${inside}</span>`;
}
