/* ============================================================
   scores.ts — the leaderboards.

   "This device" lives in the player's browser. The shared board
   lives in the website's own database, behind the WordPress
   plugin. Without the plugin (the standalone page) only the
   device board is shown.
   ============================================================ */

import { load, save } from "./storage";

const LOCAL_KEY = "sortTheTrash.leaderboard";
const NAME_KEY = "sortTheTrash.name";

export interface Score {
  name: string;
  score: number;
  /** a level for shared scores, a date for scores on this device */
  note: string;
}

export interface RunResult {
  score: number;
  correct: number;
  levels: number;
  level: number;
}

let api = "";
let runKey: Promise<string> | null = null;
let postedAs = ""; // the nickname, once this run is on the shared board

export function connect(url: string | undefined): void {
  api = url ?? "";
}

export function hasShared(): boolean {
  return api !== "";
}

async function post(path: string, body: object): Promise<Record<string, unknown>> {
  const res = await fetch(api + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json()) as Record<string, unknown>;
  if (!res.ok) throw new Error(typeof data.message === "string" ? data.message : "");
  return data;
}

/** The site signs the start of each run, so made-up scores can be refused. */
export function beginRun(): void {
  postedAs = "";
  if (!api) return;
  runKey = post("start", {}).then((d) => String(d.run));
  runKey.catch(() => {}); // reported if the player tries to save
}

/** Puts this run on the shared board. Later levels of the run update it. */
export async function publish(name: string, result: RunResult): Promise<string> {
  try {
    const d = await post("score", { ...result, name, run: await runKey });
    postedAs = String(d.name);
    save(NAME_KEY, postedAs);
    return postedAs;
  } catch (e) {
    const text = e instanceof Error && !(e instanceof TypeError) ? e.message : "";
    throw new Error(text || "The leaderboard can't be reached just now. Please try again.");
  }
}

export function publishedName(): string {
  return postedAs;
}

export function savedName(): string {
  return load(NAME_KEY) ?? "";
}

export async function shared(): Promise<{ all: Score[]; week: Score[] }> {
  const res = await fetch(api + "scores");
  if (!res.ok) throw new Error();
  const d = (await res.json()) as Record<
    "all" | "week",
    { name: string; score: number; level: number }[]
  >;
  const tidy = (list: { name: string; score: number; level: number }[]): Score[] =>
    list.map((s) => ({ name: s.name, score: s.score, note: `Level ${s.level}` }));
  return { all: tidy(d.all), week: tidy(d.week) };
}

/* ---------- This device ---------- */
export function local(): Score[] {
  try {
    const list = JSON.parse(load(LOCAL_KEY) ?? "[]") as { score: number; date: string }[];
    return list.map((s) => ({ name: "You", score: s.score, note: s.date }));
  } catch (_e) {
    return [];
  }
}

export function saveLocal(score: number): void {
  if (score <= 0) return;
  const list = local().map((s) => ({ score: s.score, date: s.note }));
  list.push({ score, date: new Date().toLocaleDateString() });
  list.sort((a, b) => b.score - a.score);
  save(LOCAL_KEY, JSON.stringify(list.slice(0, 10)));
}
