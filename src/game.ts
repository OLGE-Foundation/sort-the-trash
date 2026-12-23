/* ============================================================
   game.ts — the game ENGINE.

   Responsible for: spawning falling items (several at once on the
   later levels), all three input methods (keyboard, mouse, touch),
   deciding right/wrong, scoring, lives, and level progression.

   It talks to the rest of the app through callbacks passed in via
   initGame(...). It never switches screens itself — ui.ts and
   main.ts do that. This keeps the engine focused.

   A "run" = one play session that can span several levels. Your
   score carries over from level to level; retrying a level rolls
   the score back to what it was when that level began.
   ============================================================ */

import { picture } from "./art";
import { BIN_BY_ID, LEVELS, levelItems, SCORING } from "./data";
import type { Bin, BinId, Level, WasteItem } from "./data";
import { Sound } from "./sound";

export interface HudData {
  score: number;
  lives: number;
  level: number;
  progress: number;
}

export interface LevelStats {
  score: number;
  correct: number;
  mistakes: number;
  bestStreak: number;
  perfect: boolean;
  level: number;
  levelIndex: number;
  missed: number;
  runCorrect: number;
  runMistakes: number;
  runMissed: number;
  runBestStreak: number;
  /** how many levels this run has finished */
  runLevels: number;
  /** what went wrong this level, for the results screen */
  review: ReviewEntry[];
}

export interface ReviewEntry {
  item: WasteItem;
  wrong: number;
  missed: number;
}

export interface LevelEndData {
  won: boolean;
  isLastLevel: boolean;
  stats: LevelStats;
}

export interface WrongDropData {
  item: WasteItem;
  correctBin: Bin;
}

export interface GameCallbacks {
  onHud: (hud: HudData) => void;
  onLevelEnd: (data: LevelEndData) => void;
  onWrong: (data: WrongDropData, continueFn: () => void) => void;
  /** show "Level N" banner, then call done() */
  onLevelIntro: (level: Level, done: () => void) => void;
  /** short text for screen readers */
  onSay: (text: string) => void;
}

export interface GameRefs {
  playfield: HTMLElement;
  bins: HTMLElement;
  toast: HTMLElement;
  streak: HTMLElement;
}

interface FallingItem {
  el: HTMLElement;
  data: WasteItem;
  x: number;
  y: number;
  w: number;
  h: number;
  speed: number;
  /** seconds in play; stands still while the game is paused */
  age: number;
  /** the player steered it, so where it lands is their choice */
  moved: boolean;
  resolved: boolean;
}

/** "intro" = level banner, "pause" = pause popup, "wrong" = wrong-bin popup */
type Hold = "intro" | "pause" | "wrong";

interface RunState {
  score: number;
  correct: number;
  mistakes: number;
  missed: number;
  bestStreak: number;
  levels: number;
}

interface LevelState {
  levelIndex: number;
  level: Level;
  lives: number;
  correct: number;
  mistakes: number;
  missed: number;
  review: Map<string, ReviewEntry>;
  streak: number;
  bestStreak: number;
  /** why the game stands still; it runs only when this is empty */
  holds: Set<Hold>;
  finished: boolean;
  levelStartScore: number;
}

// ---- DOM references (filled in initGame) ----
let playfield: HTMLElement;
let binsEl: HTMLElement;
let toastEl: HTMLElement;
let streakEl: HTMLElement;

// ---- Callbacks into the UI layer ----
let cb: GameCallbacks = {
  onHud: () => {},
  onLevelEnd: () => {},
  onWrong: () => {},
  onLevelIntro: (_lv, done) => done(),
  onSay: () => {},
};

// ---- Live state ----
let run: RunState | null = null; // survives across levels
let state: LevelState | null = null; // the current level's state
let currentBins: Bin[] = [];
let deck: WasteItem[] = []; // the next items to fall
let lastSpoken: FallingItem | null = null;
let steer = 0; // -1 or 1 while an arrow key is held
let items: FallingItem[] = []; // all items currently falling
let dragItem: FallingItem | null = null;
let dragPointer = -1;
let rafId: number | null = null;
let lastFrame = 0;
let spawnWait = 0;

const ARROW_STEP = 0.05; // one tap of an arrow key, as a share of the field width
const STEER_TIME = 1.3; // seconds to cross the field with an arrow key held
const SPAWN_GAP = 1.1; // seconds between spawns when several fall at once
const FIELD_H = 548; // field height the level speeds were tuned for
const DROP_ZONE = 0.74; // releasing a drag below 74% of the field commits the drop

/* ---------- Public: one-time setup ---------- */
export function initGame(refs: GameRefs, callbacks: Partial<GameCallbacks>): void {
  playfield = refs.playfield;
  binsEl = refs.bins;
  toastEl = refs.toast;
  streakEl = refs.streak;
  cb = { ...cb, ...callbacks };

  document.addEventListener("keydown", onKey);
  document.addEventListener("keyup", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") steer = 0;
  });
  window.addEventListener("blur", () => (steer = 0));
  playfield.addEventListener("pointerdown", onPointerDown);
  document.addEventListener("pointermove", onPointerMove);
  document.addEventListener("pointerup", (e) => onPointerEnd(e, true));
  // The phone took over the touch (a call, a system gesture): let go of the item.
  document.addEventListener("pointercancel", (e) => onPointerEnd(e, false));
}

/* ---------- Public: runs & levels ---------- */
export function startRun(levelIndex = 0): void {
  run = { score: 0, correct: 0, mistakes: 0, missed: 0, bestStreak: 0, levels: 0 };
  startLevel(levelIndex);
}

export function nextLevel(): void {
  if (!state || !run) return startRun(0);
  startLevel(state.levelIndex + 1);
}

export function retryLevel(): void {
  if (!state || !run) return startRun(0);
  run.score = state.levelStartScore; // undo the failed attempt's points
  startLevel(state.levelIndex);
}

function startLevel(i: number): void {
  stopLoop();
  toastEl.hidden = true;
  streakEl.hidden = true;
  clearItems();
  const level = LEVELS[i];
  if (!level || !run) return;

  state = {
    levelIndex: i,
    level,
    lives: 3,
    correct: 0,
    mistakes: 0,
    missed: 0,
    review: new Map(),
    streak: 0,
    bestStreak: 0,
    holds: new Set(["intro"]), // frozen until the level-intro banner finishes
    finished: false,
    levelStartScore: run.score,
  };

  currentBins = level.allowedBins.map((id) => BIN_BY_ID[id]);
  deck = [];
  steer = 0;
  lastSpoken = null;

  buildBins();
  pushHud();
  spawnWait = 0;

  const started = state;
  cb.onLevelIntro(level, () => started.holds.delete("intro"));

  lastFrame = performance.now();
  rafId = requestAnimationFrame(loop);
}

/* ---------- Pause / resume / quit ---------- */
export function pause(): void {
  state?.holds.add("pause");
}

export function resume(): void {
  state?.holds.delete("pause");
}

export function quit(): void {
  stopLoop();
  clearItems();
  state = null;
  run = null;
}

export function isRunning(): boolean {
  return !!(state && !state.finished && !state.holds.has("pause") && !state.holds.has("wrong"));
}

/** Items are moving and the player can act. */
function isLive(): boolean {
  return !!(state && !state.finished && state.holds.size === 0);
}

export function getScore(): number {
  return run ? run.score : 0;
}

/* ---------- Build the bin buttons for this level ---------- */
function buildBins(): void {
  binsEl.innerHTML = "";
  currentBins.forEach((bin, i) => {
    const el = document.createElement("button");
    el.className = "bin";
    el.style.background = bin.color;
    el.dataset.bin = bin.id;
    el.innerHTML = `<span class="bin-emoji" aria-hidden="true">${bin.emoji}</span><span class="bin-label">${bin.label}</span><kbd class="bin-key" aria-hidden="true">${i + 1}</kbd>`;
    // Tap/click a bin to send the lowest falling item into it.
    el.addEventListener("click", () => {
      const it = activeItem();
      if (it && isLive()) resolveDrop(it, bin.id);
    });
    binsEl.appendChild(el);
  });
}

/* ---------- Items ---------- */
function shuffle<T>(list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/**
 * Items are dealt from a shuffled deck, so every item comes up before any
 * repeats. In a themed level, two in three cards teach the theme.
 */
function newDeck(level: Level): WasteItem[] {
  const all = levelItems(level);
  const theme = level.spotlight ? all.filter(level.spotlight) : [];
  if (!theme.length) return shuffle(all);
  const others = shuffle(all.filter((it) => !theme.includes(it)));
  return shuffle([...theme, ...others.slice(0, Math.ceil(theme.length / 2))]);
}

/** A start position that doesn't cover an item that is still near the top. */
function freeX(w: number, h: number): number {
  const room = Math.max(1, playfield.clientWidth - w);
  let x = 0;
  for (let i = 0; i < 12; i++) {
    x = Math.random() * room;
    if (!items.some((it) => it.y < h * 1.5 && Math.abs(it.x - x) < w)) break;
  }
  return x;
}

function spawnItem(): void {
  if (!state) return;
  if (!deck.length) deck = newDeck(state.level);
  const data = deck.pop();
  if (!data) return;

  const el = document.createElement("div");
  el.className = "item";
  el.innerHTML = `${picture(data)}<span class="item-name">${data.name}</span>`;
  playfield.appendChild(el);

  const w = el.offsetWidth || 84;
  const h = el.offsetHeight || 64;
  const it: FallingItem = {
    el,
    data,
    x: freeX(w, h),
    y: 0,
    w,
    h,
    // ±10% speed variance keeps simultaneous items from clumping
    speed: state.level.speed * (0.9 + Math.random() * 0.2),
    age: 0,
    moved: false,
    resolved: false,
  };
  items.push(it);
  positionItem(it);
}

function removeItem(it: FallingItem): void {
  it.el.remove();
  items = items.filter((x) => x !== it);
  if (dragItem === it) dragItem = null;
}

function clearItems(): void {
  items.forEach((it) => it.el.remove());
  items = [];
  dragItem = null;
}

function positionItem(it: FallingItem): void {
  it.el.style.transform = `translate(${it.x}px, ${it.y}px)`;
}

// The item the keyboard / bin-click controls: the one nearest the bins.
function activeItem(): FallingItem | null {
  let best: FallingItem | null = null;
  for (const it of items) {
    if (it.resolved) continue;
    if (!best || it.y > best.y) best = it;
  }
  return best;
}

/* ---------- The main loop (runs ~60x/second) ---------- */
function loop(now: number): void {
  rafId = requestAnimationFrame(loop);
  const dt = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;

  if (!state || !isLive()) return;

  // Spawn when there's room (later levels allow 2–3 at once)
  const stillNeeded = state.level.itemsToSort - state.correct;
  if (items.length < Math.min(state.level.concurrent, stillNeeded)) {
    spawnWait -= dt;
    if (spawnWait <= 0) {
      spawnItem();
      spawnWait = SPAWN_GAP;
    }
  }

  // Fall. Speed follows the field's height, so a small phone isn't harder.
  const scale = playfield.clientHeight / FIELD_H;
  const steered = steer ? activeItem() : null;
  if (steered) moveItem(steered, (steer * playfield.clientWidth * dt) / STEER_TIME);
  const maxYFor = (it: FallingItem) => playfield.clientHeight - it.h;
  for (const it of [...items]) {
    if (!isLive()) break; // a wrong-drop modal opened mid-loop
    it.age += dt;
    if (it === dragItem || it.resolved) continue;
    it.x = Math.min(it.x, playfield.clientWidth - it.w); // the window got narrower
    it.y += it.speed * scale * dt;
    if (it.y >= maxYFor(it)) {
      // Landed: it goes into the bin below. If the player never touched it and
      // that's the wrong bin, it counts as missed, not as a wrong answer.
      it.y = maxYFor(it);
      positionItem(it);
      const binId = binIdAtX(it.x + it.w / 2);
      if (it.moved || binId === it.data.bin) resolveDrop(it, binId);
      else missItem(it);
    } else {
      positionItem(it);
    }
  }

  // When several items fall, glow the one the keyboard controls
  const act = activeItem();
  items.forEach((it) => it.el.classList.toggle("active", items.length > 1 && it === act));
  if (act && act !== lastSpoken) {
    lastSpoken = act;
    cb.onSay(act.data.name);
  }
}

function stopLoop(): void {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = null;
}

/* ---------- Which bin sits under a given x? ---------- */
function binIdAtX(x: number): BinId {
  const slot = playfield.clientWidth / currentBins.length;
  let idx = Math.floor(x / slot);
  idx = Math.max(0, Math.min(currentBins.length - 1, idx));
  return currentBins[idx]!.id;
}

function highlightBinUnder(x: number): void {
  const id = binIdAtX(x);
  binsEl.querySelectorAll<HTMLElement>(".bin").forEach((b) => {
    b.classList.toggle("highlight", b.dataset.bin === id);
  });
}

function clearHighlight(): void {
  binsEl.querySelectorAll(".bin").forEach((b) => b.classList.remove("highlight"));
}

/* ---------- Missed: it landed in the wrong bin untouched ---------- */
function noteForReview(item: WasteItem, what: "wrong" | "missed"): void {
  if (!state) return;
  const entry = state.review.get(item.name) ?? { item, wrong: 0, missed: 0 };
  entry[what] += 1;
  state.review.set(item.name, entry);
}

function missItem(it: FallingItem): void {
  if (!state || !run) return;
  const bin = BIN_BY_ID[it.data.bin];
  it.resolved = true;
  run.score = Math.max(0, run.score + SCORING.missed);
  state.missed += 1;
  state.streak = 0;
  noteForReview(it.data, "missed");
  Sound.miss();
  showToast(
    `Missed! ${SCORING.missed}`,
    `${it.data.name} goes in ${bin.label}.`,
    it.x + it.w / 2,
    true,
  );
  cb.onSay(`Missed. ${it.data.name} goes in ${bin.label}.`);
  removeItem(it);
  pushHud();
}

/* ---------- Resolve: an item goes into binId ---------- */
function resolveDrop(it: FallingItem, binId: BinId): void {
  if (!state || !run || state.finished || it.resolved) return;
  it.resolved = true;
  clearHighlight();

  const correct = it.data.bin === binId;

  if (correct) {
    const fast = it.age * 1000 < SCORING.fastThresholdMs;

    // Base points depend on the category (per design doc)
    let pts: number = SCORING.correct;
    if (it.data.bin === "compost") pts = SCORING.compostCorrect;
    else if (it.data.bin === "hazardous") pts = SCORING.hazardousCorrect;
    if (fast) pts += SCORING.fastBonus;

    run.score += pts;
    state.correct += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);

    // Streak bonuses
    let streakMsg = "";
    if (state.streak === 5) {
      run.score += SCORING.streak5Bonus;
      streakMsg = `🔥 5 Streak! +${SCORING.streak5Bonus}`;
      Sound.streak();
    } else if (state.streak === 10) {
      run.score += SCORING.streak10Bonus;
      streakMsg = `🔥 10 Streak! +${SCORING.streak10Bonus}`;
      Sound.streak();
    } else if (state.streak >= 2) {
      streakMsg = `🔥 ${state.streak} in a row`;
    }

    Sound.correct(fast);
    showToast(`+${pts}${fast ? " ⚡" : ""}`, it.data.fact, binCentre(binId));
    cb.onSay("Correct.");
    if (streakMsg) showStreak(streakMsg);

    removeItem(it);
    pushHud();

    if (state.correct >= state.level.itemsToSort) endLevel(true);
  } else {
    // Wrong bin: lose points + a life, break the streak, freeze and explain.
    run.score = Math.max(0, run.score + SCORING.wrongBin);
    state.mistakes += 1;
    state.streak = 0;
    noteForReview(it.data, "wrong");
    state.lives -= 1;
    pushHud();

    Sound.wrong();
    hurtFlash();

    const item = it.data;
    const correctBin = BIN_BY_ID[item.bin];
    state.holds.add("wrong"); // freezes ALL falling items while the popup is open
    cb.onWrong({ item, correctBin }, () => {
      removeItem(it);
      if (state && state.lives <= 0) {
        endLevel(false);
      } else if (state) {
        state.holds.delete("wrong");
      }
    });
  }
}

function hurtFlash(): void {
  playfield.classList.remove("hurt");
  void playfield.offsetWidth; // restart the animation
  playfield.classList.add("hurt");
  setTimeout(() => playfield.classList.remove("hurt"), 500);
}

/* ---------- End of level (won or out of lives) ---------- */
function endLevel(won: boolean): void {
  if (!state || !run) return;
  state.finished = true;
  stopLoop();
  clearItems();

  const perfect = won && state.mistakes === 0 && state.missed === 0;
  if (perfect) run.score += SCORING.perfectLevelBonus;

  // Fold this level's results into the run totals
  run.correct += state.correct;
  run.mistakes += state.mistakes;
  run.missed += state.missed;
  if (won) run.levels += 1;
  run.bestStreak = Math.max(run.bestStreak, state.bestStreak);

  const isLastLevel = state.levelIndex >= LEVELS.length - 1;
  if (won) Sound.win();
  else Sound.lose();

  cb.onLevelEnd({
    won,
    isLastLevel,
    stats: {
      score: run.score,
      correct: state.correct,
      mistakes: state.mistakes,
      bestStreak: state.bestStreak,
      perfect,
      missed: state.missed,
      level: state.level.level,
      levelIndex: state.levelIndex,
      runCorrect: run.correct,
      runMistakes: run.mistakes,
      runMissed: run.missed,
      runBestStreak: run.bestStreak,
      runLevels: run.levels,
      review: [...state.review.values()].sort((a, b) => b.wrong - a.wrong || b.missed - a.missed),
    },
  });
}

/* ---------- Input: keyboard ---------- */
function moveItem(it: FallingItem, dx: number): void {
  it.x = Math.max(0, Math.min(playfield.clientWidth - it.w, it.x + dx));
  it.moved = true;
  positionItem(it);
  highlightBinUnder(it.x + it.w / 2);
}

function onKey(e: KeyboardEvent): void {
  // Only take the keys while the player is in the game, so the arrows and
  // space still scroll the page for everyone else.
  if (!isLive() || !playfield.parentElement!.contains(document.activeElement)) return;
  const it = activeItem();
  if (!it) return;
  const bin = /^[1-4]$/.test(e.key) ? currentBins[Number(e.key) - 1] : undefined;
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    // A tap nudges the item; holding the key slides it (see the loop).
    if (e.repeat) return;
    steer = e.key === "ArrowLeft" ? -1 : 1;
    moveItem(it, steer * ARROW_STEP * playfield.clientWidth);
  } else if (e.key === "ArrowDown" || (e.key === " " && document.activeElement === playfield)) {
    e.preventDefault();
    if (!e.repeat) resolveDrop(it, binIdAtX(it.x + it.w / 2)); // drop now
  } else if (bin && !e.repeat) {
    resolveDrop(it, bin.id);
  }
}

/* ---------- Input: drag (mouse + touch via pointer events) ---------- */
function onPointerDown(e: PointerEvent): void {
  if (!isLive() || dragItem) return;
  const itemEl = (e.target as HTMLElement).closest<HTMLElement>(".item");
  if (!itemEl) return;
  const it = items.find((x) => x.el === itemEl);
  if (!it || it.resolved) return;
  dragItem = it;
  dragPointer = e.pointerId;
  it.el.classList.add("dragging");
  if (itemEl.setPointerCapture) {
    try {
      itemEl.setPointerCapture(e.pointerId);
    } catch (_e) {
      /* ignore */
    }
  }
}

function onPointerMove(e: PointerEvent): void {
  if (!dragItem || e.pointerId !== dragPointer || !isLive()) return;
  const r = playfield.getBoundingClientRect();
  const it = dragItem;
  it.moved = true;
  it.x = Math.max(0, Math.min(playfield.clientWidth - it.w, e.clientX - r.left - it.w / 2));
  it.y = Math.max(0, Math.min(playfield.clientHeight - it.h, e.clientY - r.top - it.h / 2));
  positionItem(it);
  highlightBinUnder(it.x + it.w / 2);
}

function onPointerEnd(e: PointerEvent, released: boolean): void {
  if (!dragItem || e.pointerId !== dragPointer) return;
  const it = dragItem;
  dragItem = null;
  it.el.classList.remove("dragging");
  clearHighlight();
  // Only commit the drop if released near the bins —
  // released higher up, the item just keeps falling.
  if (released && isLive() && it.y + it.h >= playfield.clientHeight * DROP_ZONE) {
    resolveDrop(it, binIdAtX(it.x + it.w / 2));
  }
}

/* ---------- Small UI helpers (toast & streak) ---------- */
let toastTimer: ReturnType<typeof setTimeout> | undefined;
/** A tooltip just above the bins, over the given x. */
function showToast(points: string, text: string, x: number, bad = false): void {
  toastEl.innerHTML = `${points}<span class="toast-fact">${text}</span>`;
  toastEl.classList.toggle("bad", bad);
  toastEl.hidden = false;
  const half = toastEl.offsetWidth / 2 + 8;
  toastEl.style.left = `${Math.max(half, Math.min(playfield.clientWidth - half, x))}px`;
  toastEl.style.animation = "none";
  void toastEl.offsetWidth; // restart animation
  toastEl.style.animation = "";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

function binCentre(id: BinId): number {
  const slot = playfield.clientWidth / currentBins.length;
  return (currentBins.findIndex((b) => b.id === id) + 0.5) * slot;
}

let streakTimer: ReturnType<typeof setTimeout> | undefined;
function showStreak(msg: string): void {
  streakEl.textContent = msg;
  streakEl.hidden = false;
  clearTimeout(streakTimer);
  streakTimer = setTimeout(() => {
    streakEl.hidden = true;
  }, 1400);
}

function pushHud(): void {
  if (!state || !run) return;
  cb.onHud({
    score: run.score,
    lives: state.lives,
    level: state.level.level,
    progress: Math.min(1, state.correct / state.level.itemsToSort),
  });
}
