import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const inputDir = "raw-images";
const outputDir = "public/images";
fs.mkdirSync(outputDir, { recursive: true });

for (const file of fs.readdirSync(inputDir)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const base = path.parse(file).name;
  await sharp(path.join(inputDir, file))
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 78 })
    .toFile(path.join(outputDir, `${base}.webp`));
}