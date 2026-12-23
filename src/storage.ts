/* ============================================================
   storage.ts — saves small values in the player's browser.
   Some browsers block this (private mode, strict settings); then
   values last until the page is closed and the game still works.
   ============================================================ */

const memory = new Map<string, string>();

export function load(key: string): string | null {
  try {
    return localStorage.getItem(key) ?? memory.get(key) ?? null;
  } catch (_e) {
    return memory.get(key) ?? null;
  }
}

export function save(key: string, value: string): void {
  memory.set(key, value);
  try {
    localStorage.setItem(key, value);
  } catch (_e) {
    /* kept in memory only */
  }
}
