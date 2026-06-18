/**
 * Builds a seamless looping marquee GIF (tin + Hebrew text).
 * Run: node scripts/generate-marquee-gif.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import gifenc from "gifenc";

const { GIFEncoder, quantize, applyPalette } = gifenc;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const WORDS = [
  "אנרגיה מיידית",
  "ללא סוכר",
  "קפאין טבעי",
  "טעים",
  "ללא נפילות אנרגיה",
  "נוח לנשיאה",
  "ריח פה רענן",
];

const VIEW_WIDTH = 1920;
const HEIGHT = 80;
const TIN_SIZE = 52;
const GAP = 28;
const PADDING = 48;
const FRAMES = 96;
const FRAME_DELAY = 4;

const tinPath = path.join(root, "src/assets/boozt-tin.png");
const outPath = path.join(root, "public/images/marquee-loop.gif");

function measureSequence(ctx, tin) {
  ctx.font = '700 22px "Rubik", "Segoe UI", "Arial", sans-serif';
  let width = 0;

  for (const word of WORDS) {
    width += TIN_SIZE + 14 + ctx.measureText(word).width + GAP;
  }

  return width;
}

function drawSequence(ctx, tin, startX) {
  let x = startX;
  const tinTop = (HEIGHT - TIN_SIZE) / 2;
  ctx.font = '700 22px "Rubik", "Segoe UI", "Arial", sans-serif';
  ctx.fillStyle = "#ffffff";
  ctx.textBaseline = "middle";

  for (const word of WORDS) {
    ctx.drawImage(tin, x, tinTop, TIN_SIZE, TIN_SIZE);
    x += TIN_SIZE + 14;
    ctx.fillText(word, x, HEIGHT / 2);
    x += ctx.measureText(word).width + GAP;
  }
}

function drawFrame(ctx, tin, tileWidth, scroll) {
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, VIEW_WIDTH, HEIGHT);

  let x = PADDING - (scroll % tileWidth);
  while (x < VIEW_WIDTH + tileWidth) {
    drawSequence(ctx, tin, x);
    x += tileWidth;
  }
}

async function main() {
  const tin = await loadImage(tinPath);
  const measureCanvas = createCanvas(VIEW_WIDTH, HEIGHT);
  const measureCtx = measureCanvas.getContext("2d");
  const tileWidth = measureSequence(measureCtx, tin) + PADDING;

  const gif = GIFEncoder();
  const rgbaFrames = [];

  for (let frame = 0; frame < FRAMES; frame += 1) {
    const scroll = (frame / FRAMES) * tileWidth;
    const canvas = createCanvas(VIEW_WIDTH, HEIGHT);
    const ctx = canvas.getContext("2d");
    drawFrame(ctx, tin, tileWidth, scroll);
    rgbaFrames.push(ctx.getImageData(0, 0, VIEW_WIDTH, HEIGHT).data);
  }

  const palette = quantize(rgbaFrames[0], 256);
  for (let frame = 0; frame < FRAMES; frame += 1) {
    const index = applyPalette(rgbaFrames[frame], palette);
    gif.writeFrame(index, VIEW_WIDTH, HEIGHT, {
      palette,
      delay: FRAME_DELAY,
      repeat: 0,
    });
  }

  gif.finish();
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, Buffer.from(gif.bytes()));

  console.log(`Marquee GIF saved: ${outPath}`);
  console.log(`Tile width: ${Math.round(tileWidth)}px, frames: ${FRAMES}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
