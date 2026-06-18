import { createCanvas, loadImage } from "@napi-rs/canvas";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const input =
  process.argv[2] ||
  path.join(process.env.USERPROFILE || "", "Downloads/ChatGPT Image May 28, 2026, 01_30_30 AM.png");
const output = path.join(root, "public/images/pouch-product.png");

const image = await loadImage(input);
const canvas = createCanvas(image.width, image.height);
const ctx = canvas.getContext("2d");
ctx.drawImage(image, 0, 0);
const { data, width, height } = ctx.getImageData(0, 0, image.width, image.height);

let minX = width;
let minY = height;
let maxX = 0;
let maxY = 0;

const xStart = Math.floor(width * 0.36);
const xEnd = Math.ceil(width * 0.64);

for (let y = 0; y < height; y += 1) {
  for (let x = xStart; x < xEnd; x += 1) {
    const i = (y * width + x) * 4;
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    if (r > 185 && g > 185 && b > 185) {
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }
}

const padX = 12;
const padY = 16;
minX = Math.max(0, minX - padX);
minY = Math.max(0, minY - padY);
maxX = Math.min(width - 1, maxX + padX);
maxY = Math.min(height - 1, maxY + padY);

const cropWidth = maxX - minX + 1;
const cropHeight = maxY - minY + 1;
const cropped = createCanvas(cropWidth, cropHeight);
const croppedCtx = cropped.getContext("2d");
croppedCtx.drawImage(canvas, minX, minY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);

writeFileSync(output, cropped.toBuffer("image/png"));
console.log(`Wrote ${output} (${cropWidth}x${cropHeight})`);
