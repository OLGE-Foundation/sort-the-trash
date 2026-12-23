/* ============================================================
   ui.ts — everything the player SEES outside the falling action:
   screen switching, the HUD, popups, level select, results, the
   "Learn About Waste" page, the leaderboard and the score card.
   ============================================================ */

import { picture } from "./art";
import { drawCard } from "./card";
import { BIN_BY_ID, BINS, ITEMS_BY_BIN, LEVELS, QUOTES } from "./data";
import type { Level } from "./data";
import type { HudData, LevelEndData, LevelStats, WrongDropData } from "./game";
import * as Scores from "./scores";
import { load, save } from "./storage";

export const $ = (id: string): HTMLElement => {
  const el = document.getElementById("stt-" + id);
  if (!el) throw new Error(`Missing element #stt-${id}`);
  return el;
};

const SOUND_KEY = "sortTheTrash.sound";
const UNLOCK_KEY = "sortTheTrash.unlocked";

/* ---------- Screen switching ---------- */
export function showScreen(id: string): void {
  document.querySelectorAll("#stt .screen").forEach((s) => s.classList.remove("active"));
  const screen = $(id);
  screen.classList.add("active");
  // Screens differ in height: if the top is out of view, bring it back.
  const top = screen.getBoundingClientRect().top;
  if (top < 0) window.scrollBy({ top: top - 100, behavior: "instant" });
}

/** Opens or closes a popup over the game and keeps the keyboard inside it. */
export function setModal(id: string, open: boolean, focus?: string): void {
  $(id).hidden = !open;
  $("screen-game").inert = open;
  $(open && focus ? focus : "playfield").focus({ preventScroll: true });
}

/** Read out by screen readers. */
export function say(text: string): void {
  $("live").textContent = text;
}

/* ---------- Loading screen: the bar follows what has really loaded ---------- */
export async function runSplash(tasks: Promise<unknown>[]): Promise<void> {
  $("splash-quote").textContent = "“" + QUOTES[Math.floor(Math.random() * QUOTES.length)] + "”";
  const wait = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms));
  const bar = $("loading-bar");
  let done = 0;
  const step = (): void => {
    done += 1;
    const pct = Math.round((done / (tasks.length + 1)) * 100);
    $("loading-fill").style.width = pct + "%";
    bar.setAttribute("aria-valuenow", String(pct));
  };
  // Nothing here is worth more than 4 seconds, and the quote needs one to read.
  await Promise.all([
    ...tasks.map((t) => Promise.race([t, wait(4000)]).then(step, step)),
    wait(1400).then(step),
  ]);
  $("loading-text").textContent = "Ready!";
  await wait(250);
}

/* ---------- HUD ---------- */
export function updateHud({ score, lives, level, progress }: HudData): void {
  $("hud-score").textContent = score.toLocaleString();
  const hearts = $("hud-lives");
  hearts.textContent = "❤️".repeat(Math.max(0, lives)) || "💔";
  hearts.setAttribute("aria-label", `${lives} of 3 lives left`);
  $("hud-level").textContent = "Level " + level;
  $("hud-progress").style.width = Math.round(progress * 100) + "%";
}

/* ---------- Level intro banner ("Level 3 — Introducing Compost") ---------- */
let introTimer: ReturnType<typeof setTimeout> | undefined;
export function showLevelIntro(level: Level, done: () => void): void {
  $("level-intro-num").textContent = "Level " + level.level;
  $("level-intro-focus").textContent = level.focus;
  const bins = level.allowedBins.map((id, i) => `${i + 1}, ${BIN_BY_ID[id].label}`).join(". ");
  say(`Level ${level.level}. ${level.focus}. Bins: ${bins}.`);
  const el = $("level-intro");
  el.hidden = false;
  clearTimeout(introTimer);
  introTimer = setTimeout(() => {
    el.hidden = true;
    done();
  }, 1600);
}

/** Leaving the game before the banner is over. */
export function cancelLevelIntro(): void {
  clearTimeout(introTimer);
  $("level-intro").hidden = true;
}

/* ---------- Wrong-bin popup ---------- */
export function showWrong({ item, correctBin }: WrongDropData, continueFn: () => void): void {
  $("wrong-emoji").innerHTML = picture(item);
  $("wrong-item").textContent = item.name;
  $("wrong-fact").textContent = item.fact;
  $("wrong-correct").textContent = `It belongs in: ${correctBin.emoji} ${correctBin.label}`;
  setModal("modal-wrong", true, "btn-wrong-continue");
  $("btn-wrong-continue").onclick = () => {
    setModal("modal-wrong", false);
    continueFn();
  };
}

/* ---------- Level unlock progress (saved on this device) ---------- */
function getUnlocked(): number {
  const n = Number(load(UNLOCK_KEY));
  return Number.isInteger(n) && n >= 1 ? Math.min(n, LEVELS.length) : 1;
}

function unlockUpTo(levelNumber: number): void {
  const n = Math.min(levelNumber, LEVELS.length);
  if (n > getUnlocked()) save(UNLOCK_KEY, String(n));
}

/* ---------- Level select grid ---------- */
export function renderLevels(onPick: (levelIndex: number) => void): void {
  const unlocked = getUnlocked();
  const grid = $("level-grid");
  grid.innerHTML = "";
  LEVELS.forEach((lv, i) => {
    const locked = lv.level > unlocked;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "level-btn" + (locked ? " locked" : "");
    b.disabled = locked;
    b.innerHTML = locked
      ? `<span class="level-num" aria-hidden="true">🔒</span><span class="level-focus">Level ${lv.level}<span class="sr"> (locked)</span></span>`
      : `<span class="level-num"><span class="sr">Level </span>${lv.level}</span><span class="level-focus">${lv.focus}</span>`;
    if (!locked) b.addEventListener("click", () => onPick(i));
    grid.appendChild(b);
  });
}

/* ---------- Results ---------- */
let last: { stats: LevelStats; rating: string; accuracy: number } | null = null;
let savedLocally = true;

/** The run is over (or the player left): keep its score on this device. */
export function saveRunScore(): void {
  if (last && !savedLocally) Scores.saveLocal(last.stats.score);
  savedLocally = true;
}

export function showLevelEnd({ won, isLastLevel, stats }: LevelEndData): void {
  if (won) unlockUpTo(stats.level + 1);

  const finalWin = won && isLastLevel;
  let title: string;
  if (finalWin) title = "🎉 You Win!";
  else if (won) title = "✅ Level " + stats.level + " Complete!";
  else title = "💔 Out of Lives";

  // The final-win screen shows totals for the whole run
  const correct = finalWin ? stats.runCorrect : stats.correct;
  const mistakes = finalWin ? stats.runMistakes : stats.mistakes;
  const missed = finalWin ? stats.runMissed : stats.missed;
  const total = correct + mistakes + missed;
  const accuracy = total ? Math.round((correct / total) * 100) : 0;
  let rating: string;
  if (!won) rating = "🌱 Keep Trying!";
  else if (stats.perfect) rating = "🌍 Sustainability Hero";
  else if (accuracy >= 80) rating = "♻️ Eco Champion";
  else rating = "🌱 Eco Learner";

  $("stats-title").textContent = title;
  $("stats-rating").textContent = rating;
  $("stat-score").textContent = stats.score.toLocaleString();
  $("stat-correct").textContent = String(correct);
  $("stat-mistakes").textContent = String(mistakes);
  $("stat-missed").textContent = String(missed);
  $("stat-accuracy").textContent = accuracy + "%";
  $("stat-best-streak").textContent = String(finalWin ? stats.runBestStreak : stats.bestStreak);
  renderReview(stats);

  // Losing or winning the last level ends the run. Going Home after any
  // other win ends it too: main.ts calls saveRunScore().
  last = { stats, rating, accuracy };
  savedLocally = false;
  if (!won || finalWin) saveRunScore();

  $("btn-next").hidden = !(won && !isLastLevel);
  $("btn-next").classList.toggle("btn-primary", won);
  $("btn-retry").classList.toggle("btn-primary", !won);
  $("btn-card").hidden = stats.score <= 0;
  renderSaveForm();
  showScreen("screen-stats");
  $("stats-title").focus({ preventScroll: true });
  if (won) confetti($("screen-stats"));
}

/** "Worth another look": every item that went wrong, and where it goes. */
function renderReview(stats: LevelStats): void {
  const list = $("review-list");
  list.innerHTML = "";
  $("review-title").textContent = stats.review.length
    ? "Worth another look"
    : stats.perfect
      ? "Nothing to review: every item went in the right bin!"
      : "Nothing to review";
  stats.review.forEach(({ item, wrong, missed }) => {
    const bin = BIN_BY_ID[item.bin];
    const what = [wrong ? `wrong bin ×${wrong}` : "", missed ? `missed ×${missed}` : ""];
    const li = document.createElement("li");
    li.innerHTML = `${picture(item)}<div>
      <p class="review-head"><strong>${item.name}</strong> <span class="review-what">${what.filter(Boolean).join(", ")}</span></p>
      <p class="review-bin" style="--c:${bin.color}">${bin.label}</p>
      <p class="review-fact">${item.fact}</p></div>`;
    list.appendChild(li);
  });
}

/* ---------- Saving a score to the shared leaderboard ---------- */
function result(stats: LevelStats): Scores.RunResult {
  return {
    score: stats.score,
    correct: stats.runCorrect,
    levels: Math.min(stats.runLevels, stats.level), // a replayed level counts once
    level: stats.level,
  };
}

function saveStatus(text: string, bad = false): void {
  const el = $("save-status");
  el.textContent = text;
  el.classList.toggle("bad", bad);
}

function renderSaveForm(): void {
  const form = $("save-form");
  const score = last?.stats.score ?? 0;
  form.hidden = true;
  saveStatus("");
  if (!Scores.hasShared() || score <= 0) return;
  if (Scores.publishedName()) {
    void publish(Scores.publishedName()); // already on the board: bring it up to date
    return;
  }
  form.hidden = false;
  ($("save-name") as HTMLInputElement).value = Scores.savedName();
}

async function publish(name: string): Promise<void> {
  if (!last) return;
  const button = $("btn-save") as HTMLButtonElement;
  button.disabled = true;
  saveStatus("Saving…");
  try {
    const saved = await Scores.publish(name, result(last.stats));
    $("save-form").hidden = true;
    saveStatus(`✅ On the leaderboard as ${saved}`);
  } catch (e) {
    $("save-form").hidden = false;
    saveStatus((e as Error).message, true);
  }
  button.disabled = false;
}

export function submitName(): void {
  const name = ($("save-name") as HTMLInputElement).value.trim();
  if (name.length < 2) saveStatus("Type a nickname of 2 to 16 letters.", true);
  else void publish(name);
}

/* ---------- Score card ---------- */
let cardUrl = "";
let cardFile: File | null = null;

export async function openCard(): Promise<void> {
  if (!last) return;
  const dialog = $("card") as HTMLDialogElement;
  const { stats, rating, accuracy } = last;
  const blob = await drawCard({
    score: stats.score,
    rating,
    level: stats.level,
    correct: stats.runCorrect,
    accuracy,
    name: Scores.publishedName(),
  });
  URL.revokeObjectURL(cardUrl);
  cardUrl = URL.createObjectURL(blob);
  cardFile = new File([blob], "sort-the-trash-score.png", { type: "image/png" });
  const img = $("card-image") as HTMLImageElement;
  img.src = cardUrl;
  img.alt = `Score card: ${stats.score.toLocaleString()} points, level ${stats.level}, ${accuracy}% accuracy`;
  const link = $("btn-card-save") as HTMLAnchorElement;
  link.href = cardUrl;
  $("btn-card-share").hidden = !navigator.canShare?.({ files: [cardFile] });
  dialog.showModal();
}

export async function shareCard(): Promise<void> {
  if (!cardFile) return;
  try {
    await navigator.share({
      files: [cardFile],
      text: `I scored ${last?.stats.score.toLocaleString()} in Sort the Trash! Play it: ${location.origin}${location.pathname}`,
    });
  } catch (_e) {
    /* the player closed the share sheet */
  }
}

/* ---------- Confetti for wins ---------- */
function confetti(container: HTMLElement): void {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const EMO = ["🎉", "♻️", "🌱", "⭐", "🍃"];
  for (let i = 0; i < 36; i++) {
    const s = document.createElement("span");
    s.className = "confetti-piece";
    s.setAttribute("aria-hidden", "true");
    s.textContent = EMO[i % EMO.length]!;
    s.style.left = Math.random() * 100 + "%";
    s.style.animationDuration = 1.8 + Math.random() * 1.6 + "s";
    s.style.animationDelay = Math.random() * 0.5 + "s";
    s.style.fontSize = 0.8 + Math.random() * 1.2 + "rem";
    container.appendChild(s);
    setTimeout(() => s.remove(), 4000);
  }
}

/* ---------- Leaderboard ---------- */
type Board = "all" | "week" | "device";
let boards: Partial<Record<Board, Scores.Score[]>> = {};

export async function openLeaderboard(): Promise<void> {
  boards = { device: Scores.local() };
  $("board-tabs").hidden = !Scores.hasShared();
  if (!Scores.hasShared()) return showBoard("device");
  showBoard("all");
  try {
    Object.assign(boards, await Scores.shared());
  } catch (_e) {
    boards.all = boards.week = undefined;
    $("leaderboard-empty").textContent =
      "The shared leaderboard can't be reached just now. Your own scores are under This device.";
    return;
  }
  const open = document.querySelector<HTMLElement>("#stt-board-tabs [aria-pressed=true]");
  showBoard((open?.dataset.board as Board) ?? "all");
}

export function showBoard(board: Board): void {
  document.querySelectorAll<HTMLElement>("#stt-board-tabs button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.board === board));
  });
  const scores = boards[board];
  const list = $("leaderboard-list");
  const empty = $("leaderboard-empty");
  list.innerHTML = "";
  empty.hidden = !!scores?.length;
  empty.textContent = scores ? "No scores yet. Be the first!" : "Loading…";
  scores?.forEach((s, i) => {
    const li = document.createElement("li");
    const cell = (cls: string, text: string): void => {
      const span = document.createElement("span");
      span.className = cls;
      span.textContent = text; // nicknames come from other people: text, never HTML
      li.appendChild(span);
    };
    cell("lb-rank", ["🥇", "🥈", "🥉"][i] ?? String(i + 1));
    cell("lb-name", s.name);
    cell("lb-note", s.note);
    cell("lb-score", s.score.toLocaleString());
    if (board !== "device" && s.name === Scores.savedName()) li.className = "me";
    list.appendChild(li);
  });
}

/* ---------- Learn About Waste (tap an item to see its fact) ---------- */
export function renderLearn(): void {
  const wrap = $("learn-content");
  wrap.innerHTML = "";
  BINS.forEach((bin) => {
    const group = document.createElement("div");
    group.className = "learn-group";
    group.dataset.bin = bin.id;

    const h = document.createElement("h3");
    h.textContent = `${bin.emoji} ${bin.label}`;
    const itemsWrap = document.createElement("div");
    itemsWrap.className = "learn-items";
    const factEl = document.createElement("p");
    factEl.className = "learn-fact";
    factEl.setAttribute("role", "status");
    factEl.textContent = "Tap an item to learn why it goes here.";

    ITEMS_BY_BIN[bin.id].forEach((it) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "learn-chip";
      chip.innerHTML = picture(it) + it.name;
      chip.addEventListener("click", () => {
        itemsWrap.querySelector(".on")?.classList.remove("on");
        chip.classList.add("on");
        factEl.textContent = `${it.name}: ${it.fact}`;
      });
      itemsWrap.appendChild(chip);
    });

    group.append(h, factEl, itemsWrap);
    wrap.appendChild(group);
  });
}

/* ---------- Sound toggle ---------- */
function isSoundOn(): boolean {
  return load(SOUND_KEY) !== "off";
}

export function toggleSound(): void {
  save(SOUND_KEY, isSoundOn() ? "off" : "on");
  refreshSoundLabel();
}

export function refreshSoundLabel(): void {
  $("sound-label").textContent = isSoundOn() ? "🔊 Sound: On" : "🔇 Sound: Off";
}
