// Builds every image the site shows.
//
// Reads content/photos.json, takes each source file from assets/raw, applies
// its crop, and writes AVIF, WebP and one JPEG fallback into public/img at the
// widths listed in the config. It also writes content/photos.generated.json,
// which the Photo component reads for srcset, width and height.
//
// Source files in assets/raw are never deployed. sharp drops their metadata
// (camera, location) from everything it writes.
//
// Runs before `npm run dev` and `npm run build`. Run it by hand with
// `npm run images`.

import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const configPath = path.join(root, "content/photos.json");
const manifestPath = path.join(root, "content/photos.generated.json");
const rawDir = path.join(root, "assets/raw");
const outDir = path.join(root, "public/img");

const FALLBACK_MAX_WIDTH = 1080;

async function modifiedAt(file) {
  try {
    return (await stat(file)).mtimeMs;
  } catch {
    return 0;
  }
}

const config = JSON.parse(await readFile(configPath, "utf8"));
const configTime = await modifiedAt(configPath);
const scriptTime = await modifiedAt(fileURLToPath(import.meta.url));
await mkdir(outDir, { recursive: true });

const manifest = {};
let written = 0;
let reused = 0;

for (const photo of config.photos) {
  const sourcePath = path.join(rawDir, photo.file);
  const sourceTime = await modifiedAt(sourcePath);
  if (sourceTime === 0) {
    throw new Error(`Missing source image: assets/raw/${photo.file}`);
  }
  const newestInput = Math.max(sourceTime, configTime, scriptTime);

  // Apply the camera's rotation first, so crops and sizes match what you see.
  const upright = await sharp(sourcePath)
    .rotate()
    .toBuffer({ resolveWithObject: true });
  const crop = photo.crop ?? { left: 0, top: 0, width: 1, height: 1 };
  const region = {
    left: Math.round(crop.left * upright.info.width),
    top: Math.round(crop.top * upright.info.height),
    width: Math.round(crop.width * upright.info.width),
    height: Math.round(crop.height * upright.info.height),
  };
  region.width = Math.min(region.width, upright.info.width - region.left);
  region.height = Math.min(region.height, upright.info.height - region.top);

  // Never upscale: use the configured widths below the source width, plus the
  // source width itself when it is smaller than the largest configured width.
  const largest = Math.max(...config.widths);
  const widths = [
    ...new Set([
      ...config.widths.filter((w) => w < region.width),
      Math.min(region.width, largest),
    ]),
  ];

  const variants = [];
  for (const width of widths) {
    const height = Math.round((region.height / region.width) * width);
    const base = `${photo.id}-${width}`;
    for (const format of ["avif", "webp"]) {
      const file = path.join(outDir, `${base}.${format}`);
      if ((await modifiedAt(file)) > newestInput) {
        reused += 1;
        continue;
      }
      const pipeline = sharp(upright.data).extract(region).resize({ width });
      if (format === "avif") {
        await pipeline.avif({ quality: 55, effort: 3 }).toFile(file);
      } else {
        await pipeline.webp({ quality: 78 }).toFile(file);
      }
      written += 1;
    }
    variants.push({
      width,
      height,
      avif: `/img/${base}.avif`,
      webp: `/img/${base}.webp`,
    });
  }

  // One JPEG for browsers that read neither AVIF nor WebP.
  const fallbackWidth = Math.max(
    ...widths.filter((w) => w <= FALLBACK_MAX_WIDTH),
    Math.min(...widths),
  );
  const fallbackFile = path.join(outDir, `${photo.id}-${fallbackWidth}.jpg`);
  if ((await modifiedAt(fallbackFile)) > newestInput) {
    reused += 1;
  } else {
    await sharp(upright.data)
      .extract(region)
      .resize({ width: fallbackWidth })
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(fallbackFile);
    written += 1;
  }

  const last = variants[variants.length - 1];
  manifest[photo.id] = {
    alt: photo.alt,
    width: last.width,
    height: last.height,
    fallback: `/img/${photo.id}-${fallbackWidth}.jpg`,
    variants,
  };
}

// The picture a shared link shows (Open Graph): 1200x630, cut from one photo.
// This is the one place the script may enlarge an image, because the size is fixed.
if (config.share) {
  const sourcePath = path.join(rawDir, config.share.file);
  const sourceTime = await modifiedAt(sourcePath);
  if (sourceTime === 0) {
    throw new Error(`Missing source image: assets/raw/${config.share.file}`);
  }
  const shareFile = path.join(outDir, "og.jpg");
  if ((await modifiedAt(shareFile)) > Math.max(sourceTime, configTime, scriptTime)) {
    reused += 1;
  } else {
    const upright = await sharp(sourcePath)
      .rotate()
      .toBuffer({ resolveWithObject: true });
    const crop = config.share.crop ?? { left: 0, top: 0, width: 1, height: 1 };
    const left = Math.round(crop.left * upright.info.width);
    const top = Math.round(crop.top * upright.info.height);
    await sharp(upright.data)
      .extract({
        left,
        top,
        width: Math.min(
          Math.round(crop.width * upright.info.width),
          upright.info.width - left,
        ),
        height: Math.min(
          Math.round(crop.height * upright.info.height),
          upright.info.height - top,
        ),
      })
      .resize({ width: 1200, height: 630, fit: "cover" })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(shareFile);
    written += 1;
  }
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
console.log(
  `images: ${config.photos.length} photos, ${written} files written, ${reused} already up to date`,
);
