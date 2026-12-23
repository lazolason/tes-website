#!/usr/bin/env node
/**
 * Image optimisation and responsive variant generator for static export.
 *
 * Run with: npm run optimize-images
 *
 * 1. Recompresses oversized raster images in public/ in place (same filenames).
 * 2. Generates WebP variants for images rendered through next/image using the
 *    custom loader in lib/imageLoader.ts.
 */
const sharp = require('sharp');
const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

const PUBLIC_DIR = path.join(__dirname, '../public');
const RESPONSIVE_DIR = path.join(PUBLIC_DIR, 'images/responsive');

const WIDTHS = [160, 320, 480, 768, 1280, 1920];

// Keep in sync with the images rendered through <Image> components.
const RESPONSIVE_SOURCES = [
  'power-gen.webp',
  'mining-vertical.webp',
  'hvac-vertical.webp',
  'control-room.webp',
  'industrial-plant.webp',
  'dosing-skid.webp',
  'iot-dashboard.webp',
  'verification.webp',
  'power-station-clean.webp',
  'power-energy-v2.webp',
  'mining-v2.webp',
  'schematics/data-centre-v2.webp',
  'cooling-loop-schematic.webp',
  'biofilm-texture.webp',
  'dosing-controller-internal.jpg',
  'dosing-site-setup.jpg',
  'images/hero/before-fouled-tubes-v3.webp',
  'images/hero/after-clean-tubes-v3.webp',
];

const MAX_WIDTH = 1600;

async function walk(dir) {
  const entries = await fsp.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else {
      files.push(fullPath);
    }
  }

  return files;
}

async function optimiseInPlace(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const relative = path.relative(PUBLIC_DIR, filePath).replaceAll(path.sep, '/');

  if (relative.startsWith('images/responsive/')) return;
  if (!['.webp', '.jpg', '.jpeg', '.png'].includes(ext)) return;

  const before = await fsp.stat(filePath);
  // Leave small assets and icons untouched.
  if (before.size < 60 * 1024) return;
  if (ext === '.png' && !relative.startsWith('og/')) return;

  let pipeline = sharp(filePath).rotate();
  const meta = await pipeline.metadata();

  if (meta.width && meta.width > MAX_WIDTH) {
    pipeline = pipeline.resize({ width: MAX_WIDTH, withoutEnlargement: true });
  }

  if (ext === '.webp') {
    pipeline = pipeline.webp({ quality: 72, effort: 6 });
  } else if (ext === '.png') {
    // Open Graph cards: palette PNG keeps broad social-network support while
    // cutting size significantly.
    pipeline = pipeline.png({ compressionLevel: 9, palette: true, quality: 85, effort: 7 });
  } else {
    pipeline = pipeline.jpeg({ quality: 76, mozjpeg: true, progressive: true });
  }

  const output = await pipeline.toBuffer();
  if (output.length < before.size * 0.95) {
    await fsp.writeFile(filePath, output);
    console.log(
      `  optimised ${relative}: ${Math.round(before.size / 1024)} KB -> ${Math.round(output.length / 1024)} KB`,
    );
  }
}

async function generateResponsive(sourceRelative) {
  const sourcePath = path.join(PUBLIC_DIR, sourceRelative);
  if (!fs.existsSync(sourcePath)) {
    console.warn(`  skip missing source ${sourceRelative}`);
    return;
  }

  const parsed = path.parse(sourceRelative);
  const outDir = path.join(RESPONSIVE_DIR, parsed.dir);
  await fsp.mkdir(outDir, { recursive: true });

  const meta = await sharp(sourcePath).metadata();
  const sourceWidth = meta.width || MAX_WIDTH;
  let total = 0;

  for (const width of WIDTHS) {
    const targetWidth = Math.min(width, sourceWidth);
    const outFile = path.join(outDir, `${parsed.name}-${width}.webp`);
    await sharp(sourcePath)
      .resize({ width: targetWidth, withoutEnlargement: true })
      .webp({ quality: 72, effort: 5 })
      .toFile(outFile);
    total += (await fsp.stat(outFile)).size;
  }

  console.log(
    `  variants ${sourceRelative}: ${WIDTHS.length} widths, ${Math.round(total / 1024)} KB total`,
  );
}

async function main() {
  console.log('Optimising raster images in public/ ...');
  const files = await walk(PUBLIC_DIR);
  for (const file of files) {
    await optimiseInPlace(file);
  }

  console.log('Generating responsive variants for <Image> assets ...');
  for (const source of RESPONSIVE_SOURCES) {
    await generateResponsive(source);
  }

  console.log('Done.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
