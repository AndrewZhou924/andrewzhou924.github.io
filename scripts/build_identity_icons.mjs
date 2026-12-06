/** Render the website's SVG mark into its browser and home-screen icon formats.
 * Set RUNTIME_NODE_MODULES to a directory containing sharp, then run with Node.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const require = createRequire(import.meta.url);
const sharp = require(require.resolve('sharp', {paths: [process.env.RUNTIME_NODE_MODULES || process.cwd()]}));
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = await fs.readFile(path.join(root, 'images/site-mark.svg'));
const sizes = new Map([[16, 'favicon-16x16.png'], [32, 'favicon-32x32.png'], [180, 'apple-touch-icon.png'], [192, 'android-chrome-192x192.png'], [512, 'android-chrome-512x512.png']]);
const render = size => sharp(source, {density: 768}).resize(size, size).png().toBuffer();
for (const [size, name] of sizes) {
  let pipeline = sharp(await render(size));
  if (size === 180) pipeline = pipeline.flatten({background: '#292724'});
  await pipeline.png().toFile(path.join(root, 'images', name));
}

// A conventional multi-size ICO directory with PNG-encoded entries.
const icoSizes = [16, 32, 48];
const pngs = await Promise.all(icoSizes.map(render));
const header = Buffer.alloc(6 + 16 * pngs.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(pngs.length, 4);
let offset = header.length;
pngs.forEach((png, index) => {
  const entry = 6 + 16 * index;
  header[entry] = icoSizes[index];
  header[entry + 1] = icoSizes[index];
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(png.length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += png.length;
});
const ico = Buffer.concat([header, ...pngs]);
await fs.writeFile(path.join(root, 'images/favicon.ico'), ico);
await fs.writeFile(path.join(root, 'favicon.ico'), ico);
console.log('Rendered SVG mark to five PNG sizes and 16/32/48 px ICO fallbacks.');
