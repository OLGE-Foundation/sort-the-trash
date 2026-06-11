# 🗑️ Sort the Trash

An educational web game by OLGE. Catch falling waste items and drop each one into
the correct bin — **Compost, Recyclable, Hazardous,** or **Non-Recyclable** — and learn
real waste-sorting facts as you play.

This is built with plain HTML, CSS, and JavaScript. **No installs, no build tools.**
If you've never made a game before, you're in the right place — everything is commented.

---

## ▶️ How to play it (run the game)

You have two easy options.

### Option A — just double-click (quickest)
Open the folder and double-click **`index.html`**. It opens in your web browser. Done.

### Option B — tiny local server (recommended)
A local server makes fonts and files load cleanly and behaves exactly like a real website.
Open the Terminal app, then paste these two lines:

```bash
cd ~/sort-the-trash
python3 -m http.server 8000
```

Now open your browser to **http://localhost:8000**. To stop the server, press `Ctrl + C`
in the Terminal.

> Tip: To play on your **phone**, run Option B and, while your phone is on the same
> Wi-Fi, visit `http://<your-computer-ip>:8000`. (Find your IP in System Settings → Wi-Fi → Details.)

---

## 🎮 Controls

The game works with all three, so it plays well on a laptop or a phone:

- **Keyboard:** `←` / `→` move the item, `↓` or `Space` drops it instantly.
- **Mouse:** drag the item and release it near the bins — or just **click a bin** to send it there.
- **Touch (phone):** drag the item with your finger and release near the bins, or tap a bin.

You have **3 lives** per level. Put an item in the wrong bin and you lose one (and learn
where it should have gone). Sort enough items correctly to finish the level — your score
carries over from level to level.

From **level 11** onward, several items fall at the same time! The glowing item is the one
your keyboard (and bin taps) control — it's always the one closest to the bins.

---

## 📁 What's in this folder

```
sort-the-trash/
├── index.html      ← the page itself (all the screens live here)
├── css/style.css   ← colors, fonts, layout
├── js/
│   ├── data.js     ← THE CONTENT: items, bins, levels, facts, scoring  ⭐ edit this
│   ├── sound.js    ← synthesized sound effects (no audio files needed)
│   ├── game.js     ← the game engine (falling, input, scoring)
│   ├── ui.js       ← screens, popups, level select, leaderboard
│   └── main.js     ← connects everything and makes buttons work
├── assets/         ← (empty) put real logo/images/sounds here later
└── README.md       ← this file
```

The only file you need to touch to add content is **`js/data.js`**.

---

## ✏️ How to add your own stuff (no experience needed)

Open **`js/data.js`** in any text editor. Each change below is just copy-paste-edit.

### Add a new trash item
Find the `ITEMS` list and add a line like the others:

```js
{ name: "Plastic Straw", emoji: "🥤", bin: "nonRecyclable", fact: "Straws are too small and light to recycle." },
```

- `name` — what the player sees
- `emoji` — its picture (pick any emoji)
- `bin` — the correct bin: `"compost"`, `"recyclable"`, `"hazardous"`, or `"nonRecyclable"`
- `fact` — the educational note shown after sorting

### Tweak or add a level (all 15 are included)
Find the `LEVELS` list — each level is one line. The knobs:

```js
{
  level: 16,                  // its number
  speed: 270,                 // bigger = falls faster (pixels per second)
  itemsToSort: 90,            // correct sorts needed to finish
  concurrent: 3,              // how many items fall at the same time
  allowedBins: ALL_BINS,      // or BASIC_BINS, or a custom list
  focus: "Your new challenge",// shown in the level-start banner
},
```

Only items whose `bin` is in `allowedBins` will appear, so a level is always solvable.

### Use real images instead of emoji (optional, later)
Put image files in `assets/` and we can swap the emoji for `<img>` tags. Ask and it's a
small change — the structure is already set up for it.

---

## 🏆 Scores

High scores are saved **on your device** (in the browser) and shown on the Leaderboard.
Nothing is sent anywhere — no internet or accounts needed. A shared online leaderboard
can be added later if you want one.

---

## 🚧 What's built vs. what's next

**Built now (the complete game):**
- All **15 levels** from the design doc, with a level-select screen that remembers your progress
- Falling items (2–3 at once on later levels!), 4 bins, 3 lives, scoring with streak/speed/perfect bonuses
- Correct & wrong feedback with educational facts, level-intro banners, confetti on wins
- Synthesized **sound effects** (toggle on the Home screen)
- Keyboard, mouse, and touch controls; local leaderboard; auto-pause when you switch tabs

**Easy to add later:**
- Real artwork (drop into `assets/`, swap the emoji)
- Online global leaderboard (needs a small server)
