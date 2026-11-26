// Generates public/og.jpg and the PNG app icons from source assets.
// Run with: node scripts/generate-assets.mjs
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const p = (rel) => new URL(rel, root).pathname;

const W = 1200, H = 630;
const overlay = Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="h" x1="0" x2="1"><stop offset="0" stop-color="#0B1230" stop-opacity=".94"/><stop offset=".45" stop-color="#0B1230" stop-opacity=".6"/><stop offset=".75" stop-color="#0B1230" stop-opacity="0"/></linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#h)"/>
  <g transform="translate(72 70) rotate(-6 22 22)">
    <rect width="44" height="44" rx="12" fill="#fff"/>
    <rect x="6" y="6" width="14.5" height="14.5" rx="4" fill="#2F6BFF"/><rect x="23.5" y="6" width="14.5" height="14.5" rx="4" fill="#FF4D5E"/>
    <rect x="6" y="23.5" width="14.5" height="14.5" rx="4" fill="#FFB020"/><rect x="23.5" y="23.5" width="14.5" height="14.5" rx="4" fill="#1FBF6B"/>
  </g>
  <text x="132" y="98" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="28" fill="#fff">Silver Slate</text>
  <text x="133" y="118" font-family="DejaVu Sans, Arial, sans-serif" font-size="12" letter-spacing="4" fill="#fff" fill-opacity=".7">ANIMATION</text>
  <text x="72" y="380" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="82" fill="#fff">You <tspan fill="#FFB020">dream</tspan> it.</text>
  <text x="72" y="475" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700" font-size="82" fill="#fff">We <tspan fill="#7FA6FF">design</tspan> it.</text>
  <text x="74" y="540" font-family="DejaVu Sans, Arial, sans-serif" font-size="24" fill="#fff" fill-opacity=".85">2D · 3D · Original IP animation studio, India</text>
</svg>`);

await sharp(p("src/assets/img/hero.png"))
  .resize(W, H, { fit: "cover", position: "right" })
  .composite([{ input: overlay }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(p("public/og.jpg"));

const iconSvg = await readFile(p("src/app/icon.svg"));
const bg = { r: 255, g: 247, b: 234, alpha: 1 };
for (const [file, size, pad] of [["src/app/apple-icon.png", 180, 18], ["public/icon-192.png", 192, 20], ["public/icon-512.png", 512, 56]]) {
  const inner = await sharp(iconSvg, { density: 600 }).resize(size - pad * 2, size - pad * 2).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: inner, top: pad, left: pad }])
    .png({ compressionLevel: 9 })
    .toFile(p(file));
}
console.log("Generated og.jpg and icons");
