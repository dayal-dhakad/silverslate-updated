// Portrait cut of the Wild Sparkles "Lost Legacy" key art for the phone and tablet
// Originals card, which is taller than it is wide. Cropping the landscape original
// would cut the title, so the whole picture is kept (trimmed only at the sides) and
// the frame is extended: the sky upward, and the flagstones downward as a darkened
// reflection that sits under the card's caption.
// Run: node scripts/generate-ws-mobile.mjs
import sharp from "sharp";

const SRC = "src/assets/img/ws-legacy.webp";
const OUT = "src/assets/img/ws-legacy-portrait.webp";
const W = 900, H = 1100;
const ART_W = 1110; // the art's width before its sides are trimmed to W
const TOP = 150; // height of the sky added above the art

const art = await sharp(SRC).resize({ width: ART_W }).extract({ left: Math.round((ART_W - W) / 2), top: 0, width: W, height: Math.round((743 * ART_W) / 1196) }).png().toBuffer();
const artH = (await sharp(art).metadata()).height;
const BOTTOM = H - TOP - artH;

// Sky: the top rows stretched upward, then blurred into a soft wash.
const sky = await sharp(art).extract({ left: 0, top: 0, width: W, height: 6 }).resize(W, TOP + 60, { fit: "fill" }).blur(24).png().toBuffer();
// Floor: the lowest flagstones mirrored, softened and darkened towards the card colour.
const floor = await sharp(art).extract({ left: 0, top: artH - BOTTOM - 40, width: W, height: BOTTOM + 40 }).flip().blur(5).modulate({ brightness: 0.7 }).png().toBuffer();

const shade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b0a22" stop-opacity=".55"/>
      <stop offset="${(TOP * 0.9) / H}" stop-color="#0b0a22" stop-opacity="0"/>
      <stop offset="${(TOP + artH - 40) / H}" stop-color="#0b0a22" stop-opacity="0"/>
      <stop offset="1" stop-color="#0b0a22" stop-opacity=".85"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
</svg>`);
// Feathered seams: fade the art's top and bottom edges into the extensions.
const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${artH}">
  <defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="${50 / artH}" stop-color="#fff"/>
    <stop offset="${1 - 40 / artH}" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </linearGradient></defs>
  <rect width="${W}" height="${artH}" fill="url(#f)"/>
</svg>`);
const artSoft = await sharp(art).ensureAlpha().composite([{ input: fade, blend: "dest-in" }]).png().toBuffer();

await sharp({ create: { width: W, height: H, channels: 3, background: "#0b0a22" } })
  .composite([
    { input: sky, left: 0, top: 0 },
    { input: floor, left: 0, top: TOP + artH - 40 },
    { input: artSoft, left: 0, top: TOP },
    { input: shade, left: 0, top: 0 },
  ])
  .webp({ quality: 84 })
  .toFile(OUT);

console.log("wrote", OUT, { artH, BOTTOM });
