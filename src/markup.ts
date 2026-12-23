/* ============================================================
   markup.ts — the HTML of every game screen. main.ts puts it into
   the #stt element, both on ol-ge.org and on the standalone page.
   Only the screen with class "active" is visible (see ui.ts).
   Every id starts with "stt-" so it can't clash with the page.
   ============================================================ */

import logoUrl from "./olge-logo.webp?inline";

export const MARKUP = `
<div class="stage">
<div class="sr" id="stt-live" aria-live="polite"></div>
<!-- 1. SPLASH / LOADING ------------------------------------ -->
<section id="stt-screen-splash" class="screen active">
  <div class="splash-inner">
    <span class="logo-plate"><img src="${logoUrl}" alt="OLGE: Open Library on Green Economy" width="393" height="400" /></span>
    <h2 class="splash-title">Sort the Trash</h2>
    <p class="quote" id="stt-splash-quote">
      “We do not inherit the Earth from our ancestors; we borrow it from our children.”
    </p>
    <div class="loading-bar" id="stt-loading-bar" role="progressbar" aria-label="Loading" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="loading-fill" id="stt-loading-fill"></div></div>
    <p class="loading-text" id="stt-loading-text">Loading…</p>
  </div>
</section>

<!-- 2. HOME ------------------------------------------------- -->
<section id="stt-screen-home" class="screen">
  <div class="home-inner">
    <img class="home-logo" src="${logoUrl}" alt="OLGE" width="393" height="400" />
    <h2 class="home-title">Sort the Trash</h2>
    <p class="home-sub">Sort falling waste into the right bin. Learn as you play!</p>
    <div class="menu">
      <button type="button" class="btn btn-primary" data-action="play">▶ Play Game</button>
      <button type="button" class="btn" data-action="learn">📚 Learn About Waste</button>
      <button type="button" class="btn" data-action="leaderboard">🏆 Leaderboard</button>
      <button type="button" class="btn btn-toggle" data-action="toggle-sound">
        <span id="stt-sound-label">🔊 Sound: On</span>
      </button>
    </div>
    <p class="footer-note">An OLGE sustainability game</p>
  </div>
</section>

<!-- 3. GAMEPLAY -------------------------------------------- -->
<section id="stt-screen-game" class="screen">
  <!-- Heads-up display -->
  <header class="hud">
    <div class="hud-left">
      <span class="lives" role="img" id="stt-hud-lives">❤️❤️❤️</span>
    </div>
    <div class="hud-center">
      <span class="hud-level" id="stt-hud-level">Level 1</span>
      <div class="progress"><div class="progress-fill" id="stt-hud-progress"></div></div>
    </div>
    <div class="hud-right">
      <span class="score" id="stt-hud-score">0</span>
      <button type="button" class="icon-btn" id="stt-btn-pause" aria-label="Pause" title="Pause">⏸</button>
    </div>
  </header>

  <!-- Where items fall -->
  <div class="playfield" id="stt-playfield" tabindex="0" role="application" aria-label="Game. Left and right arrows move the item, down arrow or space drops it. Keys 1 to 4 send it straight to a bin.">
    <!-- Falling item elements get injected here by game.js -->

    <!-- Floating "+points" / streak tooltip -->
    <div class="toast" id="stt-toast" hidden></div>
  </div>

  <!-- The four bins -->
  <div class="bins" id="stt-bins">
    <!-- Bin elements get injected here by game.js based on the level -->
  </div>

  <!-- Streak indicator -->
  <div class="streak-badge" id="stt-streak-badge" hidden></div>

  <!-- "Level N — focus" banner shown at the start of each level -->
  <div class="level-intro" id="stt-level-intro" hidden>
    <div class="level-intro-num" id="stt-level-intro-num">Level 1</div>
    <div class="level-intro-focus" id="stt-level-intro-focus"></div>
  </div>
</section>

<!-- 3b. LEVEL SELECT ---------------------------------------- -->
<section id="stt-screen-levels" class="screen">
  <div class="learn-inner">
    <button type="button" class="back-btn" data-action="home">← Back</button>
    <h2 class="learn-title">Choose a Level</h2>
    <p class="learn-sub">Finish a level to unlock the next one.</p>
    <div class="level-grid" id="stt-level-grid"><!-- filled by ui.js --></div>
  </div>
</section>

<!-- 4. WRONG-BIN MODAL ------------------------------------- -->
<div id="stt-modal-wrong" class="modal" role="dialog" aria-modal="true" hidden>
  <div class="modal-card">
    <div class="modal-emoji" id="stt-wrong-emoji">🚫</div>
    <h2 class="modal-title">Not quite!</h2>
    <p class="modal-item" id="stt-wrong-item"></p>
    <p class="modal-fact" id="stt-wrong-fact"></p>
    <p class="modal-correct" id="stt-wrong-correct"></p>
    <button type="button" class="btn btn-primary" id="stt-btn-wrong-continue">Got it →</button>
  </div>
</div>

<!-- 5. PAUSE MODAL ----------------------------------------- -->
<div id="stt-modal-pause" class="modal" role="dialog" aria-modal="true" hidden>
  <div class="modal-card">
    <h2 class="modal-title">Paused</h2>
    <button type="button" class="btn btn-primary" id="stt-btn-resume">▶ Resume</button>
    <button type="button" class="btn" id="stt-btn-pause-home">🏠 Quit to Home</button>
  </div>
</div>

<!-- 6. RESULTS ------------------------------------------ -->
<section id="stt-screen-stats" class="screen">
  <div class="stats-inner">
    <div class="stats-top">
      <h2 class="stats-title" id="stt-stats-title" tabindex="-1">Level Complete!</h2>
      <div class="rating" id="stt-stats-rating"></div>
    </div>
    <div class="stats-cols">
      <div class="stats-main">
        <div class="stats-grid">
          <div class="stat"><span class="stat-num" id="stt-stat-score">0</span><span class="stat-label">Final score</span></div>
          <div class="stat"><span class="stat-num" id="stt-stat-correct">0</span><span class="stat-label">Correct sorts</span></div>
          <div class="stat"><span class="stat-num" id="stt-stat-mistakes">0</span><span class="stat-label">Mistakes</span></div>
          <div class="stat"><span class="stat-num" id="stt-stat-missed">0</span><span class="stat-label">Missed</span></div>
          <div class="stat"><span class="stat-num" id="stt-stat-best-streak">0</span><span class="stat-label">Best streak</span></div>
          <div class="stat"><span class="stat-num" id="stt-stat-accuracy">0</span><span class="stat-label">Accuracy</span></div>
        </div>
        <form class="save-form" id="stt-save-form" hidden>
          <label for="stt-save-name">Add your score to the leaderboard</label>
          <div class="save-row">
            <input id="stt-save-name" type="text" maxlength="16" autocomplete="off" placeholder="Nickname" aria-describedby="stt-save-hint" />
            <button type="submit" class="btn btn-primary" id="stt-btn-save">Save</button>
          </div>
          <p class="save-hint" id="stt-save-hint">Everyone can see it, so don't use your real name.</p>
        </form>
        <p class="save-status" id="stt-save-status" role="status"></p>
        <div class="stats-buttons">
          <button type="button" class="btn btn-primary" id="stt-btn-next" hidden>➡ Next Level</button>
          <button type="button" class="btn btn-primary" id="stt-btn-retry">🔁 Retry</button>
          <button type="button" class="btn" id="stt-btn-card">🖼️ Share score card</button>
          <button type="button" class="btn" id="stt-btn-stats-home">🏠 Home</button>
        </div>
      </div>
      <div class="review">
        <h3 class="review-title" id="stt-review-title">Worth another look</h3>
        <ul class="review-list" id="stt-review-list"></ul>
      </div>
    </div>
  </div>
</section>

<!-- 7. LEARN ABOUT WASTE ----------------------------------- -->
<section id="stt-screen-learn" class="screen">
  <div class="learn-inner">
    <button type="button" class="back-btn" data-action="home">← Back</button>
    <h2 class="learn-title">Learn About Waste</h2>
    <p class="learn-sub">Tap an item to see why it goes in that bin. Rules differ from place to place, so check yours too.</p>
    <div id="stt-learn-content"><!-- filled by ui.js --></div>
  </div>
</section>

<!-- 8. LEADERBOARD ----------------------------------------- -->
<section id="stt-screen-leaderboard" class="screen">
  <div class="learn-inner">
    <button type="button" class="back-btn" data-action="home">← Back</button>
    <h2 class="learn-title">🏆 Leaderboard</h2>
    <div class="board-tabs" id="stt-board-tabs" role="group" aria-label="Which scores">
      <button type="button" data-board="all" aria-pressed="true">All time</button>
      <button type="button" data-board="week" aria-pressed="false">This week</button>
      <button type="button" data-board="device" aria-pressed="false">This device</button>
    </div>
    <ol id="stt-leaderboard-list" class="leaderboard-list">
      <!-- filled by ui.js -->
    </ol>
    <p class="learn-sub" id="stt-leaderboard-empty" role="status" hidden></p>
  </div>
</section>
</div>

<div class="foot">
  <button type="button" class="mute-link" id="stt-btn-contributors">Contributors</button>
</div>
<dialog id="stt-contributors" class="contributors" aria-labelledby="stt-contributors-title">
  <button type="button" class="dialog-close" aria-label="Close">&times;</button>
  <h2 id="stt-contributors-title">Contributors</h2>
  <p class="contributors-role">Developed by</p>
  <ul>
    <li><a href="https://www.linkedin.com/in/malik-turk/" target="_blank" rel="noopener">Malik Turk</a></li>
    <li><a href="https://www.linkedin.com/in/kevinsequeira/" target="_blank" rel="noopener">Kevin Sequeira</a></li>
  </ul>
  <p class="contributors-role">Inspiration</p>
  <ul>
    <li><a href="https://seas.umich.edu/assets/games/recycle-game/" target="_blank" rel="noopener">Recycle Game by UMich</a></li>
  </ul>
  <p class="contributors-built">Built by OLGE</p>
</dialog>
<dialog id="stt-card" class="contributors card-dialog" aria-labelledby="stt-card-title">
  <button type="button" class="dialog-close" aria-label="Close">&times;</button>
  <h2 id="stt-card-title">Your score card</h2>
  <img id="stt-card-image" alt="" width="1080" height="1080" />
  <div class="card-buttons">
    <button type="button" class="btn btn-primary" id="stt-btn-card-share">Share</button>
    <a class="btn" id="stt-btn-card-save" download="sort-the-trash-score.png">Save image</a>
  </div>
</dialog>
`;
