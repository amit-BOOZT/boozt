/**
 * Copies flavor tin images and generates transparent variants for layered cards.
 * Run: node scripts/process-flavor-images.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createCanvas, loadImage } from "@napi-rs/canvas";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const imagesDir = path.join(root, "public/images");
const assetsDir = path.join(
  process.env.USERPROFILE || "",
  ".cursor",
  "projects",
  "c-Users-amit1-OneDrive-Desktop",
  "assets",
);

const FLAVORS = [
  {
    dest: "flavor-mint.png",
    transparentDest: "flavor-mint-transparent.png",
    src: "c__Users_amit1_AppData_Roaming_Cursor_User_workspaceStorage_7a51632714450d8b8c8839daeb09dfce_images_Packaging_mockup__22_-8514dc47-d6fe-4793-8abe-5b59aa68bc22.png",
  },
  {
    dest: "flavor-bubblegum.png",
    transparentDest: "flavor-bubblegum-transparent.png",
    src: "c__Users_amit1_AppData_Roaming_Cursor_User_workspaceStorage_7a51632714450d8b8c8839daeb09dfce_images_Packaging_mockup__20_-b0ae5cf0-a2c1-41c2-838b-0b4637f0f774.png",
  },
  {
    dest: "flavor-watermelon.png",
    transparentDest: "flavor-watermelon-transparent.png",
    src: "c__Users_amit1_AppData_Roaming_Cursor_User_workspaceStorage_7a51632714450d8b8c8839daeb09dfce_images_Packaging_mockup__21_-8c5ed85a-1c2a-4433-b777-d1ab8eb3330c.png",
  },
];

const BACKGROUND_THRESHOLD = 34;

function isBackgroundPixel(r, g, b, a) {
  if (a === 0) return true;
  return Math.max(r, g, b) <= BACKGROUND_THRESHOLD;
}

function removeBlackBackground(image) {
  const canvas = createCanvas(image.width, image.height);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(image, 0, 0);

  const { width, height } = canvas;
  const imageData = ctx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const visited = new Uint8Array(width * height);
  const queue = [];

  const pushIfBackground = (x, y) => {
    const index = y * width + x;
    if (visited[index]) return;

    const offset = index * 4;
    if (!isBackgroundPixel(data[offset], data[offset + 1], data[offset + 2], data[offset + 3])) {
      return;
    }

    visited[index] = 1;
    queue.push(index);
  };

  for (let x = 0; x < width; x += 1) {
    pushIfBackground(x, 0);
    pushIfBackground(x, height - 1);
  }

  for (let y = 0; y < height; y += 1) {
    pushIfBackground(0, y);
    pushIfBackground(width - 1, y);
  }

  while (queue.length > 0) {
    const index = queue.pop();
    const x = index % width;
    const y = (index - x) / width;
    const offset = index * 4;
    data[offset + 3] = 0;

    if (x > 0) pushIfBackground(x - 1, y);
    if (x < width - 1) pushIfBackground(x + 1, y);
    if (y > 0) pushIfBackground(x, y - 1);
    if (y < height - 1) pushIfBackground(x, y + 1);
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas.toBuffer("image/png");
}

function copyFlavor({ src, dest }) {
  const sourcePath = path.join(assetsDir, src);
  const outputPath = path.join(imagesDir, dest);

  if (!fs.existsSync(sourcePath)) {
    return outputPath;
  }

  fs.mkdirSync(imagesDir, { recursive: true });
  fs.copyFileSync(sourcePath, outputPath);
  console.log(`Copied: ${outputPath}`);
  return outputPath;
}

async function writeTransparentVariant(sourcePath, transparentDest) {
  const outputPath = path.join(imagesDir, transparentDest);
  const image = await loadImage(sourcePath);
  const buffer = removeBlackBackground(image);
  fs.writeFileSync(outputPath, buffer);
  console.log(`Transparent: ${outputPath}`);
}

async function main() {
  fs.mkdirSync(imagesDir, { recursive: true });

  for (const flavor of FLAVORS) {
    const copiedPath = copyFlavor(flavor);
    const sourcePath = fs.existsSync(copiedPath)
      ? copiedPath
      : path.join(imagesDir, flavor.dest);

    if (!fs.existsSync(sourcePath)) {
      throw new Error(`Source image not found: ${sourcePath}`);
    }

    await writeTransparentVariant(sourcePath, flavor.transparentDest);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
