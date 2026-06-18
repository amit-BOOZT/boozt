import { createCanvas, loadImage } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const input = path.join(root, "public/images/pouch-product.png");
const output = input;

function isBlack(r, g, b) {
  return r < 50 && g < 50 && b < 50;
}

function isWhite(r, g, b) {
  return r > 175 && g > 175 && b > 175;
}

function isBlueGlow(r, g, b) {
  if (isBlack(r, g, b) || isWhite(r, g, b)) return false;
  const lum = (r + g + b) / 3;
  if (b > r + 8 && lum < 220) return true;
  if (b > 90 && r < 120 && g < 160 && lum < 180) return true;
  return false;
}

const image = await loadImage(input);
const canvas = createCanvas(image.width, image.height);
const ctx = canvas.getContext("2d");
ctx.drawImage(image, 0, 0);
const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
const { data, width, height } = imageData;

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];
  if (isBlack(r, g, b) || isBlueGlow(r, g, b)) {
    data[i + 3] = 0;
  }
}

ctx.putImageData(imageData, 0, 0);

let minX = width;
let minY = height;
let maxX = 0;
let maxY = 0;

for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    const alpha = data[(y * width + x) * 4 + 3];
    if (alpha > 0) {
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }
}

const trimWidth = maxX - minX + 1;
const trimHeight = maxY - minY + 1;
const trimmed = createCanvas(trimWidth, trimHeight);
const trimmedCtx = trimmed.getContext("2d");
trimmedCtx.drawImage(canvas, minX, minY, trimWidth, trimHeight, 0, 0, trimWidth, trimHeight);

writeFileSync(output, trimmed.toBuffer("image/png"));
console.log(`Wrote ${output} (${trimWidth}x${trimHeight})`);
