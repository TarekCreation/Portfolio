/**
 * optimize-images.mjs — convert new raw images into web-ready .webp files.
 * Usage:  npm run optimize-images -- <inputFolder> <outputFolder> [maxWidth] [quality]
 * Example: npm run optimize-images -- ./raw/new-game public/assets/games/new-game 1200 80
 */
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const [input, output, maxW = '1400', q = '80'] = process.argv.slice(2);
if (!input || !output) { console.log('Usage: npm run optimize-images -- <in> <out> [maxWidth] [quality]'); process.exit(1); }
await mkdir(output, { recursive: true });
const files = (await readdir(input)).filter(f => /\.(png|jpe?g|webp|tiff?)$/i.test(f));
for (const f of files) {
  const out = path.join(output, f.replace(/\.[^.]+$/, '.webp').replace(/\s+/g, '-').toLowerCase());
  await sharp(path.join(input, f)).resize({ width: +maxW, withoutEnlargement: true }).webp({ quality: +q }).toFile(out);
  console.log('✓', out);
}
