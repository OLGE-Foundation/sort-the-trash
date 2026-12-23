# 🗑️ Sort the Trash

[![CI](https://github.com/OLGE-Foundation/sort-the-trash/actions/workflows/ci.yml/badge.svg)](https://github.com/OLGE-Foundation/sort-the-trash/actions/workflows/ci.yml)
[![Deploy](https://github.com/OLGE-Foundation/sort-the-trash/actions/workflows/deploy.yml/badge.svg)](https://github.com/OLGE-Foundation/sort-the-trash/actions/workflows/deploy.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)

An educational web game by **OLGE**. Catch falling waste items and drop each one into
the correct bin — **Compost, Recyclable, Hazardous,** or **Non-Recyclable** — and learn
real waste-sorting facts as you play.

## Tech stack

| Layer      | Choice                                              |
| ---------- | --------------------------------------------------- |
| Language   | TypeScript (strict mode)                            |
| Build tool | Vite                                                |
| Rendering  | Vanilla DOM + `requestAnimationFrame` game loop     |
| Audio      | WebAudio API (synthesized — no audio assets)        |
| Styling    | Hand-written CSS, custom properties, mobile-first   |
| Quality    | ESLint (typescript-eslint) + Prettier               |
| CI/CD      | GitHub Actions — lint/typecheck/build on every push |
| Hosting    | GitHub Pages (auto-deploy from `main`)              |

No runtime dependencies — the shipped bundle is just the game (~7 kB gzipped JS).

## Getting started

Requires [Node.js](https://nodejs.org) ≥ 20 (see `.nvmrc`).

```bash
npm install
npm run dev        # dev server with hot reload → http://localhost:5173
```

### All scripts

| Command                | What it does                              |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Dev server with hot module reload         |
| `npm run build`        | Typecheck + production build into `dist/` |
| `npm run preview`      | Serve the production build locally        |
| `npm run typecheck`    | TypeScript type checking only             |
| `npm run lint`         | ESLint                                    |
| `npm run format`       | Format everything with Prettier           |
| `npm run format:check` | Verify formatting (used in CI)            |

## 🎮 How to play

The game supports all three input methods, so it plays well on laptop and phone:

- **Keyboard:** `←` / `→` move the item (hold to slide), `↓` or `Space` drops it, and `1` to `4` send it straight to
  a bin. `Esc` pauses.
- **Mouse:** drag the item and release it near the bins — or just **click a bin** to send it there.
- **Touch:** drag the item with your finger and release near the bins, or tap a bin.

You have **3 lives** per level. Put an item in the wrong bin and you lose one (and learn where it should have gone).
An item you never touch that lands in the wrong bin counts as **missed**: -75 points, but no life lost. Sort enough
items correctly to finish the level. Your score carries over from level to level.

There are 20 levels: 1 to 15 come from the design doc, 16 to 20 tour the kitchen, bathroom, office and a party.
Each level's `spotlight` in `src/data.ts` picks the items that teach its theme.

From **level 11** onward, several items fall at the same time! The glowing item is the one
your keyboard (and bin taps) control — it's always the one closest to the bins.

High scores are saved on your device. On ol-ge.org a player can also put a score on the shared leaderboard under a
nickname; no account or email is needed.

## On ol-ge.org

`wordpress/olge-sort-the-trash/` is a WordPress plugin that puts the game straight into a page (no iframe) with the
shortcode `[olge_sort_the_trash]`. Its `assets/` folder is built and committed: run `npm run build:wordpress` after
any change in `src/` and raise `OLGE_STT_VERSION`.

Shared scores are kept in the site's own database (table `olge_stt_scores`): a nickname, score, level and date.
Entries can be deleted under **Sort the Trash** in the WordPress admin. `includes/class-olge-stt-scores.php` signs the
start of each run and refuses scores that could not have been earned in the time played. If you change scoring,
the number of levels or the spawn gap, change the limits in `score()` too.

Nothing inside the game scrolls by itself and nothing blocks the page's own scrolling. Keep it that way: no
`overflow: auto` on screens, no `touch-action: none` except on the falling items.

## Project structure

```
├── index.html              # standalone page: just loads the game
├── src/
│   ├── main.ts             # entry point: wires engine ↔ UI, button handlers
│   ├── game.ts             # game engine: spawning, physics, input, scoring
│   ├── ui.ts               # screens, HUD, modals, leaderboard, learn page
│   ├── data.ts             # ALL content: bins, items, levels, scoring rules
│   ├── art.ts              # drawings for items without a fitting emoji
│   ├── scores.ts           # shared and on-device leaderboards
│   ├── card.ts             # the score card image
│   ├── markup.ts           # the HTML of every screen
│   ├── storage.ts          # saving in the browser
│   ├── sound.ts            # synthesized sound effects (WebAudio)
│   └── style.css           # all styling
├── public/                 # static assets served as-is
└── .github/workflows/      # CI + GitHub Pages deploy
```

### Adding content

All game content lives in [`src/data.ts`](src/data.ts) — separate from the engine on purpose.

**New waste item** — add one object to `ITEMS`:

```ts
{ name: "Plastic Straw", emoji: "🥤", bin: "nonRecyclable", fact: "Straws are too small and light to recycle." },
```

**Tweak or add a level** — each entry in `LEVELS` is one line:

```ts
{
  level: 16,                   // its number
  speed: 270,                  // bigger = falls faster (pixels per second)
  itemsToSort: 90,             // correct sorts needed to finish
  concurrent: 3,               // how many items fall at the same time
  allowedBins: ALL_BINS,       // or BASIC_BINS, or a custom list
  focus: "Your new challenge", // shown in the level-start banner
},
```

Only items whose `bin` is in `allowedBins` appear, so a level is always solvable.
The types (`WasteItem`, `Level`, `BinId`) catch mistakes at compile time.

## Deployment

### GitHub Pages (configured)

Every push to `main` builds and deploys automatically via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

One-time setup after pushing the repo to GitHub:

1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.

The site goes live at `https://<owner>.github.io/sort-the-trash/`.

### Vercel / Netlify

Also works out of the box — both auto-detect Vite:

- **Build command:** `npm run build`
- **Output directory:** `dist`

## Roadmap

- Real artwork (drop files into `public/`, swap the emoji)
- Online global leaderboard (needs a small backend)
- Unit tests for the scoring engine (Vitest slots straight into this setup)

---

© OLGE — an OLGE sustainability game.
