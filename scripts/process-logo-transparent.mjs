import { createCanvas, loadImage } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const input = path.join(root, "public/images/boozt-logo.png");
const output = path.join(root, "public/images/boozt-logo-transparent.png");

const image = await loadImage(input);
const canvas = createCanvas(image.width, image.height);
const ctx = canvas.getContext("2d");

ctx.drawImage(image, 0, 0);
const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
const { data } = imageData;

for (let i = 0; i < data.length; i += 4) {
  const r = data[i];
  const g = data[i + 1];
  const b = data[i + 2];

  if (r < 36 && g < 36 && b < 36) {
    data[i + 3] = 0;
  }
}

ctx.putImageData(imageData, 0, 0);

let minX = canvas.width;
let minY = canvas.height;
let maxX = 0;
let maxY = 0;

for (let y = 0; y < canvas.height; y += 1) {
  for (let x = 0; x < canvas.width; x += 1) {
    const alpha = data[(y * canvas.width + x) * 4 + 3];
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
console.log(`Wrote ${output}`);
