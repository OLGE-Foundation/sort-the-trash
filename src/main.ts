/* ============================================================
   main.ts — the "wiring". It runs once the page loads: draws the
   game into #stt, connects the engine to the UI, and makes every
   button work.
   ============================================================ */

import "./style.css";
import * as Game from "./game";
import * as UI from "./ui";
import { MARKUP } from "./markup";
import { Sound } from "./sound";

const { $ } = UI;

function start(root: HTMLElement): void {
  root.innerHTML = MARKUP;

  // 1) Hook the engine up to the UI through callbacks
  Game.initGame(
    {
      playfield: $("playfield"),
      bins: $("bins"),
      toast: $("toast"),
      streak: $("streak-badge"),
    },
    {
      onHud: UI.updateHud,
      onWrong: UI.showWrong,
      onLevelEnd: UI.showLevelEnd,
      onLevelIntro: UI.showLevelIntro,
    },
  );

  UI.refreshSoundLabel();

  function showGame(): void {
    UI.showScreen("screen-game");
    const screen = $("screen-game");
    const box = screen.getBoundingClientRect();
    if (box.top < 0 || box.bottom > window.innerHeight) {
      screen.scrollIntoView({ block: "center", behavior: "instant" });
    }
    $("playfield").focus({ preventScroll: true });
  }

  function goHome(): void {
    UI.cancelLevelIntro();
    Game.quit();
    UI.showScreen("screen-home");
  }

  // 2) Helper: begin a fresh run at a chosen level
  function playLevel(index: number): void {
    Sound.ensure(); // audio is only allowed after a user tap — this is one
    showGame();
    Game.startRun(index);
  }

  // 3) Home / menu buttons (use data-action on the buttons)
  root.addEventListener("click", (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === "play") {
      Sound.ensure();
      UI.renderLevels(playLevel);
      UI.showScreen("screen-levels");
    } else if (action === "learn") {
      UI.renderLearn();
      UI.showScreen("screen-learn");
    } else if (action === "leaderboard") {
      UI.renderLeaderboard();
      UI.showScreen("screen-leaderboard");
    } else if (action === "toggle-sound") {
      UI.toggleSound();
    } else if (action === "home") {
      goHome();
    }
  });

  // 4) Pause / resume
  const pauseModal = $("modal-pause");
  function pause(): void {
    if (!Game.isRunning()) return;
    Game.pause();
    pauseModal.hidden = false;
    $("btn-resume").focus({ preventScroll: true });
  }
  function resume(): void {
    pauseModal.hidden = true;
    Game.resume();
    $("playfield").focus({ preventScroll: true });
  }
  $("btn-pause").addEventListener("click", pause);
  $("btn-resume").addEventListener("click", resume);
  $("btn-pause-home").addEventListener("click", () => {
    pauseModal.hidden = true;
    UI.saveScore(Game.getScore()); // quitting still counts your points
    goHome();
  });
  root.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || $("contributors").hasAttribute("open")) return;
    if (pauseModal.hidden) pause();
    else resume();
  });

  // Auto-pause if the player switches tabs, minimizes, or scrolls away
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  new IntersectionObserver(
    ([entry]) => {
      if (entry && entry.intersectionRatio < 0.5) pause();
    },
    { threshold: [0.5] },
  ).observe($("screen-game"));

  // 5) Post-game buttons
  $("btn-retry").addEventListener("click", () => {
    showGame();
    Game.retryLevel();
  });
  $("btn-next").addEventListener("click", () => {
    showGame();
    Game.nextLevel();
  });
  $("btn-stats-home").addEventListener("click", () => {
    UI.saveRunScore();
    goHome();
  });

  // 6) Contributors
  const contributors = $("contributors") as HTMLDialogElement;
  $("btn-contributors").addEventListener("click", () => {
    pause();
    contributors.showModal();
  });
  contributors.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    if (t === contributors || t.closest(".dialog-close")) contributors.close();
  });

  // 7) Run the splash, then go Home
  UI.runSplash(() => UI.showScreen("screen-home"));
}

const root = document.getElementById("stt");
if (root) start(root);
