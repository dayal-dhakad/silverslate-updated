/**
 * Card art for the Business Verticals section, composed from the site's own
 * stills and characters plus drawn scenery.
 *   node scripts/generate-verticals.mjs [name]  →  src/assets/img/v-<name>.webp
 * Each image is square (1200 × 1200): the card crops it to a tall strip when
 * closed and nearly square when open, so the subject sits in the middle and
 * the bottom third (under the card's text panel) holds nothing essential.
 */
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const img = (f) => fileURLToPath(new URL(`../src/assets/img/${f}`, import.meta.url));
const S = 1200;
const svg = (w, h, body) => Buffer.from(`<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`);

/** A picture cut to a rounded rectangle. */
async function rounded(file, w, h, r, position = "centre") {
  return sharp(img(file))
    .resize(w, h, { fit: "cover", position })
    .composite([{ input: svg(w, h, `<rect width="${w}" height="${h}" rx="${r}" fill="#fff"/>`), blend: "dest-in" }])
    .png()
    .toBuffer();
}

/** Same picture, turned by `deg` (transparent corners). */
const turned = (buf, deg) => sharp(buf).rotate(deg, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();

/** A character cutout redrawn as graphite pencil lines (transparent background). */
async function pencil(file, height) {
  const base = sharp(img(file)).resize({ height });
  const { data, info } = await base
    .clone()
    .flatten({ background: "#ffffff" })
    .greyscale()
    .blur(0.6)
    .convolve({ width: 3, height: 3, kernel: [-1, -1, -1, -1, 8, -1, -1, -1, -1] })
    .linear(5, 0)
    .negate()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const n = info.width * info.height, step = data.length / n, out = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) {
    const dark = 255 - data[i * step];
    out.set([40, 44, 80, Math.min(255, dark * 1.6)], i * 4);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
}

/** Deterministic pseudo-random numbers, so a rebuild gives the same picture. */
function rng(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

const sparkle = (x, y, s, fill = "#fff", o = 1) =>
  `<path transform="translate(${x} ${y}) scale(${s})" opacity="${o}" fill="${fill}" d="M0 -10 L2.4 -2.4 L10 0 L2.4 2.4 L0 10 L-2.4 2.4 L-10 0 L-2.4 -2.4 Z"/>`;

const chip = (x, y, text, bg, fg = "#fff", size = 22) => {
  const w = Math.round(text.length * size * 0.74 + 34);
  return `<g transform="translate(${x} ${y})">
    <rect width="${w}" height="${size + 20}" rx="${(size + 20) / 2}" fill="${bg}" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>
    <text x="${w / 2}" y="${size + 3}" fill="${fg}" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="${size}" text-anchor="middle" letter-spacing="1">${text}</text>
  </g>`;
};

/** One character cut out of the group art (characters.webp) by a polygon in region coordinates. */
async function cutout(region, poly, height) {
  const [left, top, width, h] = region;
  const mask = svg(width, h, `<polygon points="${poly}" fill="#fff"/>`);
  const buf = await sharp(img("characters.webp"))
    .extract({ left, top, width, height: h })
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
  return sharp(buf).resize({ height }).png().toBuffer();
}

const scenes = {
  /**
   * 1. Animation & Film: "from sketch to screen". A pencil storyboard of a
   * Silver Slate character comes to life as the 3D character on a glowing
   * wireframe stage, while a projector lights up Wild Sparkles on the screen.
   */
  async film() {
    const r = rng(7);
    const stars = Array.from({ length: 70 }, () => `<circle cx="${(r() * S).toFixed(0)}" cy="${(r() * 700).toFixed(0)}" r="${(r() * 2.2 + 0.6).toFixed(1)}" fill="#fff" opacity="${(r() * 0.6 + 0.2).toFixed(2)}"/>`).join("");

    // Perspective grid floor (the 3D / VFX stage)
    const vp = { x: 600, y: 600 }, top = 790;
    const rows = Array.from({ length: 9 }, (_, i) => top + (S - top) * ((i + 1) / 9) ** 1.8);
    const cols = Array.from({ length: 25 }, (_, i) => -1800 + i * 200);
    const grid = `<g clip-path="url(#floorclip)" stroke="#5ee7ff" stroke-width="2.5" fill="none">
      ${rows.map((y) => `<line x1="0" y1="${y.toFixed(0)}" x2="${S}" y2="${y.toFixed(0)}" opacity=".45"/>`).join("")}
      ${cols.map((x) => `<line x1="${vp.x}" y1="${vp.y}" x2="${x}" y2="${S + 40}" opacity=".35"/>`).join("")}
    </g>`;

    const back = svg(S, S, `
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#070b3a"/><stop offset=".55" stop-color="#1834a8"/><stop offset="1" stop-color="#0a1250"/>
        </linearGradient>
        <radialGradient id="glow" cx=".55" cy=".24" r=".45">
          <stop offset="0" stop-color="#8fc0ff" stop-opacity=".8"/><stop offset="1" stop-color="#8fc0ff" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="pool" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#5ee7ff" stop-opacity=".55"/><stop offset="1" stop-color="#5ee7ff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#fff2b8" stop-opacity=".75"/><stop offset="1" stop-color="#fff2b8" stop-opacity=".05"/>
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#0f1a6e"/><stop offset="1" stop-color="#050828"/>
        </linearGradient>
        <clipPath id="floorclip"><rect x="0" y="${top}" width="${S}" height="${S - top}"/></clipPath>
      </defs>
      <rect width="${S}" height="${S}" fill="url(#sky)"/>
      ${stars}
      <rect width="${S}" height="${S}" fill="url(#glow)"/>
      <!-- floor -->
      <rect x="0" y="${top}" width="${S}" height="${S - top}" fill="url(#floor)"/>
      <line x1="0" y1="${top}" x2="${S}" y2="${top}" stroke="#5ee7ff" stroke-width="3" opacity=".7"/>
      ${grid}
      <!-- light pool where the 3D character stands -->
      <ellipse cx="700" cy="1035" rx="250" ry="70" fill="url(#pool)"/>
      <!-- projector beam onto the screen -->
      <path d="M198 279 L400 92 L400 432 Z" fill="url(#beam)" opacity=".8"/>
      <!-- screen frame -->
      <rect x="392" y="84" width="636" height="356" rx="22" fill="#04072a"/>
    `);

    const lights = svg(S, S, `
      <rect x="392" y="84" width="636" height="356" rx="22" fill="none" stroke="#ffc94d" stroke-width="8"/>
      ${Array.from({ length: 12 }, (_, i) => `<circle cx="${420 + i * 52.7}" cy="64" r="8" fill="#fff3b0"/><circle cx="${420 + i * 52.7}" cy="460" r="8" fill="#fff3b0"/>`).join("")}
      ${chip(410, 104, "NOW STREAMING", "#ff3d7f", "#fff", 18)}
      <!-- projector with two film reels, top left -->
      <g transform="translate(60 222) scale(.8)">
        <circle cx="40" cy="20" r="44" fill="#1b1b2e" stroke="#c9c9d9" stroke-width="5"/>
        <circle cx="128" cy="20" r="44" fill="#1b1b2e" stroke="#c9c9d9" stroke-width="5"/>
        ${[40, 128].map((cx) => [0, 1, 2, 3, 4].map((k) => `<circle cx="${(cx + 22 * Math.cos((k * 2 * Math.PI) / 5)).toFixed(1)}" cy="${(20 + 22 * Math.sin((k * 2 * Math.PI) / 5)).toFixed(1)}" r="9" fill="#c9c9d9"/>`).join("") + `<circle cx="${cx}" cy="20" r="6" fill="#ffc94d"/>`).join("")}
        <rect x="0" y="56" width="170" height="74" rx="14" fill="#2b2f55" stroke="#c9c9d9" stroke-width="5"/>
        <rect x="160" y="68" width="30" height="40" rx="6" fill="#c9c9d9"/>
        <circle cx="172" cy="80" r="12" fill="#fff6c8"/>
      </g>
    `);

    // Storyboard easel with the pencil sketch, left
    const sketch = await pencil("c-beanie.png", 330);
    const sm = await sharp(sketch).metadata();
    const pw = 300, ph = 420;
    const paper = await sharp(svg(pw, ph, `
        <rect width="${pw}" height="${ph}" rx="10" fill="#f7f1e2"/>
        ${Array.from({ length: 14 }, (_, i) => `<line x1="18" y1="${70 + i * 25}" x2="${pw - 18}" y2="${70 + i * 25}" stroke="#c7d3ee" stroke-width="1.5"/>`).join("")}
        <text x="${pw / 2}" y="44" fill="#1d2a6b" font-family="Arial Black, Arial, sans-serif" font-size="24" font-weight="900" text-anchor="middle" letter-spacing="2">STORYBOARD</text>
        <text x="${pw - 22}" y="${ph - 18}" fill="#ff3d7f" font-family="Arial, sans-serif" font-size="18" font-weight="700" text-anchor="end">SC. 01</text>
        <rect x="${pw / 2 - 40}" y="-10" width="80" height="26" rx="4" fill="#ffc94d" opacity=".85" transform="rotate(-4 ${pw / 2} 0)"/>`))
      .composite([{ input: sketch, left: Math.round((pw - sm.width) / 2), top: 66 }])
      .png()
      .toBuffer();
    const easelBack = svg(S, S, `
      <g stroke="#8a5a2b" stroke-width="16" stroke-linecap="round">
        <line x1="230" y1="420" x2="120" y2="1010"/><line x1="230" y1="420" x2="350" y2="1010"/><line x1="230" y1="420" x2="235" y2="1060"/>
      </g>
      <rect x="70" y="868" width="320" height="22" rx="8" fill="#a8703a"/>`);
    const paperTurned = await turned(paper, -6);

    // Sparkle trail from the sketch to the 3D character, and VFX particles
    const trail = svg(S, S, `
      <defs><linearGradient id="tr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffc94d"/><stop offset="1" stop-color="#5ee7ff"/></linearGradient></defs>
      <path d="M360 610 C430 470 540 460 590 540" stroke="url(#tr)" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="2 18"/>
      ${sparkle(395, 540, 2.2, "#ffc94d")}${sparkle(470, 488, 1.6, "#fff")}${sparkle(550, 495, 2, "#5ee7ff")}
    `);
    const pr = rng(3);
    const particles = Array.from({ length: 30 }, () => {
      const a = pr() * Math.PI * 2, d = 160 + pr() * 140;
      const x = 700 + Math.cos(a) * d * 0.9, y = 780 + Math.sin(a) * d;
      if (Math.abs(x - 690) < 130 && y < 990) return ""; // keep the character clear
      return sparkle(x.toFixed(0), y.toFixed(0), (0.5 + pr() * 1.1).toFixed(2), pr() > 0.5 ? "#5ee7ff" : "#ffc94d", (0.5 + pr() * 0.5).toFixed(2));
    }).join("");
    const front = svg(S, S, `
      ${particles}
      <!-- hologram rings round the 3D character -->
      <ellipse cx="700" cy="1040" rx="190" ry="44" fill="none" stroke="#5ee7ff" stroke-width="4" opacity=".8"/>
      <ellipse cx="700" cy="1040" rx="240" ry="58" fill="none" stroke="#5ee7ff" stroke-width="2" opacity=".45" stroke-dasharray="14 10"/>
      ${chip(92, 352, "2D SKETCH", "#ffc94d", "#14102e")}
      ${chip(800, 560, "3D", "#2f7bff")}
      ${chip(860, 700, "VFX", "#14c9a4")}
      ${sparkle(1110, 220, 2)}${sparkle(300, 70, 1.3, "#fff", 0.8)}${sparkle(1150, 540, 1.4, "#ffc94d")}
    `);

    // Film strip ribbon of studio stills, right edge
    const frames = ["work-jungle.webp", "work-space.webp", "krishna.webp"];
    const fw = 150, fh = 120, gap = 18, side = 40;
    const sw = fw + side * 2, sh = frames.length * (fh + gap) + gap;
    const holes = Array.from({ length: Math.floor(sh / 30) }, (_, i) => `<rect x="11" y="${10 + i * 30}" width="18" height="16" rx="3" fill="#0b0a22"/><rect x="${sw - 29}" y="${10 + i * 30}" width="18" height="16" rx="3" fill="#0b0a22"/>`).join("");
    const tiles = await Promise.all(frames.map((f) => rounded(f, fw, fh, 8)));
    const strip = await sharp(svg(sw, sh, `<rect width="${sw}" height="${sh}" rx="10" fill="#17171f"/>${holes}`))
      .composite(tiles.map((t, i) => ({ input: t, left: side, top: gap + i * (fh + gap) })))
      .png()
      .toBuffer();
    const stripTurned = await turned(strip, 8);

    const screen = await rounded("ws-title.webp", 620, 340, 16);
    const hero = await sharp(img("c-beanie.png")).resize({ height: 570 }).png().toBuffer();

    return sharp(back)
      .composite([
        { input: screen, left: 400, top: 92 },
        { input: lights, left: 0, top: 0 },
        { input: stripTurned, left: 965, top: 470 },
        { input: easelBack, left: 0, top: 0 },
        { input: paperTurned, left: 60, top: 400 },
        { input: trail, left: 0, top: 0 },
        { input: hero, left: 596, top: 478 },
        { input: front, left: 0, top: 0 },
      ])
      .webp({ quality: 86 })
      .toFile(img("v-film.webp"));
  },

  /**
   * 2. Kids & Education: a sunny learning playground. A Silver Slate monkey
   * swings from a rainbow over the chalkboard, little Krishna's flute sends
   * rhymes into the air, and letters fly out of an open storybook.
   */
  async kids() {
    const chalk = "Comic Sans MS, Segoe Print, Arial, sans-serif";
    const r = rng(11);
    const confetti = Array.from({ length: 40 }, () => {
      const c = ["#ff3d7f", "#2f7bff", "#22e3a1", "#ffffff", "#8a5cff"][Math.floor(r() * 5)];
      return `<rect x="${(r() * S).toFixed(0)}" y="${(r() * 760).toFixed(0)}" width="${(6 + r() * 8).toFixed(0)}" height="${(10 + r() * 10).toFixed(0)}" rx="3" fill="${c}" opacity=".75" transform="rotate(${(r() * 180).toFixed(0)} ${(r() * S).toFixed(0)} ${(r() * 760).toFixed(0)})"/>`;
    }).join("");

    const cloud = (x, y, s) =>
      `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff"><circle cx="0" cy="20" r="34"/><circle cx="40" cy="0" r="46"/><circle cx="88" cy="18" r="36"/><rect x="0" y="18" width="88" height="36" rx="18"/></g>`;

    // Rainbow arcs: centre (600, 700)
    const bands = ["#ff3d7f", "#ff8a2b", "#ffd23f", "#22e3a1", "#2f7bff", "#8a5cff"];
    const rainbow = bands
      .map((c, i) => {
        const rad = 540 - i * 26;
        return `<path d="M${600 - rad} 700 A${rad} ${rad} 0 0 1 ${600 + rad} 700" stroke="${c}" stroke-width="27" fill="none"/>`;
      })
      .join("");

    const back = svg(S, S, `
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ffd84a"/><stop offset=".6" stop-color="#ffa62b"/><stop offset="1" stop-color="#f27412"/>
        </linearGradient>
        <radialGradient id="sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#fffbe0"/><stop offset=".55" stop-color="#fff1a1" stop-opacity=".85"/><stop offset="1" stop-color="#fff1a1" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5fd36b"/><stop offset="1" stop-color="#1f8f4a"/>
        </linearGradient>
      </defs>
      <rect width="${S}" height="${S}" fill="url(#sky)"/>
      <!-- sun rays -->
      <g transform="translate(1050 150)" fill="#fff6c2" opacity=".35">
        ${Array.from({ length: 12 }, (_, i) => `<path d="M0 0 L${(400 * Math.cos((i * Math.PI) / 6 - 0.08)).toFixed(0)} ${(400 * Math.sin((i * Math.PI) / 6 - 0.08)).toFixed(0)} L${(400 * Math.cos((i * Math.PI) / 6 + 0.08)).toFixed(0)} ${(400 * Math.sin((i * Math.PI) / 6 + 0.08)).toFixed(0)} Z"/>`).join("")}
      </g>
      <circle cx="1050" cy="150" r="150" fill="url(#sun)"/>
      <circle cx="1050" cy="150" r="62" fill="#fff4b0"/>
      ${confetti}
      ${rainbow}
      ${cloud(40, 640, 1.3)}${cloud(1000, 620, 1.2)}${cloud(380, 40, 0.8)}
      <!-- rolling hills -->
      <path d="M0 900 C200 830 420 860 600 900 C800 940 1000 850 1200 880 V1200 H0 Z" fill="url(#hill)"/>
      <path d="M0 980 C260 930 520 990 760 970 C960 955 1100 990 1200 970 V1200 H0 Z" fill="#2aa857"/>
      ${Array.from({ length: 16 }, (_, i) => `<circle cx="${40 + i * 75}" cy="${1010 + (i % 3) * 40}" r="9" fill="${["#ff3d7f", "#fff", "#ffd23f"][i % 3]}"/>`).join("")}
      <!-- chalkboard -->
      <g transform="translate(330 140)">
        <rect x="-18" y="-18" width="576" height="376" rx="22" fill="#a8652e"/>
        <rect x="-18" y="-18" width="576" height="376" rx="22" fill="none" stroke="#7a4518" stroke-width="6"/>
        <rect x="0" y="0" width="540" height="340" rx="10" fill="#1f5f45"/>
        <rect x="0" y="0" width="540" height="340" rx="10" fill="#2a7556" opacity=".5"/>
        <text x="40" y="118" fill="#fff" font-family="${chalk}" font-size="96" font-weight="700" opacity=".95">A B C</text>
        <text x="330" y="118" fill="#ffd23f" font-family="${chalk}" font-size="64" font-weight="700">♪</text>
        <text x="40" y="228" fill="#ffe7a3" font-family="${chalk}" font-size="64" font-weight="700">1 + 2 = 3</text>
        <path d="M400 190 l14 30 33 4 -24 23 6 33 -29 -16 -29 16 6 -33 -24 -23 33 -4 Z" fill="none" stroke="#ff9ec2" stroke-width="5" stroke-linejoin="round"/>
        <path d="M40 285 C90 255 140 315 190 285 C240 255 290 315 340 285" stroke="#9fe8ff" stroke-width="6" fill="none" stroke-linecap="round"/>
        <circle cx="470" cy="80" r="28" fill="none" stroke="#fff" stroke-width="5"/>
        <path d="M470 38 V28 M470 132 V122 M428 80 H418 M522 80 H512" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
        <rect x="380" y="344" width="110" height="18" rx="6" fill="#fff"/>
        <rect x="250" y="346" width="70" height="14" rx="6" fill="#ff9ec2"/>
      </g>
    `);

    // Open storybook with letters and stars flying out, bottom left
    const book = svg(S, S, `
      <g transform="translate(120 800) rotate(-6)">
        <path d="M0 40 C90 10 170 20 190 50 L190 220 C170 190 90 180 0 210 Z" fill="#fff" stroke="#2f7bff" stroke-width="8" stroke-linejoin="round"/>
        <path d="M380 40 C290 10 210 20 190 50 L190 220 C210 190 290 180 380 210 Z" fill="#fff" stroke="#2f7bff" stroke-width="8" stroke-linejoin="round"/>
        <path d="M-12 56 L-12 226 C80 196 160 200 190 236 C220 200 300 196 392 226 L392 56" fill="none" stroke="#ff3d7f" stroke-width="10" stroke-linejoin="round"/>
        ${[0, 1, 2, 3].map((k) => `<line x1="30" y1="${80 + k * 30}" x2="160" y2="${70 + k * 30}" stroke="#c7d3ee" stroke-width="5" stroke-linecap="round"/><line x1="220" y1="${70 + k * 30}" x2="350" y2="${80 + k * 30}" stroke="#c7d3ee" stroke-width="5" stroke-linecap="round"/>`).join("")}
      </g>
      <text x="170" y="770" fill="#2f7bff" font-family="${chalk}" font-size="70" font-weight="700" transform="rotate(-14 170 770)" stroke="#fff" stroke-width="4" paint-order="stroke">a</text>
      <text x="290" y="720" fill="#ff3d7f" font-family="${chalk}" font-size="84" font-weight="700" transform="rotate(8 290 720)" stroke="#fff" stroke-width="4" paint-order="stroke">b</text>
      <text x="410" y="770" fill="#8a5cff" font-family="${chalk}" font-size="70" font-weight="700" transform="rotate(16 410 770)" stroke="#fff" stroke-width="4" paint-order="stroke">c</text>
      ${sparkle(240, 640, 2.2)}${sparkle(380, 650, 1.5, "#fff")}${sparkle(470, 700, 1.8, "#fff")}
    `);

    // ABC blocks stack, bottom right
    const block = (x, y, size, color, letter, rot) => `
      <g transform="translate(${x} ${y}) rotate(${rot} ${size / 2} ${size / 2})">
        <rect width="${size}" height="${size}" rx="16" fill="${color}" stroke="#fff" stroke-width="7"/>
        <rect x="16" y="16" width="${size - 32}" height="${size - 32}" rx="10" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4"/>
        <text x="${size / 2}" y="${size * 0.7}" fill="#fff" font-family="Arial Black, Arial, sans-serif" font-size="${size * 0.55}" font-weight="900" text-anchor="middle">${letter}</text>
      </g>`;
    const blocks = svg(S, S, `
      <!-- bush in front of Krishna -->
      <g fill="#2fb45c" stroke="#1f8f4a" stroke-width="5">
        <circle cx="1010" cy="900" r="60"/><circle cx="1090" cy="870" r="72"/><circle cx="1170" cy="895" r="62"/><rect x="960" y="890" width="260" height="80" rx="30"/>
      </g>
      ${[[1040,870],[1110,840],[1160,890],[1070,915]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#ff3d7f"/><circle cx="${x}" cy="${y}" r="4" fill="#ffd23f"/>`).join("")}
      ${block(800, 930, 140, "#2f7bff", "A", -4)}${block(950, 935, 140, "#ff3d7f", "B", 5)}${block(878, 790, 140, "#22c26b", "C", -8)}
    `);

    // Music notes from Krishna's flute (rhymes), chips
    const note = (x, y, s, c, rot) => `<text x="${x}" y="${y}" fill="${c}" font-family="Segoe UI Symbol, Arial, sans-serif" font-size="${s}" font-weight="700" transform="rotate(${rot} ${x} ${y})" stroke="#fff" stroke-width="3" paint-order="stroke">♪</text>`;
    const notes = svg(S, S, `
      ${note(900, 560, 70, "#8a5cff", -12)}${note(960, 470, 56, "#ff3d7f", 10)}${note(870, 420, 64, "#2f7bff", -6)}
      <text x="1010" y="390" fill="#22a85a" font-family="Segoe UI Symbol, Arial, sans-serif" font-size="60" font-weight="700" stroke="#fff" stroke-width="3" paint-order="stroke">♫</text>
      ${chip(930, 300, "RHYMES", "#8a5cff")}
      ${chip(560, 520, "KIDS IP", "#ff3d7f")}
      ${sparkle(700, 540, 1.8)}${sparkle(1150, 420, 1.6)}${sparkle(300, 520, 1.4)}
    `);

    const monkey = await cutout([420, 230, 420, 400], "0,16 285,16 285,175 400,175 400,340 290,340 290,400 80,400 80,290 0,290", 360);
    const krishna = await cutout([1560, 420, 340, 480], "58,20 330,20 330,420 260,420 260,480 85,480 85,330 25,320 25,250 58,250", 430);
    const girl = await cutout([1880, 680, 320, 620], "30,0 320,0 320,560 120,560 112,330 112,200 80,165 30,140", 470);

    return sharp(back)
      .composite([
        { input: monkey, left: 6, top: 332 },
        { input: krishna, left: 885, top: 450 },
        { input: notes, left: 0, top: 0 },
        { input: girl, left: 470, top: 600 },
        { input: book, left: 0, top: 0 },
        { input: blocks, left: 0, top: 0 },
      ])
      .webp({ quality: 86 })
      .toFile(img("v-kids.webp"));
  },

  /**
   * 3. AI Production: "prompt to picture". A prompt flows into a glowing AI
   * core, which renders three of the studio's frames (film, ad, animation),
   * with a Silver Slate creator directing beside it.
   */
  async ai() {
    const r = rng(23);
    // Circuit-board traces in the background
    const traces = Array.from({ length: 34 }, () => {
      let x = Math.round(r() * 24) * 50, y = Math.round(r() * 24) * 50;
      let d = `M${x} ${y}`;
      for (let k = 0; k < 3; k++) {
        if (r() > 0.5) x += (r() > 0.5 ? 1 : -1) * (50 + Math.round(r() * 3) * 50);
        else y += (r() > 0.5 ? 1 : -1) * (50 + Math.round(r() * 3) * 50);
        d += ` L${x} ${y}`;
      }
      return `<path d="${d}" stroke="#b79bff" stroke-width="3" fill="none" opacity=".22"/><circle cx="${x}" cy="${y}" r="6" fill="#d9c9ff" opacity=".45"/>`;
    }).join("");
    const stars = Array.from({ length: 50 }, () => `<circle cx="${(r() * S).toFixed(0)}" cy="${(r() * S).toFixed(0)}" r="${(r() * 2 + 0.5).toFixed(1)}" fill="#fff" opacity="${(r() * 0.5 + 0.2).toFixed(2)}"/>`).join("");

    const core = { x: 610, y: 480 };
    const back = svg(S, S, `
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#1a0b52"/><stop offset=".5" stop-color="#3a1ca8"/><stop offset="1" stop-color="#12063a"/>
        </linearGradient>
        <radialGradient id="aura" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#c7a8ff" stop-opacity=".9"/><stop offset=".45" stop-color="#8a5cff" stop-opacity=".45"/><stop offset="1" stop-color="#8a5cff" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="floorglow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#ff3d7f" stop-opacity=".45"/><stop offset="1" stop-color="#ff3d7f" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${S}" height="${S}" fill="url(#bg)"/>
      ${traces}${stars}
      <circle cx="${core.x}" cy="${core.y}" r="360" fill="url(#aura)"/>
      <ellipse cx="170" cy="1080" rx="200" ry="50" fill="url(#floorglow)"/>
    `);

    // Prompt bar at the top
    const prompt = svg(S, S, `
      <g transform="translate(0 92)"><defs><linearGradient id="btn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff3d7f"/><stop offset="1" stop-color="#8a5cff"/></linearGradient></defs>
      <rect x="250" y="96" width="890" height="92" rx="46" fill="#140a3d" fill-opacity=".85" stroke="#c7a8ff" stroke-width="3"/>
      ${sparkle(300, 142, 1.8, "#ffc94d")}
      <text x="332" y="152" fill="#fff" font-family="Arial, sans-serif" font-size="27">Wild Sparkles jungle chase, golden hour</text>
      <rect x="854" y="122" width="4" height="40" fill="#5ee7ff"/>
      <rect x="884" y="110" width="240" height="64" rx="32" fill="url(#btn)"/>
      <text x="1004" y="152" fill="#fff" font-family="Arial Black, Arial, sans-serif" font-size="24" font-weight="900" text-anchor="middle" letter-spacing="1">GENERATE ▸</text>
      <text x="270" y="78" fill="#d9c9ff" font-family="Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="3">PROMPT</text>
      <!-- prompt flowing down into the core -->
      </g>
      <path d="M690 280 C690 300 ${core.x} 300 ${core.x} 340" stroke="#5ee7ff" stroke-width="6" fill="none" stroke-dasharray="3 16" stroke-linecap="round"/>
    `);

    // The AI core chip
    const pins = Array.from({ length: 5 }, (_, i) => -80 + i * 40)
      .map((o) => `<rect x="${core.x + o - 6}" y="${core.y - 150}" width="12" height="34" rx="4"/><rect x="${core.x + o - 6}" y="${core.y + 116}" width="12" height="34" rx="4"/><rect x="${core.x - 150}" y="${core.y + o - 6}" width="34" height="12" rx="4"/><rect x="${core.x + 116}" y="${core.y + o - 6}" width="34" height="12" rx="4"/>`)
      .join("");
    const chipSvg = svg(S, S, `
      <defs>
        <linearGradient id="chipface" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b1580"/><stop offset="1" stop-color="#170a4a"/></linearGradient>
        <linearGradient id="ai" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ee7ff"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#ff9ec2"/></linearGradient>
      </defs>
      <circle cx="${core.x}" cy="${core.y}" r="200" fill="none" stroke="#c7a8ff" stroke-width="3" stroke-dasharray="6 14" opacity=".8"/>
      <circle cx="${core.x}" cy="${core.y}" r="236" fill="none" stroke="#5ee7ff" stroke-width="2" stroke-dasharray="40 24" opacity=".5"/>
      <g fill="#d9c9ff">${pins}</g>
      <rect x="${core.x - 120}" y="${core.y - 120}" width="240" height="240" rx="34" fill="url(#chipface)" stroke="#e6dbff" stroke-width="6"/>
      <rect x="${core.x - 96}" y="${core.y - 96}" width="192" height="192" rx="22" fill="none" stroke="#8a5cff" stroke-width="3"/>
      <text x="${core.x}" y="${core.y + 42}" fill="url(#ai)" font-family="Arial Black, Arial, sans-serif" font-size="120" font-weight="900" text-anchor="middle">AI</text>
      ${sparkle(core.x + 78, core.y - 72, 1.6, "#ffc94d")}
    `);

    // Generated frames, each with its label, joined to the core by beams
    async function frame(file, label, color) {
      const w = 270, h = 180, pad = 10;
      const pic = await rounded(file, w, h, 12);
      const lw = Math.round(label.length * 15 + 40);
      const px = Array.from({ length: 14 }, () => `<rect x="${(w + pad - 20 + r() * 50).toFixed(0)}" y="${(pad + r() * h).toFixed(0)}" width="${(6 + r() * 12).toFixed(0)}" height="${(6 + r() * 12).toFixed(0)}" fill="${["#5ee7ff", "#ff9ec2", "#c7a8ff"][Math.floor(r() * 3)]}" opacity=".85"/>`).join("");
      const base = svg(w + pad * 2 + 50, h + pad * 2 + 40, `
        <rect x="0" y="0" width="${w + pad * 2}" height="${h + pad * 2}" rx="18" fill="#0d0630" stroke="${color}" stroke-width="5"/>
        ${px}
        <rect x="${(w + pad * 2 - lw) / 2}" y="${h + pad * 2 - 16}" width="${lw}" height="42" rx="21" fill="${color}" stroke="#fff" stroke-width="2"/>
        <text x="${(w + pad * 2) / 2}" y="${h + pad * 2 + 13}" fill="#fff" font-family="Arial Black, Arial, sans-serif" font-size="21" font-weight="900" text-anchor="middle" letter-spacing="1">${label}</text>`);
      return sharp(base).composite([{ input: pic, left: pad, top: pad }]).png().toBuffer();
    }
    const fFilm = await turned(await frame("work-jungle.webp", "AI FILMS", "#2f7bff"), 6);
    const fAds = await turned(await frame("work-city.webp", "AI ADS", "#ff3d7f"), -5);
    const fAnim = await turned(await frame("work-space.webp", "AI ANIMATION", "#14c9a4"), -4);

    const beams = svg(S, S, `
      <g fill="none" stroke-width="6" stroke-linecap="round">
        <path d="M${core.x + 150} ${core.y - 60} C820 400 860 400 900 410" stroke="#5ee7ff"/>
        <path d="M${core.x + 150} ${core.y + 60} C820 620 860 660 910 690" stroke="#ff9ec2"/>
        <path d="M${core.x - 60} ${core.y + 150} C560 700 520 720 480 760" stroke="#22e3a1"/>
      </g>
      <g fill="none" stroke="#fff" stroke-width="2" opacity=".7">
        <path d="M${core.x + 150} ${core.y - 60} C820 400 860 400 900 410"/>
        <path d="M${core.x + 150} ${core.y + 60} C820 620 860 660 910 690"/>
        <path d="M${core.x - 60} ${core.y + 150} C560 700 520 720 480 760"/>
      </g>
    `);

    const front = svg(S, S, `
      ${chip(46, 400, "HUMAN-DIRECTED", "#ffc94d", "#14102e", 19)}
      <!-- render progress -->
      <defs><linearGradient id="prog" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5ee7ff"/><stop offset="1" stop-color="#ff3d7f"/></linearGradient></defs>
      <text x="400" y="1015" fill="#d9c9ff" font-family="Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="3">RENDERING</text>
      <text x="1110" y="1015" fill="#fff" font-family="Arial Black, Arial, sans-serif" font-size="22" font-weight="900" text-anchor="end">87%</text>
      <rect x="400" y="1032" width="710" height="16" rx="8" fill="#140a3d" stroke="#c7a8ff" stroke-opacity=".5" stroke-width="2"/>
      <rect x="402" y="1034" width="616" height="12" rx="6" fill="url(#prog)"/>
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${400 + i * 122}" y="1070" width="110" height="62" rx="8" fill="#c7a8ff" opacity="${i < 5 ? 0.35 : 0.12}"/>`).join("")}
      ${sparkle(1130, 520, 1.8)}${sparkle(330, 330, 1.5, "#5ee7ff")}${sparkle(820, 900, 1.6, "#ff9ec2")}${sparkle(1050, 960, 1.2)}
    `);

    const creator = await sharp(img("c-cosmic.png")).resize({ height: 640 }).png().toBuffer();

    return sharp(back)
      .composite([
        { input: beams, left: 0, top: 0 },
        { input: chipSvg, left: 0, top: 0 },
        { input: prompt, left: 0, top: 0 },
        { input: fFilm, left: 850, top: 310 },
        { input: fAds, left: 870, top: 610 },
        { input: fAnim, left: 330, top: 700 },
        { input: creator, left: 50, top: 450 },
        { input: front, left: 0, top: 0 },
      ])
      .webp({ quality: 86 })
      .toFile(img("v-ai.webp"));
  },

  /**
   * 4. Advertising: campaign launch over the city at sunset. The studio's
   * Chai Street brand film lights up a billboard, a commercial plays on a
   * phone with its views climbing, and a megaphone shouts it out.
   */
  async ads() {
    const r = rng(41);
    // City skyline with lit windows
    let x = -20;
    const towers = [];
    while (x < S) {
      const w = 70 + Math.round(r() * 90), h = 160 + Math.round(r() * 300);
      const win = [];
      for (let wy = 900 - h + 24; wy < 880; wy += 34)
        for (let wx = x + 14; wx < x + w - 18; wx += 26)
          if (r() > 0.45) win.push(`<rect x="${wx}" y="${wy}" width="12" height="16" rx="2" fill="${r() > 0.3 ? "#ffd27a" : "#ff9ec2"}" opacity="${(0.55 + r() * 0.45).toFixed(2)}"/>`);
      towers.push(`<rect x="${x}" y="${900 - h}" width="${w}" height="${h + 300}" fill="${r() > 0.5 ? "#3a1240" : "#4a1a4a"}"/>${win.join("")}`);
      x += w + 6;
    }
    const confetti = Array.from({ length: 36 }, () => {
      const c = ["#ffd23f", "#ffffff", "#5ee7ff", "#ff3d7f"][Math.floor(r() * 4)];
      const cx = (r() * S).toFixed(0), cy = (r() * 650).toFixed(0);
      return `<rect x="${cx}" y="${cy}" width="${(6 + r() * 8).toFixed(0)}" height="${(10 + r() * 12).toFixed(0)}" rx="3" fill="${c}" opacity=".8" transform="rotate(${(r() * 180).toFixed(0)} ${cx} ${cy})"/>`;
    }).join("");

    const back = svg(S, S, `
      <defs>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ff9a3d"/><stop offset=".45" stop-color="#ff5a4a"/><stop offset=".75" stop-color="#b8235a"/><stop offset="1" stop-color="#4a0f3a"/>
        </linearGradient>
        <radialGradient id="sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#fff3c4"/><stop offset=".5" stop-color="#ffd27a" stop-opacity=".8"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="street" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#2a0c30"/><stop offset="1" stop-color="#14061c"/>
        </linearGradient>
        <linearGradient id="lamp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fff6d0" stop-opacity=".65"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="${S}" height="${S}" fill="url(#dusk)"/>
      <circle cx="600" cy="700" r="320" fill="url(#sun)"/>
      ${confetti}
      ${towers.join("")}
      <rect x="0" y="900" width="${S}" height="300" fill="url(#street)"/>
      <path d="M0 990 H1200" stroke="#ffd27a" stroke-width="6" stroke-dasharray="60 40" opacity=".5"/>
      <!-- billboard poles and lamp light -->
      <rect x="470" y="560" width="26" height="360" fill="#2a1030"/><rect x="860" y="560" width="26" height="360" fill="#2a1030"/>
      <rect x="440" y="620" width="480" height="16" fill="#2a1030"/>
      <path d="M420 190 L520 190 L560 560 L330 560 Z" fill="url(#lamp)" opacity=".5"/>
      <path d="M840 190 L940 190 L1030 560 L800 560 Z" fill="url(#lamp)" opacity=".5"/>
      <rect x="300" y="200" width="790" height="370" rx="18" fill="#1a0a24" stroke="#fff" stroke-width="8"/>
    `);

    const board = await rounded("work-city.webp", 762, 342, 10, "centre");
    const boardFront = svg(S, S, `
      <!-- billboard lamps -->
      ${[400, 600, 800, 1000].map((lx) => `<rect x="${lx - 22}" y="168" width="44" height="22" rx="6" fill="#2a1030"/><rect x="${lx - 3}" y="150" width="6" height="22" fill="#2a1030"/><ellipse cx="${lx}" cy="192" rx="18" ry="6" fill="#fff6c8"/>`).join("")}
      <!-- banner across the billboard foot -->
      <rect x="330" y="478" width="560" height="64" rx="12" fill="#ff3d7f" stroke="#fff" stroke-width="4"/>
      <text x="610" y="522" fill="#fff" font-family="Arial Black, Arial, sans-serif" font-size="30" font-weight="900" text-anchor="middle" letter-spacing="2">CHAI STREET · BRAND FILM</text>
      <!-- NEW starburst -->
      <g transform="translate(1060 220)">
        <polygon points="${Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12, rr = i % 2 ? 58 : 80; return `${(rr * Math.cos(a)).toFixed(1)},${(rr * Math.sin(a)).toFixed(1)}`; }).join(" ")}" fill="#ffd23f" stroke="#fff" stroke-width="5"/>
        <text x="0" y="14" fill="#c2301a" font-family="Arial Black, Arial, sans-serif" font-size="38" font-weight="900" text-anchor="middle" transform="rotate(-12)">NEW!</text>
      </g>
    `);

    // Phone playing a commercial, with views and likes, right
    const pw = 260, ph = 470;
    const screenPic = await rounded("work-jungle.webp", pw - 28, ph - 90, 20);
    const phoneBase = svg(pw, ph, `
      <rect width="${pw}" height="${ph}" rx="38" fill="#14102e" stroke="#fff" stroke-width="6"/>
      <rect x="${pw / 2 - 40}" y="16" width="80" height="14" rx="7" fill="#2b2650"/>`);
    const phoneTop = svg(pw, ph, `
      <circle cx="${pw / 2}" cy="${ph / 2}" r="44" fill="#fff" fill-opacity=".9"/>
      <path d="M${pw / 2 - 14} ${ph / 2 - 22} L${pw / 2 + 24} ${ph / 2} L${pw / 2 - 14} ${ph / 2 + 22} Z" fill="#ff3d7f"/>
      <rect x="26" y="56" width="56" height="30" rx="8" fill="#ffd23f"/>
      <text x="54" y="78" fill="#14102e" font-family="Arial Black, Arial, sans-serif" font-size="18" font-weight="900" text-anchor="middle">AD</text>
      <rect x="${pw - 92}" y="56" width="66" height="30" rx="8" fill="#000" fill-opacity=".6"/>
      <text x="${pw - 59}" y="78" fill="#fff" font-family="Arial, sans-serif" font-size="18" font-weight="700" text-anchor="middle">0:30</text>
      <rect x="26" y="${ph - 58}" width="${pw - 52}" height="8" rx="4" fill="#fff" fill-opacity=".35"/>
      <rect x="26" y="${ph - 58}" width="${(pw - 52) * 0.62}" height="8" rx="4" fill="#ff3d7f"/>`);
    const phone = await sharp(phoneBase)
      .composite([{ input: screenPic, left: 14, top: 44 }, { input: phoneTop, left: 0, top: 0 }])
      .png()
      .toBuffer();
    const phoneTurned = await turned(phone, 8);

    const bubble = (bx, by, w, text, bg, icon) => `
      <g transform="translate(${bx} ${by})">
        <rect width="${w}" height="58" rx="29" fill="${bg}" stroke="#fff" stroke-width="4"/>
        ${icon}
        <text x="${w / 2 + 18}" y="38" fill="#fff" font-family="Arial Black, Arial, sans-serif" font-size="24" font-weight="900" text-anchor="middle">${text}</text>
      </g>`;
    const heart = `<path transform="translate(22 14) scale(1.2)" d="M12 21 C5 15 0 11 0 6 C0 2.5 2.7 0 6 0 C8.5 0 10.6 1.4 12 3.5 C13.4 1.4 15.5 0 18 0 C21.3 0 24 2.5 24 6 C24 11 19 15 12 21 Z" fill="#fff"/>`;
    const play = `<path d="M26 16 L50 29 L26 42 Z" fill="#fff"/>`;
    const flame = `<path d="M36 12 C44 22 50 28 44 40 C40 47 30 47 26 40 C22 33 28 28 30 22 C32 28 36 28 36 22 Z" fill="#fff"/>`;

    // Megaphone with sound waves, left
    const front = svg(S, S, `
      <g transform="translate(40 610) rotate(-14)">
        <path d="M0 50 H50 L190 -10 V190 L50 130 H0 Z" fill="#ffd23f" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>
        <rect x="-20" y="46" width="34" height="88" rx="10" fill="#ff3d7f" stroke="#fff" stroke-width="6"/>
        <path d="M60 130 L80 200 H110 L96 140" fill="#ff3d7f" stroke="#fff" stroke-width="6" stroke-linejoin="round"/>
        <path d="M220 40 C240 70 240 110 220 140 M250 10 C285 60 285 120 250 170 M280 -20 C330 50 330 130 280 200" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>
      </g>
      ${bubble(870, 560, 200, "1.2M", "#ff3d7f", heart)}
      ${bubble(950, 650, 230, "5M views", "#2f7bff", play)}
      ${bubble(60, 860, 240, "TRENDING", "#ff8a2b", flame)}
      ${chip(560, 140, "BRAND FILMS", "#c2301a", "#fff", 20)}
      ${chip(40, 540, "CAMPAIGNS", "#8a5cff", "#fff", 20)}
      ${chip(880, 1080, "COMMERCIALS", "#14102e", "#fff", 20)}
      ${sparkle(1150, 140, 1.8)}${sparkle(260, 300, 1.5)}${sparkle(760, 640, 1.4, "#ffd23f")}${sparkle(1140, 760, 1.6)}
    `);

    const star = await sharp(img("c-mountain.png")).resize({ height: 560 }).png().toBuffer();

    return sharp(back)
      .composite([
        { input: board, left: 314, top: 214 },
        { input: boardFront, left: 0, top: 0 },
        { input: star, left: 520, top: 600 },
        { input: phoneTurned, left: 880, top: 700 },
        { input: front, left: 0, top: 0 },
      ])
      .webp({ quality: 86 })
      .toFile(img("v-ads.webp"));
  },

  /**
   * 5. Creative Design: the designer's canvas. The Silver Slate logo sits
   * selected on an artboard with its own colour palette, type sample and a
   * pen-tool curve, above a motion timeline; a brand card mock-up and a
   * Silver Slate designer complete it.
   */
  async design() {
    const logoFile = fileURLToPath(new URL("../public/logo-static.svg", import.meta.url));
    const logo = await sharp(logoFile, { density: 220 }).resize({ width: 520 }).png().toBuffer();
    const logoCard = await sharp(logoFile, { density: 160 }).resize({ width: 220 }).png().toBuffer();
    const brand = [
      ["#318DC4", "318DC4"], ["#D42E36", "D42E36"], ["#E5A92E", "E5A92E"], ["#88BC40", "88BC40"], ["#313131", "313131"], ["#FF3D7F", "FF3D7F"],
    ];

    const dots = Array.from({ length: 24 }, (_, i) => Array.from({ length: 24 }, (_, j) => `<circle cx="${25 + i * 50}" cy="${25 + j * 50}" r="2.2" fill="#fff" opacity=".22"/>`).join("")).join("");
    const win = { x: 230, y: 150, w: 920, h: 610 };
    const back = svg(S, S, `
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ff6aa6"/><stop offset=".5" stop-color="#d81f74"/><stop offset="1" stop-color="#6a0a3c"/>
        </linearGradient>
      </defs>
      <rect width="${S}" height="${S}" fill="url(#bg)"/>
      ${dots}
      <!-- big soft colour blobs -->
      <circle cx="1080" cy="120" r="160" fill="#ffd23f" opacity=".25"/>
      <circle cx="140" cy="1080" r="220" fill="#8a5cff" opacity=".25"/>
      <!-- app window -->
      <rect x="${win.x + 12}" y="${win.y + 18}" width="${win.w}" height="${win.h}" rx="24" fill="#3b0626" opacity=".35"/>
      <rect x="${win.x}" y="${win.y}" width="${win.w}" height="${win.h}" rx="24" fill="#24123a"/>
      <rect x="${win.x}" y="${win.y}" width="${win.w}" height="56" rx="24" fill="#33204f"/>
      <rect x="${win.x}" y="${win.y + 30}" width="${win.w}" height="26" fill="#33204f"/>
      ${["#ff5f57", "#febc2e", "#28c840"].map((c, i) => `<circle cx="${win.x + 32 + i * 28}" cy="${win.y + 28}" r="9" fill="${c}"/>`).join("")}
      <text x="${win.x + win.w / 2}" y="${win.y + 36}" fill="#d9c9ff" font-family="Arial, sans-serif" font-size="20" text-anchor="middle">silver-slate-brand.design</text>
      <!-- toolbar -->
      <rect x="${win.x + 16}" y="${win.y + 76}" width="62" height="310" rx="14" fill="#33204f"/>
      <g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M${win.x + 36} ${win.y + 98} L${win.x + 58} ${win.y + 118} L${win.x + 48} ${win.y + 120} L${win.x + 54} ${win.y + 132} L${win.x + 49} ${win.y + 134} L${win.x + 43} ${win.y + 122} L${win.x + 36} ${win.y + 128} Z" fill="#fff"/>
        <path d="M${win.x + 47} ${win.y + 158} L${win.x + 60} ${win.y + 186} L${win.x + 47} ${win.y + 198} L${win.x + 34} ${win.y + 186} Z"/>
        <text x="${win.x + 47}" y="${win.y + 254}" fill="#fff" stroke="none" font-family="Arial Black, Arial, sans-serif" font-size="34" text-anchor="middle">T</text>
        <rect x="${win.x + 33}" y="${win.y + 282}" width="28" height="28" rx="4"/>
        <circle cx="${win.x + 47}" cy="${win.y + 352}" r="15"/>
      </g>
      <rect x="${win.x + 20}" y="${win.y + 146}" width="54" height="62" rx="10" fill="#ff3d7f" opacity=".45"/>
      <!-- canvas -->
      <rect x="${win.x + 96}" y="${win.y + 76}" width="${win.w - 116}" height="${win.h - 96}" rx="14" fill="#f8f4fb"/>
    `);

    const lx = 420, ly = 290; // logo position on the canvas
    const canvasTop = svg(S, S, `
      <!-- selection box with handles round the logo -->
      <rect x="${lx - 14}" y="${ly - 14}" width="548" height="207" fill="none" stroke="#2f7bff" stroke-width="3"/>
      ${[[0, 0], [0.5, 0], [1, 0], [0, 0.5], [1, 0.5], [0, 1], [0.5, 1], [1, 1]].map(([a, b]) => `<rect x="${lx - 14 + a * 548 - 8}" y="${ly - 14 + b * 207 - 8}" width="16" height="16" fill="#fff" stroke="#2f7bff" stroke-width="3"/>`).join("")}
      <rect x="${lx + 200}" y="${ly + 206}" width="140" height="32" rx="8" fill="#2f7bff"/>
      <text x="${lx + 270}" y="${ly + 228}" fill="#fff" font-family="Arial, sans-serif" font-size="18" font-weight="700" text-anchor="middle">582 × 200</text>
      <!-- palette -->
      <text x="350" y="582" fill="#5a5470" font-family="Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="2">BRAND PALETTE</text>
      ${brand.map(([c, h], i) => `<circle cx="${380 + i * 92}" cy="630" r="34" fill="${c}" stroke="#fff" stroke-width="5"/><text x="${380 + i * 92}" y="690" fill="#5a5470" font-family="Arial, sans-serif" font-size="15" font-weight="700" text-anchor="middle">#${h}</text>`).join("")}
      <!-- type sample -->
      <text x="935" y="660" fill="#24123a" font-family="Arial Black, Arial, sans-serif" font-size="120" font-weight="900">Aa</text>
      <text x="940" y="700" fill="#5a5470" font-family="Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="1">DISPLAY · 800</text>
      <!-- pen-tool curve with anchors and handles, above the window -->
      <path d="M420 118 C500 20 640 150 790 64" stroke="#fff" stroke-width="6" fill="none"/>
      <line x1="420" y1="118" x2="500" y2="20" stroke="#ffd23f" stroke-width="3"/><line x1="790" y1="64" x2="640" y2="150" stroke="#ffd23f" stroke-width="3"/>
      <circle cx="500" cy="20" r="9" fill="#ffd23f"/><circle cx="640" cy="150" r="9" fill="#ffd23f"/>
      <rect x="410" y="108" width="20" height="20" fill="#ff3d7f" stroke="#fff" stroke-width="4"/><rect x="780" y="54" width="20" height="20" fill="#ff3d7f" stroke="#fff" stroke-width="4"/>
      <path d="M800 74 l34 14 -12 6 12 18 -8 5 -12 -18 -8 10 z" fill="#fff" stroke="#24123a" stroke-width="2"/>
    `);

    // Motion design timeline under the window, with a bouncing-ball motion path
    const tl = { x: 300, y: 890, w: 850 };
    const timeline = svg(S, S, `
      <!-- motion path with ghost frames -->
      <path d="M330 866 C420 786 520 786 600 866 C660 806 740 806 790 866" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="4 12" stroke-linecap="round"/>
      ${[[330, 866, 0.25], [400, 812, 0.4], [470, 796, 0.55], [540, 818, 0.7], [600, 866, 0.85], [700, 820, 1]].map(([cx, cy, o]) => `<circle cx="${cx}" cy="${cy}" r="20" fill="#ffd23f" opacity="${o}" stroke="#fff" stroke-width="3"/>`).join("")}
      <!-- timeline panel -->
      <rect x="${tl.x}" y="${tl.y}" width="${tl.w}" height="230" rx="20" fill="#24123a" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>
      <text x="${tl.x + 24}" y="${tl.y + 40}" fill="#d9c9ff" font-family="Arial, sans-serif" font-size="18" font-weight="700" letter-spacing="2">TIMELINE</text>
      <text x="${tl.x + tl.w - 24}" y="${tl.y + 40}" fill="#fff" font-family="Arial, sans-serif" font-size="18" font-weight="700" text-anchor="end">00:02:14</text>
      ${["Position", "Scale", "Opacity"].map((t, i) => {
        const ty = tl.y + 82 + i * 48;
        const keys = [[0.08, 0.35, 0.62, 0.9], [0.2, 0.5, 0.78], [0.12, 0.44, 0.7, 0.86]][i];
        const col = ["#ffd23f", "#5ee7ff", "#ff9ec2"][i];
        return `<text x="${tl.x + 24}" y="${ty + 6}" fill="#fff" font-family="Arial, sans-serif" font-size="17">${t}</text>
          <rect x="${tl.x + 130}" y="${ty - 10}" width="${tl.w - 160}" height="22" rx="6" fill="#33204f"/>
          ${keys.map((k) => { const kx = tl.x + 130 + k * (tl.w - 160); return `<rect x="${kx - 9}" y="${ty - 8}" width="18" height="18" fill="${col}" transform="rotate(45 ${kx} ${ty + 1})"/>`; }).join("")}`;
      }).join("")}
      <!-- playhead -->
      <line x1="${tl.x + 130 + 0.55 * (tl.w - 160)}" y1="${tl.y + 56}" x2="${tl.x + 130 + 0.55 * (tl.w - 160)}" y2="${tl.y + 214}" stroke="#ff3d7f" stroke-width="4"/>
      <path d="M${tl.x + 130 + 0.55 * (tl.w - 160) - 12} ${tl.y + 50} h24 l-12 14 z" fill="#ff3d7f"/>
      ${chip(980, 40, "BRANDING", "#2f7bff", "#fff", 20)}
      ${chip(860, 806, "MOTION DESIGN", "#8a5cff", "#fff", 20)}
      ${chip(560, 76, "GRAPHICS", "#ff3d7f", "#fff", 20)}
      ${sparkle(1160, 340, 1.8)}${sparkle(190, 380, 1.4, "#ffd23f")}${sparkle(1170, 860, 1.5)}
    `);

    // Brand card mock-up, overlapping the window corner
    const cw = 300, ch = 176;
    const card = await sharp(svg(cw, ch, `
        <rect width="${cw}" height="${ch}" rx="16" fill="#fff" stroke="#24123a" stroke-opacity=".15" stroke-width="2"/>
        <rect y="${ch - 26}" width="${cw}" height="26" fill="#24123a"/>
        ${["#318DC4", "#D42E36", "#E5A92E", "#88BC40"].map((c, i) => `<rect x="${i * 75}" y="${ch - 8}" width="75" height="8" fill="${c}"/>`).join("")}
        <text x="${cw / 2}" y="${ch - 33}" fill="#5a5470" font-family="Arial, sans-serif" font-size="14" text-anchor="middle">Imagine · Create · Entertain</text>`))
      .composite([{ input: logoCard, left: 40, top: 26 }])
      .png()
      .toBuffer();
    const cardTurned = await turned(card, -9);

    const designer = await sharp(img("c-rocket.png")).resize({ height: 620 }).png().toBuffer();

    return sharp(back)
      .composite([
        { input: logo, left: lx, top: ly },
        { input: canvasTop, left: 0, top: 0 },
        { input: timeline, left: 0, top: 0 },
        { input: cardTurned, left: 880, top: 960 },
        { input: designer, left: 26, top: 540 },
      ])
      .webp({ quality: 86 })
      .toFile(img("v-design.webp"));
  },

  /**
   * 7. Emerging Media & Interactive: step into the story. A Silver Slate
   * character in a VR headset stands before a portal into the Forest Friends
   * world, ringed by AR, gaming, 3D and touch-interaction pieces.
   */
  async xr() {
    const r = rng(57);
    const stars = Array.from({ length: 60 }, () => `<circle cx="${(r() * S).toFixed(0)}" cy="${(r() * 760).toFixed(0)}" r="${(r() * 2 + 0.5).toFixed(1)}" fill="#fff" opacity="${(r() * 0.5 + 0.25).toFixed(2)}"/>`).join("");
    const vp = { x: 620, y: 640 }, top = 800;
    const rows = Array.from({ length: 8 }, (_, i) => top + (S - top) * ((i + 1) / 8) ** 1.8);
    const cols = Array.from({ length: 25 }, (_, i) => -1800 + i * 200);
    const portal = { x: 640, y: 400, r: 250 };

    const back = svg(S, S, `
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#03263a"/><stop offset=".55" stop-color="#065a6b"/><stop offset="1" stop-color="#021a26"/>
        </linearGradient>
        <radialGradient id="halo" cx=".5" cy=".5" r=".5">
          <stop offset=".55" stop-color="#5ee7ff" stop-opacity=".55"/><stop offset="1" stop-color="#5ee7ff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04384a"/><stop offset="1" stop-color="#011219"/></linearGradient>
        <radialGradient id="pool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#22e3a1" stop-opacity=".6"/><stop offset="1" stop-color="#22e3a1" stop-opacity="0"/></radialGradient>
        <clipPath id="fc"><rect x="0" y="${top}" width="${S}" height="${S - top}"/></clipPath>
      </defs>
      <rect width="${S}" height="${S}" fill="url(#bg)"/>
      ${stars}
      <circle cx="${portal.x}" cy="${portal.y}" r="${portal.r + 110}" fill="url(#halo)"/>
      <rect x="0" y="${top}" width="${S}" height="${S - top}" fill="url(#floor)"/>
      <g clip-path="url(#fc)" stroke="#22e3a1" stroke-width="2.5" fill="none">
        ${rows.map((y) => `<line x1="0" y1="${y.toFixed(0)}" x2="${S}" y2="${y.toFixed(0)}" opacity=".45"/>`).join("")}
        ${cols.map((x) => `<line x1="${vp.x}" y1="${vp.y}" x2="${x}" y2="${S + 40}" opacity=".3"/>`).join("")}
      </g>
      <line x1="0" y1="${top}" x2="${S}" y2="${top}" stroke="#22e3a1" stroke-width="3" opacity=".7"/>
      <ellipse cx="630" cy="1110" rx="260" ry="60" fill="url(#pool)"/>
    `);

    // The portal: the Forest Friends world in a glowing ring
    const d = portal.r * 2;
    const world = await sharp(img("forest.webp"))
      .resize(d, d, { fit: "cover", position: "centre" })
      .composite([{ input: svg(d, d, `<circle cx="${portal.r}" cy="${portal.r}" r="${portal.r}" fill="#fff"/>`), blend: "dest-in" }])
      .png()
      .toBuffer();
    const ring = svg(S, S, `
      <circle cx="${portal.x}" cy="${portal.y}" r="${portal.r}" fill="none" stroke="#5ee7ff" stroke-width="14"/>
      <circle cx="${portal.x}" cy="${portal.y}" r="${portal.r + 22}" fill="none" stroke="#22e3a1" stroke-width="4" stroke-dasharray="30 18"/>
      <circle cx="${portal.x}" cy="${portal.y}" r="${portal.r + 46}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 14" opacity=".7"/>
      ${Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; return `<circle cx="${(portal.x + (portal.r + 22) * Math.cos(a)).toFixed(0)}" cy="${(portal.y + (portal.r + 22) * Math.sin(a)).toFixed(0)}" r="6" fill="#fff"/>`; }).join("")}
    `);

    // HUD, controller, wireframe cube, AR tablet, tap button
    const heart = (hx, hy, fill) => `<path transform="translate(${hx} ${hy}) scale(1.3)" d="M12 21 C5 15 0 11 0 6 C0 2.5 2.7 0 6 0 C8.5 0 10.6 1.4 12 3.5 C13.4 1.4 15.5 0 18 0 C21.3 0 24 2.5 24 6 C24 11 19 15 12 21 Z" fill="${fill}" stroke="#fff" stroke-width="2"/>`;
    const cube = (cx, cy, s, stroke) => {
      const p = [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]].map(([x, y, z]) => {
        const a = 0.6, b = 0.45;
        const x1 = x * Math.cos(a) - z * Math.sin(a), z1 = x * Math.sin(a) + z * Math.cos(a);
        const y1 = y * Math.cos(b) - z1 * Math.sin(b);
        return [cx + x1 * s, cy + y1 * s];
      });
      const e = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
      return e.map(([i, j]) => `<line x1="${p[i][0].toFixed(1)}" y1="${p[i][1].toFixed(1)}" x2="${p[j][0].toFixed(1)}" y2="${p[j][1].toFixed(1)}" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>`).join("") + p.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#fff"/>`).join("");
    };

    const hero = { x: 522, y: 540, h: 560 };
    const eye = { x: hero.x + 109, y: hero.y + 65 };
    const front = svg(S, S, `
      <defs><linearGradient id="hs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22e3a1"/><stop offset="1" stop-color="#2f7bff"/></linearGradient></defs>
      <!-- VR headset on the character -->
      <path d="M${eye.x - 40} ${eye.y - 4} C${eye.x - 48} ${eye.y - 30} ${eye.x + 48} ${eye.y - 30} ${eye.x + 40} ${eye.y - 4}" stroke="#14102e" stroke-width="7" fill="none"/>
      <rect x="${eye.x - 38}" y="${eye.y - 16}" width="76" height="34" rx="12" fill="#14102e" stroke="#fff" stroke-width="3"/>
      <rect x="${eye.x - 32}" y="${eye.y - 10}" width="64" height="22" rx="9" fill="url(#hs)"/>
      <path d="M${eye.x - 24} ${eye.y - 3} H${eye.x - 8} M${eye.x + 8} ${eye.y - 3} H${eye.x + 24}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <!-- game HUD, top right -->
      <g transform="translate(860 50)">
        <rect width="300" height="110" rx="18" fill="#021a26" fill-opacity=".75" stroke="#5ee7ff" stroke-width="3"/>
        ${heart(20, 18, "#ff3d7f")}${heart(58, 18, "#ff3d7f")}${heart(96, 18, "#ff3d7f")}${heart(134, 18, "#3b4a5a")}
        <text x="280" y="44" fill="#ffd23f" font-family="Arial Black, Arial, sans-serif" font-size="22" font-weight="900" text-anchor="end">LV 7</text>
        <text x="20" y="90" fill="#fff" font-family="Arial Black, Arial, sans-serif" font-size="26" font-weight="900" letter-spacing="2">SCORE 12,450</text>
      </g>
      <!-- 3D wireframe cube, left -->
      ${cube(220, 450, 78, "#5ee7ff")}
      <!-- game controller, right -->
      <g transform="translate(905 600) rotate(-6) scale(.9)">
        <path d="M40 0 H200 C240 0 262 30 268 70 L280 150 C284 182 250 196 228 172 L190 128 H50 L12 172 C-10 196 -44 182 -40 150 L-28 70 C-22 30 0 0 40 0 Z" fill="#14102e" stroke="#fff" stroke-width="6"/>
        <path d="M54 54 V98 M32 76 H76" stroke="#5ee7ff" stroke-width="12" stroke-linecap="round"/>
        <circle cx="190" cy="56" r="13" fill="#ffd23f"/><circle cx="218" cy="82" r="13" fill="#ff3d7f"/><circle cx="162" cy="82" r="13" fill="#22e3a1"/><circle cx="190" cy="108" r="13" fill="#2f7bff"/>
      </g>
      <!-- tap to play with touch ripples, bottom right -->
      <g transform="translate(870 880)">
        <rect width="270" height="70" rx="35" fill="#22e3a1" stroke="#fff" stroke-width="4"/>
        <text x="116" y="46" fill="#021a26" font-family="Arial Black, Arial, sans-serif" font-size="25" font-weight="900" text-anchor="middle" letter-spacing="1">TAP TO PLAY</text>
        <circle cx="258" cy="62" r="26" fill="none" stroke="#fff" stroke-width="4" opacity=".9"/>
        <circle cx="258" cy="62" r="46" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/>
        <path d="M252 58 V98 L262 90 L270 108 L278 104 L270 86 H284 Z" fill="#fff" stroke="#021a26" stroke-width="3" stroke-linejoin="round"/>
      </g>
      ${chip(720, 80, "VR", "#2f7bff")}
      ${chip(130, 590, "3D", "#14c9a4")}
      ${chip(960, 800, "GAMING", "#ff3d7f")}
      ${chip(870, 990, "INTERACTIVE", "#8a5cff", "#fff", 20)}
      ${sparkle(400, 170, 1.8)}${sparkle(1130, 470, 1.6, "#22e3a1")}${sparkle(380, 700, 1.4, "#5ee7ff")}${sparkle(860, 300, 1.5)}
    `);

    // AR tablet with a cube popping out of the screen, bottom left
    const tw = 300, th = 210;
    const tabletScreen = await rounded("forest.webp", tw - 28, th - 28, 14, "west");
    const tablet = await sharp(svg(tw, th, `<rect width="${tw}" height="${th}" rx="24" fill="#14102e" stroke="#fff" stroke-width="6"/>`))
      .composite([{ input: tabletScreen, left: 14, top: 14 }, { input: svg(tw, th, `<rect x="14" y="14" width="${tw - 28}" height="${th - 28}" rx="14" fill="#021a26" opacity=".35"/>`), left: 0, top: 0 }])
      .png()
      .toBuffer();
    const tabletTurned = await turned(tablet, -8);
    const ar = svg(S, S, `
      ${cube(230, 770, 50, "#ffd23f")}
      <path d="M150 700 v-26 h26 M310 674 h26 v26 M336 846 v26 h-26 M176 872 h-26 v-26" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M200 860 L230 900 L260 860" stroke="#ffd23f" stroke-width="3" fill="none" stroke-dasharray="4 8" opacity=".8"/>
      ${chip(70, 1060, "AR", "#ff8a2b")}
    `);

    const person = await sharp(img("c-mountain.png")).resize({ height: hero.h }).png().toBuffer();

    return sharp(back)
      .composite([
        { input: world, left: portal.x - portal.r, top: portal.y - portal.r },
        { input: ring, left: 0, top: 0 },
        { input: tabletTurned, left: 70, top: 860 },
        { input: ar, left: 0, top: 0 },
        { input: person, left: hero.x, top: hero.y },
        { input: front, left: 0, top: 0 },
      ])
      .webp({ quality: 86 })
      .toFile(img("v-xr.webp"));
  },
};

const only = process.argv[2];
for (const [name, make] of Object.entries(scenes)) {
  if (only && only !== name) continue;
  const info = await make();
  console.log(`v-${name}.webp`, info.width, "×", info.height, Math.round(info.size / 1024), "KB");
}
