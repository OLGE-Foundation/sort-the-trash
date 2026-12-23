/* ============================================================
   card.ts — draws the score card a player can share or save.
   ============================================================ */

import logoUrl from "./olge-logo.webp?inline";

export interface CardData {
  score: number;
  rating: string;
  level: number;
  correct: number;
  accuracy: number;
  name: string;
}

const SIZE = 1080;

export async function drawCard(d: CardData): Promise<Blob> {
  const logo = new Image();
  logo.src = logoUrl;
  await Promise.all([
    logo.decode(),
    document.fonts.load('700 40px "Manrope"'),
    document.fonts.load('600 40px "Manrope"'),
  ]);

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const c = canvas.getContext("2d")!;
  const mid = SIZE / 2;

  const sky = c.createLinearGradient(0, 0, SIZE, SIZE);
  sky.addColorStop(0, "#206135");
  sky.addColorStop(1, "#2f8c4f");
  c.fillStyle = sky;
  c.fillRect(0, 0, SIZE, SIZE);
  c.fillStyle = "#f5f9ff";
  c.beginPath();
  c.roundRect(50, 50, SIZE - 100, SIZE - 100, 48);
  c.fill();

  c.textAlign = "center";
  const text = (t: string, y: number, size: number, color: string, weight = 700, x = mid): void => {
    c.fillStyle = color;
    let px = size;
    do c.font = `${weight} ${px}px Manrope, sans-serif`;
    while (c.measureText(t).width > SIZE - 180 && (px -= 2) > 20);
    c.fillText(t, x, y);
  };

  c.drawImage(logo, mid - 98, 90, 196, 200);
  text("Sort the Trash", 370, 64, "#206135");
  text(d.name ? `${d.name} scored` : "I scored", 440, 36, "#4b5563", 600);
  text(d.score.toLocaleString(), 590, 150, "#1b2733");

  c.fillStyle = "#33cccc";
  c.beginPath();
  c.roundRect(mid - 290, 635, 580, 84, 42);
  c.fill();
  text(d.rating, 691, 40, "#06343a");

  const facts: [string, string][] = [
    [String(d.level), "Level reached"],
    [String(d.correct), "Correct sorts"],
    [`${d.accuracy}%`, "Accuracy"],
  ];
  facts.forEach(([value, label], i) => {
    const x = mid + (i - 1) * 290;
    text(value, 828, 64, "#206135", 700, x);
    text(label, 872, 28, "#4b5563", 600, x);
  });

  text("Can you beat it? Play free at ol-ge.org", 970, 34, "#4b5563", 600);

  return new Promise((done, fail) =>
    canvas.toBlob((b) => (b ? done(b) : fail(new Error("No image"))), "image/png"),
  );
}
