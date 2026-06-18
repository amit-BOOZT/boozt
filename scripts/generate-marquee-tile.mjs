/**
 * Generates a single seamless marquee tile PNG + metadata for CSS background animation.
 * Run: node scripts/generate-marquee-tile.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createCanvas, GlobalFonts, loadImage } from "@napi-rs/canvas";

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

const SCALE = 3;
const DISPLAY_HEIGHT = 84;
const DISPLAY_TIN = 58;
const HEIGHT = DISPLAY_HEIGHT * SCALE;
const TIN_SIZE = DISPLAY_TIN * SCALE;
const GAP = 28 * SCALE;
const FONT_SIZE = 24 * SCALE;
const TEXT_GAP = 14 * SCALE;
const LETTER_SPACING = 0.05 * FONT_SIZE;
const FONT_FAMILY = "Rubik Marquee";

const tinPath = path.join(root, "src/assets/boozt-tin.png");
const fontPath = path.join(
  root,
  "node_modules/@fontsource/rubik/files/rubik-hebrew-600-normal.woff2",
);
const pngOut = path.join(root, "public/images/marquee-tile.png");
const metaOut = path.join(root, "src/generated/marquee-meta.js");

if (!GlobalFonts.registerFromPath(fontPath, FONT_FAMILY)) {
  throw new Error(`Failed to register font: ${fontPath}`);
}

const FONT = `600 ${FONT_SIZE}px "${FONT_FAMILY}"`;

function applyTextStyle(ctx) {
  ctx.font = FONT;
  ctx.textBaseline = "middle";
  ctx.letterSpacing = `${LETTER_SPACING}px`;
}

function measureWordWidth(ctx, word) {
  return ctx.measureText(word).width;
}

function measureTileWidth(ctx) {
  applyTextStyle(ctx);
  let width = 0;

  for (const word of WORDS) {
    width += TIN_SIZE + TEXT_GAP + measureWordWidth(ctx, word) + GAP;
  }

  return Math.ceil(width);
}

function drawPremiumText(ctx, word, x, y) {
  const textWidth = measureWordWidth(ctx, word);
  const gradient = ctx.createLinearGradient(x, y - FONT_SIZE * 0.45, x + textWidth, y + FONT_SIZE * 0.45);
  gradient.addColorStop(0, "#f1f5f9");
  gradient.addColorStop(0.5, "#ffffff");
  gradient.addColorStop(1, "#e2e8f0");

  ctx.save();
  ctx.shadowColor = "rgba(56, 189, 248, 0.18)";
  ctx.shadowBlur = 6 * (SCALE / 3);
  ctx.fillStyle = gradient;
  ctx.fillText(word, x, y);
  ctx.restore();
}

function drawTile(tin, tileWidth) {
  const canvas = createCanvas(tileWidth, HEIGHT);
  const ctx = canvas.getContext("2d");
  let x = 0;
  const tinTop = (HEIGHT - TIN_SIZE) / 2;

  applyTextStyle(ctx);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  for (const word of WORDS) {
    ctx.drawImage(tin, x, tinTop, TIN_SIZE, TIN_SIZE);
    x += TIN_SIZE + TEXT_GAP;
    drawPremiumText(ctx, word, x, HEIGHT / 2);
    x += measureWordWidth(ctx, word) + GAP;
  }

  return canvas.toBuffer("image/png", { compressionLevel: 6 });
}

async function main() {
  const tin = await loadImage(tinPath);
  const measureCanvas = createCanvas(1, 1);
  const measureCtx = measureCanvas.getContext("2d");
  const tileWidth = measureTileWidth(measureCtx);
  const tileBuffer = drawTile(tin, tileWidth);

  fs.mkdirSync(path.dirname(pngOut), { recursive: true });
  fs.mkdirSync(path.dirname(metaOut), { recursive: true });
  fs.writeFileSync(pngOut, tileBuffer);

  const displayWidth = Math.round(tileWidth / SCALE);
  fs.writeFileSync(
    metaOut,
    `export const MARQUEE_TILE_WIDTH = ${displayWidth};\nexport const MARQUEE_TILE_HEIGHT = ${DISPLAY_HEIGHT};\n`,
  );

  console.log(`Tile PNG: ${pngOut}`);
  console.log(`Display tile width: ${displayWidth}px, height: ${DISPLAY_HEIGHT}px`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
