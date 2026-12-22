// Generates the favicon, app icons and the Open Graph image from the brand logo. Run: npm run assets
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const appDir = path.join(root, "src/app");
const pub = path.join(root, "public");
const img = path.join(root, "src/assets/img");

// Logo mark: the reel emblem from the brand logo (public/logo-static.svg) without its wordmark.
// In the logo's 582×200 viewBox the emblem fills x 0–174, y 0–200.
const logoSvg = await readFile(path.join(pub, "logo-static.svg"), "utf8");
const emblemPaths = logoSvg
  .replace(/^[\s\S]*?<svg[^>]*>/, "")
  .replace(/<\/svg>\s*$/, "")
  .replace(/<path id="text"[\s\S]*?\/>/, "");

/** Emblem on a white tile. `pad` = share of the tile kept clear on each side; `radius` = corner share. */
const mark = ({ pad = 0.1, radius = 0.22 } = {}) => {
  const S = 200 / (1 - pad * 2); // tile size in logo units
  const x = (S - 174) / 2;
  const y = (S - 200) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}">
  <rect width="${S}" height="${S}" rx="${S * radius}" fill="#fff"/>
  <g transform="translate(${x} ${y})">${emblemPaths}</g>
</svg>`;
};
const png = (svg, size) => sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png();

/** A .ico holding PNG images (supported by every current browser). */
async function ico(sizes) {
  const images = await Promise.all(sizes.map((s) => png(mark({ pad: 0.06, radius: 0.18 }), s).toBuffer()));
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((buf, i) => {
    const e = 6 + 16 * i;
    header.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], e);
    header.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], e + 1);
    header.writeUInt16LE(1, e + 4); // colour planes
    header.writeUInt16LE(32, e + 6); // bits per pixel
    header.writeUInt32LE(buf.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += buf.length;
  });
  return Buffer.concat([header, ...images]);
}

await mkdir(pub, { recursive: true });
await writeFile(path.join(appDir, "favicon.ico"), await ico([16, 32, 48]));
// Square, opaque: iOS rounds the corners itself.
await png(mark({ pad: 0.12, radius: 0 }), 180).toFile(path.join(appDir, "apple-icon.png"));
await png(mark({ pad: 0.06, radius: 0.18 }), 48).toFile(path.join(pub, "icon-48.png"));
await png(mark(), 192).toFile(path.join(pub, "icon-192.png"));
await png(mark(), 512).toFile(path.join(pub, "icon-512.png"));
// Maskable: full-bleed background, emblem inside the 80% safe zone.
await png(mark({ pad: 0.2, radius: 0 }), 512).toFile(path.join(pub, "icon-maskable-512.png"));

// OG / Twitter image: key art (already carries the Wild Sparkles title) + brand strip.
const W = 1200;
const H = 630;
const shade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1">
    <stop offset=".62" stop-color="#0B0A22" stop-opacity="0"/><stop offset="1" stop-color="#0B0A22" stop-opacity=".92"/>
  </linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#b)"/>
</svg>`);
const badge = await png(mark({ pad: 0.08, radius: 0.22 }), 64).toBuffer();
const label = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="700" height="70">
  <text x="0" y="34" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="30" font-weight="800" fill="#fff">Silver Slate Animation</text>
  <text x="0" y="62" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="19" font-weight="600" fill="#FFC94D" letter-spacing="3">ORIGINAL WORLDS · UNFORGETTABLE CHARACTERS</text>
</svg>`);

const og = await sharp(path.join(img, "ws-title.webp"))
  .resize(W, H, { fit: "cover", position: "centre" })
  .composite([
    { input: shade },
    { input: badge, left: 48, top: H - 64 - 40 },
    { input: label, left: 132, top: H - 70 - 36 },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toBuffer();

const alt = "Silver Slate Animation — Wild Sparkles: The Lost Legacy key art";
for (const name of ["opengraph-image", "twitter-image"]) {
  await writeFile(path.join(appDir, `${name}.jpg`), og);
  await writeFile(path.join(appDir, `${name}.alt.txt`), alt);
}

console.log("Generated icons and OG images.");
