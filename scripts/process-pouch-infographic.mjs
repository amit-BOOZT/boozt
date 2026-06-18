import { createCanvas, loadImage } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const input = path.join(root, "public/images/pouch-infographic.png");
const output = path.join(root, "public/images/pouch-infographic.png");

function isBlack(r, g, b) {
  return r < 48 && g < 48 && b < 48;
}

function isWhite(r, g, b) {
  return r > 168 && g > 168 && b > 168;
}

function isUiAccent(r, g, b) {
  return g > 145 && b > 170 && r < 90;
}

function isLightningPixel(r, g, b) {
  if (isBlack(r, g, b) || isWhite(r, g, b) || isUiAccent(r, g, b)) {
    return false;
  }

  const lum = (r + g + b) / 3;

  if (b > r + 18 && b > g + 5 && lum < 175) {
    return true;
  }

  if (b > 110 && r < 115 && g < 145 && lum < 220) {
    return true;
  }

  return false;
}

function canFloodRemove(r, g, b) {
  if (isBlack(r, g, b) || isWhite(r, g, b) || isUiAccent(r, g, b)) {
    return false;
  }

  return b > r + 8 && b > 85;
}

function idx(x, y, width) {
  return (y * width + x) * 4;
}

const image = await loadImage(input);
const canvas = createCanvas(image.width, image.height);
const ctx = canvas.getContext("2d");

ctx.drawImage(image, 0, 0);
const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
const { data, width, height } = imageData;
const remove = new Uint8Array(width * height);

for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    const i = idx(x, y, width);
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    if (isBlack(r, g, b) || isLightningPixel(r, g, b)) {
      remove[y * width + x] = 1;
    }
  }
}

const seeds = [];
for (let x = 0; x < width; x += 1) {
  seeds.push([x, 0]);
  seeds.push([x, height - 1]);
}
for (let y = 0; y < height; y += 1) {
  seeds.push([0, y]);
  seeds.push([width - 1, y]);
}

const queue = [];
for (const [x, y] of seeds) {
  const p = y * width + x;
  if (remove[p]) continue;
  const i = idx(x, y, width);
  if (canFloodRemove(data[i], data[i + 1], data[i + 2])) {
    remove[p] = 1;
    queue.push([x, y]);
  }
}

while (queue.length > 0) {
  const [x, y] = queue.pop();
  for (const [nx, ny] of [
    [x + 1, y],
    [x - 1, y],
    [x, y + 1],
    [x, y - 1],
  ]) {
    if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
    const p = ny * width + nx;
    if (remove[p]) continue;
    const i = idx(nx, ny, width);
    if (canFloodRemove(data[i], data[i + 1], data[i + 2])) {
      remove[p] = 1;
      queue.push([nx, ny]);
    }
  }
}

for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    if (remove[y * width + x]) {
      const i = idx(x, y, width);
      data[i + 3] = 0;
    }
  }
}

// Remove leftover glow streaks in the far top-right corner.
for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    if (x < width * 0.72 || y > height * 0.14) continue;
    const i = idx(x, y, width);
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (data[i + 3] === 0 || isWhite(r, g, b)) continue;
    if (b > r && b > 60) {
      data[i + 3] = 0;
    }
  }
}

// Remove stray spark near the bottom-right edge.
for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    if (x < width * 0.68 || y < height * 0.72 || y > height * 0.8) continue;
    const i = idx(x, y, width);
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (data[i + 3] === 0 || isWhite(r, g, b) || isUiAccent(r, g, b)) continue;
    if (b > r + 8 && b > 70 && g < 140) {
      data[i + 3] = 0;
    }
  }
}

ctx.putImageData(imageData, 0, 0);

let minX = width;
let minY = height;
let maxX = 0;
let maxY = 0;

for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    const alpha = data[idx(x, y, width) + 3];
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
