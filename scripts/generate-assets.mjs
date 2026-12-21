// Generates favicon/app icons and the Open Graph image. Run: npm run assets
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const appDir = path.join(root, "src/app");
const pub = path.join(root, "public");
const img = path.join(root, "src/assets/img");

// Logo mark: gradient ring (emerald → violet → orange → gold) around a night tile with "S".
const mark = (pad = 0) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#22E3A1"/><stop offset=".35" stop-color="#6C4BFF"/>
      <stop offset=".7" stop-color="#FF6A2B"/><stop offset="1" stop-color="#FFC94D"/>
    </linearGradient>
  </defs>
  ${pad ? `<rect width="64" height="64" fill="#0B0A22"/>` : ""}
  <g transform="translate(${pad} ${pad}) scale(${(64 - pad * 2) / 64})">
    <rect width="64" height="64" rx="18" fill="url(#g)"/>
    <rect x="4.5" y="4.5" width="55" height="55" rx="13.5" fill="#0B0A22"/>
    <path fill="#fff" d="M32.6 47.4c-6.1 0-10.4-2.7-11.6-7.6l5.9-1.9c.7 2.6 2.9 4 5.8 4 2.8 0 4.5-1.1 4.5-2.9 0-1.6-1.1-2.4-4.4-3.2l-3.2-.8c-5.2-1.3-7.7-3.9-7.7-8 0-5 4.3-8.4 10.4-8.4 5.4 0 9.3 2.5 10.6 6.9l-5.7 1.9c-.7-2.2-2.5-3.4-4.9-3.4-2.4 0-3.9 1.1-3.9 2.7 0 1.4 1 2.2 3.7 2.9l3.3.8c5.6 1.4 8.1 3.9 8.1 8.2 0 5.3-4.4 8.8-10.9 8.8Z"/>
  </g>
</svg>`;

await mkdir(pub, { recursive: true });
await writeFile(path.join(appDir, "icon.svg"), mark());
await sharp(Buffer.from(mark(6))).resize(180, 180).png().toFile(path.join(appDir, "apple-icon.png"));
await sharp(Buffer.from(mark())).resize(192, 192).png().toFile(path.join(pub, "icon-192.png"));
await sharp(Buffer.from(mark(10))).resize(512, 512).png().toFile(path.join(pub, "icon-512.png"));

// OG / Twitter image: key art (already carries the Wild Sparkles title) + brand strip.
const W = 1200;
const H = 630;
const shade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><linearGradient id="b" x1="0" y1="0" x2="0" y2="1">
    <stop offset=".62" stop-color="#0B0A22" stop-opacity="0"/><stop offset="1" stop-color="#0B0A22" stop-opacity=".92"/>
  </linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#b)"/>
</svg>`);
const badge = await sharp(Buffer.from(mark())).resize(64, 64).png().toBuffer();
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
