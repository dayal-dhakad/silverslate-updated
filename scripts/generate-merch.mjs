/**
 * Draws the merchandise mockups from the site's own artwork:
 *   node scripts/generate-merch.mjs  →  src/assets/img/merch-{tshirt,mug,hoodie}.webp
 * Replace those files with product photos (same names) once they exist.
 */
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = fileURLToPath(new URL("..", import.meta.url));
const img = (name) => `${root}src/assets/img/${name}`;
const dataUri = (buf) => `data:image/png;base64,${buf.toString("base64")}`;

const save = async (name, body) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1000 1000" width="1000" height="1000">
    <defs>
      <filter id="b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="b18" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
    </defs>${body}</svg>`;
  await sharp(Buffer.from(svg)).webp({ quality: 88, alphaQuality: 95 }).toFile(img(name));
  console.log("wrote", name);
};

/** Bend a flat RGBA picture around a cylinder: compress the sides, bow the rows. */
async function wrapOnCylinder(input, bow) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const H = h + bow;
  const out = Buffer.alloc(w * H * 4);
  const spread = 0.8; // share of the half cylinder the print covers
  for (let x = 0; x < w; x++) {
    const u = ((x + 0.5) / w) * 2 - 1;
    const sx = Math.min(w - 1, Math.max(0, Math.round(((Math.asin(u * spread) / Math.asin(spread) + 1) / 2) * w - 0.5)));
    const dy = Math.round(bow * (1 - u * u));
    for (let y = 0; y < h; y++) data.copy(out, ((y + dy) * w + x) * 4, (y * w + sx) * 4, (y * w + sx) * 4 + 4);
  }
  return sharp(out, { raw: { width: w, height: H, channels: 4 } }).png().toBuffer();
}

/* ---------- T-shirt: Wild Sparkles key art ---------- */
const keyArt = await sharp(img("ws-title.webp")).extract({ left: 270, top: 0, width: 800, height: 768 }).png().toBuffer();
const tee =
  "M370 130 C410 178 590 178 630 130 L720 165 C790 195 830 240 860 310 L925 470 L790 525 L755 440 C750 560 752 760 760 900 C600 925 400 925 240 900 C248 760 250 560 245 440 L210 525 L75 470 L140 310 C170 240 210 195 280 165 Z";
await save(
  "merch-tshirt.webp",
  `<defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#34324a"/><stop offset=".5" stop-color="#201e33"/><stop offset="1" stop-color="#151325"/></linearGradient>
    <clipPath id="c"><path d="${tee}"/></clipPath>
    <clipPath id="p"><rect x="315" y="265" width="370" height="355" rx="26"/></clipPath>
  </defs>
  <path d="M385 135 C420 95 580 95 615 135 C580 185 420 185 385 135Z" fill="#0d0b1a"/>
  <path d="${tee}" fill="url(#g)"/>
  <g clip-path="url(#c)">
    <g fill="none" stroke-linecap="round" filter="url(#b18)">
      <path d="M245 430 C255 600 250 760 262 900M755 430 C745 600 750 760 738 900" stroke="#000" stroke-opacity=".55" stroke-width="34"/>
      <path d="M300 660 C380 740 360 820 330 900M690 640 C630 740 640 830 670 900" stroke="#fff" stroke-opacity=".10" stroke-width="26"/>
      <path d="M440 690 C470 780 450 840 460 910" stroke="#000" stroke-opacity=".4" stroke-width="24"/>
      <path d="M170 300 L130 480M830 300 L870 480" stroke="#fff" stroke-opacity=".14" stroke-width="24"/>
    </g>
    <path d="M280 165 C250 250 240 340 245 440M720 165 C750 250 760 340 755 440" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="4"/>
    <path d="M84 450 L219 505M916 450 L781 505M240 882 C400 907 600 907 760 882" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="3" stroke-dasharray="7 5"/>
  </g>
  <path d="M370 130 C410 178 590 178 630 130" fill="none" stroke="#3d3a56" stroke-width="20"/>
  <g clip-path="url(#p)">
    <image x="315" y="265" width="370" height="355" preserveAspectRatio="xMidYMid slice" xlink:href="${dataUri(keyArt)}"/>
    <path d="M330 560 C420 600 520 560 700 610" stroke="#000" stroke-opacity=".25" stroke-width="16" fill="none" filter="url(#b6)"/>
  </g>`,
);

/* ---------- Mug: Silver Slate logo ---------- */
const logo = await sharp(await readFile(`${root}public/logo-static.svg`), { density: 192 }).resize({ width: 900 }).png().toBuffer();
const wrapped = await wrapOnCylinder(logo, 46);
const wrappedMeta = await sharp(wrapped).metadata();
const lw = 410;
const lh = (lw * wrappedMeta.height) / wrappedMeta.width;
const mug = "M170 250 L170 760 C170 850 650 850 650 760 L650 250 Z";
await save(
  "merch-mug.webp",
  `<defs>
    <linearGradient id="m" x1="0" x2="1"><stop offset="0" stop-color="#c3c0d2"/><stop offset=".16" stop-color="#f3f1f8"/><stop offset=".42" stop-color="#fff"/><stop offset=".78" stop-color="#eceaf3"/><stop offset="1" stop-color="#aaa6bd"/></linearGradient>
    <linearGradient id="h" x1="0" x2="1"><stop offset="0" stop-color="#b9b5ca"/><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#cbc8d8"/></linearGradient>
    <linearGradient id="i" x1="0" x2="1"><stop offset="0" stop-color="#8d89a3"/><stop offset="1" stop-color="#dddbe7"/></linearGradient>
  </defs>
  <ellipse cx="440" cy="832" rx="310" ry="30" fill="#000" fill-opacity=".45" filter="url(#b18)"/>
  <path d="M630 360 C870 310 880 690 630 670" fill="none" stroke="#8f8ba6" stroke-width="66" stroke-linecap="round"/>
  <path d="M630 360 C870 310 880 690 630 670" fill="none" stroke="url(#h)" stroke-width="56" stroke-linecap="round"/>
  <path d="${mug}" fill="url(#m)"/>
  <image x="${410 - lw / 2}" y="${545 - lh / 2}" width="${lw}" height="${lh}" xlink:href="${dataUri(wrapped)}"/>
  <path d="M222 330 L222 760" stroke="#fff" stroke-opacity=".8" stroke-width="16" stroke-linecap="round" filter="url(#b6)"/>
  <ellipse cx="410" cy="250" rx="240" ry="54" fill="#fbfaff"/>
  <ellipse cx="410" cy="253" rx="222" ry="43" fill="url(#i)"/>`,
);

/** Letters set one by one around the badge (the SVG renderer ignores textPath). */
const arcText = (text, bottom) =>
  [...text]
    .map((ch, i) => {
      const a = (i - (text.length - 1) / 2) * 13 * (bottom ? -1 : 1);
      return `<text x="500" y="${bottom ? 500 + 130 : 500 - 112}" transform="rotate(${a} 500 500)">${ch}</text>`;
    })
    .join("");

/* ---------- Hoodie: Forest Friends badge (Fennec from the key art) ---------- */
const fox = await sharp(img("forest.webp")).extract({ left: 470, top: 85, width: 290, height: 290 }).png().toBuffer();
const hoodie =
  "M330 215 C270 235 215 265 190 330 L95 800 L205 830 L262 520 L255 880 C400 905 600 905 745 880 L738 520 L795 830 L905 800 L810 330 C785 265 730 235 670 215 Z";
await save(
  "merch-hoodie.webp",
  `<defs>
    <linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#2f8f6c"/><stop offset=".55" stop-color="#1d6b50"/><stop offset="1" stop-color="#124836"/></linearGradient>
    <clipPath id="c"><path d="${hoodie}"/></clipPath>
    <clipPath id="f"><circle cx="500" cy="500" r="104"/></clipPath>
  </defs>
  <path d="${hoodie}" fill="url(#g)"/>
  <g clip-path="url(#c)">
    <g fill="none" stroke-linecap="round" filter="url(#b18)">
      <path d="M262 500 L250 890M738 500 L750 890" stroke="#000" stroke-opacity=".5" stroke-width="36"/>
      <path d="M200 380 L135 780M800 380 L865 780" stroke="#fff" stroke-opacity=".14" stroke-width="26"/>
      <path d="M320 380 C350 460 330 560 320 660M680 380 C650 460 670 560 680 660" stroke="#000" stroke-opacity=".22" stroke-width="22"/>
    </g>
    <path d="M262 520 C262 430 275 330 330 240M738 520 C738 430 725 330 670 240" fill="none" stroke="#0a3427" stroke-opacity=".7" stroke-width="4"/>
    <path d="M85 755 L215 785 L200 840 L80 810ZM915 755 L785 785 L800 840 L920 810ZM240 838 C400 862 600 862 760 838 L760 910 L240 910Z" fill="#0f4333"/>
  </g>
  <path d="M345 700 L655 700 L712 815 L712 842 C600 856 400 856 288 842 L288 815Z" fill="#1a6049" stroke="#0a3427" stroke-opacity=".8" stroke-width="4"/>
  <path d="M352 712 L302 818M648 712 L698 818" stroke="#fff" stroke-opacity=".25" stroke-width="3" stroke-dasharray="7 5"/>
  <path d="M330 225 C300 120 390 50 500 50 C610 50 700 120 670 225 C640 290 560 325 500 330 C440 325 360 290 330 225Z" fill="#27805f"/>
  <path d="M345 215 C330 130 410 72 500 70" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="16" filter="url(#b6)"/>
  <path d="M380 215 C370 140 430 100 500 100 C570 100 630 140 620 215 C600 265 545 295 500 300 C455 295 400 265 380 215Z" fill="#0b3327"/>
  <path d="M455 292 C448 330 452 350 446 375M545 292 C552 330 548 350 554 375" fill="none" stroke="#fff4e4" stroke-width="8" stroke-linecap="round"/>
  <circle cx="500" cy="500" r="146" fill="#fff4e4"/>
  <circle cx="500" cy="500" r="138" fill="none" stroke="#ff6a2b" stroke-width="4"/>
  <image x="396" y="396" width="208" height="208" clip-path="url(#f)" xlink:href="${dataUri(fox)}"/>
  <g font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="25" fill="#14102e" text-anchor="middle">
    ${arcText("FOREST", false)}${arcText("FRIENDS", true)}
  </g>`,
);
