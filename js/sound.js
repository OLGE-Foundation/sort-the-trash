/* ============================================================
   sound.js — tiny synthesized sound effects.

   No audio files needed: we generate short beeps and chimes with
   the browser's built-in WebAudio API. The Home-screen sound
   toggle (saved in localStorage) silences everything.
   ============================================================ */

const Sound = (() => {
  const KEY = "sortTheTrash.sound";
  let ctx = null;

  function enabled() {
    return localStorage.getItem(KEY) !== "off";
  }

  // Browsers only allow audio after a user gesture (a click/tap),
  // so main.js calls ensure() from the Play button.
  function ensure() {
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume();
    } catch (_) { /* no audio support — game still works silently */ }
  }

  // Play one note: frequency (Hz), start delay (s), duration (s)
  function note(freq, when, dur, type = "sine", vol = 0.12) {
    if (!enabled()) return;
    ensure();
    if (!ctx) return;
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  /* ---- The game's sound vocabulary ---- */
  const correct = (fast) => {
    note(660, 0, 0.12, "triangle");
    note(880, 0.09, 0.16, "triangle");
    if (fast) note(1320, 0.18, 0.12, "triangle", 0.08); // extra sparkle for speed bonus
  };
  const wrong = () => {
    note(220, 0, 0.25, "sawtooth", 0.1);
    note(160, 0.12, 0.3, "sawtooth", 0.1);
  };
  const streak = () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.07, 0.12, "square", 0.07));
  const win    = () => [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * 0.12, 0.25, "triangle"));
  const lose   = () => [392, 330, 262, 196].forEach((f, i) => note(f, i * 0.15, 0.3, "sine"));

  return { ensure, enabled, correct, wrong, streak, win, lose };
})();
