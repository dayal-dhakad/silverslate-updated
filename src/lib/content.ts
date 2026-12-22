import type { StaticImageData } from "next/image";

import awardsPoster from "@/assets/img/awards-poster.webp";
import cert2026IitPatna from "@/assets/img/cert-2026-iit-patna.webp";
import cert2024Msme from "@/assets/img/cert-2024-msme-nomination.webp";
import cert2026Lk from "@/assets/img/cert-2026-lk-film-festival.webp";
import cBeanie from "@/assets/img/c-beanie.png";
import cCosmic from "@/assets/img/c-cosmic.png";
import cMountain from "@/assets/img/c-mountain.png";
import cRocket from "@/assets/img/c-rocket.png";
import characterUniverseImg from "@/assets/img/characters.webp";
import forest from "@/assets/img/forest.webp";
import hero from "@/assets/img/hero.webp";
import krishna from "@/assets/img/krishna.webp";
import studio from "@/assets/img/studio-imagination.webp";
import workCity from "@/assets/img/work-city.webp";
import workJungle from "@/assets/img/work-jungle.webp";
import workSpace from "@/assets/img/work-space.webp";
import wsLegacy from "@/assets/img/ws-legacy.webp";
import wsLegacyPortrait from "@/assets/img/ws-legacy-portrait.webp";
import vAds from "@/assets/img/v-ads.webp";
import vAi from "@/assets/img/v-ai.webp";
import vDesign from "@/assets/img/v-design.webp";
import vFilm from "@/assets/img/v-film.webp";
import vKids from "@/assets/img/v-kids.webp";
import vXr from "@/assets/img/v-xr.webp";
import wsMerch from "@/assets/img/ws-merch-collection.webp";
import wsTitle from "@/assets/img/ws-title.webp";

export const images = {
  awardsPoster,
  characterUniverse: characterUniverseImg,
  cBeanie,
  cCosmic,
  cMountain,
  cRocket,
  forest,
  hero,
  krishna,
  studio,
  workCity,
  workJungle,
  workSpace,
  wsLegacy,
  wsTitle,
};

export const navLinks = [
  { label: "Wild Sparkles", href: "#wild-sparkles" },
  { label: "Characters", href: "#characters" },
  { label: "Originals", href: "#originals" },
  { label: "Verticals", href: "#business-verticals" },
  { label: "Awards", href: "#awards" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
] as const;

export const marqueeItems = [
  "Original IP",
  "2D/3D Animation",
  "Character Design",
  "Storyboarding",
  "AR & VR",
  "Post Production",
];

/* ---------- Wild Sparkles (from the series concept) ---------- */

export const wildSparkles = {
  logline:
    "When 14-year-old Eartha learns that her father — the king of her tribe — has vanished with her mother and his ministers while searching for the mystical island of Lakufa, she can’t stay put. Breaking every rule of her adventure school, she and her friends set off on a quest full of clues, mythical creatures and ancient mysteries.",
  chips: [
    "2D/3D Series",
    "Action · Adventure",
    "Kids & Family",
    "100% Original IP",
  ],
  crewHeading: "Five friends. One missing king.",
  crewCopy:
    "At adventure school, Eartha and her friends learn to trust their senses — and each other. When the school rules say they can’t leave, they escape, outrun the guards and head for the unknown.",
  heroes: [
    { name: "Eartha", lead: true },
    { name: "Layna" },
    { name: "Irina" },
    { name: "Ajax" },
    { name: "Theron" },
  ],
  facts: [
    { value: "5", label: "Young heroes" },
    { value: "Lakufa", label: "The mystical island" },
    { value: "2D/3D", label: "Full animation pipeline" },
  ],
  journey: [
    {
      title: "The escape",
      text: "Eartha and her friends break out of adventure school, with the school guards hot on their heels.",
    },
    {
      title: "The first clue",
      text: "In Eartha’s village they find a mysterious flower that holds the secret to reaching Lakufa.",
    },
    {
      title: "Split apart",
      text: "Saving a mythical animal, Layna and Ajax are separated — now both groups must find each other.",
    },
    {
      title: "Lakufa",
      text: "The island hides mysteries, dangers and the trail of the missing king. Can they bring everyone home?",
    },
  ],
};

/* ---------- Characters ---------- */

export const characterUniverse = {
  image: characterUniverseImg,
  alt: "The Silver Slate character family: a chess-board king with a giant bishop hammer, two cheeky monkeys, little Krishna with his flute, a lion, a bunny, a kitten, a smiling village uncle and a band of young adventurers on a rock",
};

/* ---------- Originals ---------- */

export type WorkCategory = "ip" | "series" | "brand";
export type WorkFilter = "all" | WorkCategory;

export interface WorkItem {
  title: string;
  meta: string;
  tag: string;
  tone: "emerald" | "gold" | "orange" | "violet" | "pink";
  size: "big" | "tall" | "wide" | "poster" | "normal";
  categories: WorkCategory[];
  image: StaticImageData;
  alt: string;
  objectPosition?: string;
  /** Portrait cut shown instead on tablets and phones, where the card is taller than wide. */
  imagePortrait?: StaticImageData;
  /** Show a play button that opens the Wild Sparkles trailer. */
  trailer?: boolean;
}

export const workFilters: { label: string; value: WorkFilter }[] = [
  { label: "All", value: "all" },
  { label: "Original IP", value: "ip" },
  { label: "Series", value: "series" },
  { label: "Brand films", value: "brand" },
];

export const works: WorkItem[] = [
  {
    title: "Forest Friends",
    meta: "2D/3D Series",
    tag: "In development",
    tone: "violet",
    size: "big",
    categories: ["ip", "series"],
    image: forest,
    alt: "Forest Friends animal ensemble",
  },
  {
    title: "Friends Forever",
    meta: "Krishna & Sudama’s Journey",
    tag: "Coming soon",
    tone: "gold",
    size: "tall",
    categories: ["ip"],
    image: krishna,
    alt: "Friends Forever: Krishna and Sudama's Journey poster",
    objectPosition: "center top",
  },
  {
    title: "Wild Sparkles",
    meta: "The Lost Legacy · Season 1",
    tag: "",
    tone: "emerald",
    size: "poster",
    categories: ["ip", "series"],
    image: wsLegacy,
    imagePortrait: wsLegacyPortrait,
    alt: "Wild Sparkles heroine in jungle ruins",
    objectPosition: "center top",
    trailer: true,
  },
  {
    title: "Jungle Whispers",
    meta: "52 × 11 min",
    tag: "2D/3D Series",
    tone: "orange",
    size: "normal",
    categories: ["series"],
    image: workJungle,
    alt: "Boy and baby elephant exploring a glowing jungle",
    objectPosition: "center bottom",
  },
  {
    title: "The Star Painter",
    meta: "Feature in development",
    tag: "Original IP",
    tone: "emerald",
    size: "wide",
    categories: ["ip"],
    image: hero,
    alt: "Girl painting glowing stars into the night sky",
    objectPosition: "84% center",
  },
  {
    title: "Bolt & Whiskers",
    meta: "Short film · 7 min",
    tag: "2D Short",
    tone: "violet",
    size: "normal",
    categories: ["series"],
    image: workSpace,
    alt: "Round robot and cat astronaut near a ringed planet",
  },
  {
    title: "Chai Street",
    meta: "Commercial · 60 sec",
    tag: "Brand film",
    tone: "pink",
    size: "normal",
    categories: ["brand"],
    image: workCity,
    alt: "Miniature Indian street at sunset with rickshaws and kites",
  },
];

/* ---------- Business Verticals ---------- */

export type VerticalIcon =
  | "film"
  | "kids"
  | "ai"
  | "ads"
  | "design"
  | "ip"
  | "xr";

export interface Vertical {
  name: string;
  tags: string[];
  text: string;
  icon: VerticalIcon;
  /** Card gradient, top to bottom. */
  from: string;
  to: string;
  /** Full-bleed photo in place of the drawn art. */
  image?: StaticImageData;
  alt?: string;
}

export const verticalsIntro =
  "One creative ecosystem — concept to creation, production to distribution.";

export const verticals: Vertical[] = [
  {
    name: "Animation & Film",
    tags: ["2D", "3D", "VFX", "Films", "OTT Series"],
    text: "Story-first 2D and 3D animation, VFX, films and OTT series, made end to end in our studio.",
    icon: "film",
    from: "#2f7bff",
    to: "#0d2b8f",
    image: vFilm,
    alt: "From sketch to screen: a pencil storyboard of a Silver Slate character comes to life as the 3D character on a glowing wireframe stage, beside a projector lighting up Wild Sparkles and a film strip of studio stills",
  },
  {
    name: "Kids & Education",
    tags: ["Kids IP", "Rhymes", "Edutainment", "Learning"],
    text: "Original kids IP, rhymes and edutainment that make learning feel like play.",
    icon: "kids",
    from: "#ffc421",
    to: "#e86a0a",
    image: vKids,
    alt: "A sunny learning playground: a Silver Slate monkey swinging from a rainbow beside a chalkboard of ABC and 1 + 2 = 3, little Krishna playing his flute, a girl in pink, an open storybook and ABC blocks",
  },
  {
    name: "AI Production",
    tags: ["AI Films", "AI Ads", "AI Animation"],
    text: "AI-powered films, ads and animation: faster pipelines, guided by human storytellers.",
    icon: "ai",
    from: "#8a5cff",
    to: "#3a1ca8",
    image: vAi,
    alt: "Prompt to picture: a prompt for a Wild Sparkles jungle chase flows into a glowing AI chip, which renders an AI film, an AI ad and an AI animation from the studio, while a Silver Slate creator directs beside it",
  },
  {
    name: "Advertising",
    tags: ["Commercials", "Brand Films", "Campaigns"],
    text: "Commercials, brand films and campaigns with characters people remember.",
    icon: "ads",
    from: "#ff7a3d",
    to: "#c2301a",
    image: vAds,
    alt: "Campaign launch over the city at sunset: the studio’s Chai Street brand film on a lit billboard marked New, a commercial playing on a phone with 1.2M likes and 5M views, a megaphone, a Trending badge and a Silver Slate character in front",
  },
  {
    name: "Creative Design",
    tags: ["Branding", "Graphics", "Motion Design"],
    text: "Branding, graphics and motion design that give a name its look and its movement.",
    icon: "design",
    from: "#ff4f93",
    to: "#a3125a",
    image: vDesign,
    alt: "The designer’s canvas: the Silver Slate logo selected on an artboard with its brand palette and a type sample, a pen-tool curve, a motion timeline with keyframes and a bouncing-ball path, a brand card mock-up and a Silver Slate designer",
  },
  {
    name: "IP & Licensing",
    tags: ["Characters", "Toys", "Merchandise", "Distribution"],
    text: "Our characters off the screen: toys, merchandise and licensing, like the Wild Sparkles collection.",
    icon: "ip",
    from: "#3b2bd9",
    to: "#15123a",
    image: wsMerch,
    alt: "Wild Sparkles official merchandise: backpacks, t-shirt, hoodie, mug, bottle, cap, plush doll, notebook, pencil case, phone case, badges and cushion",
  },
  {
    name: "Emerging Media & Interactive",
    tags: ["AR", "VR", "Gaming", "3D Visualization", "Interactive"],
    text: "AR, VR, games, 3D visualization and interactive experiences you can step into.",
    icon: "xr",
    from: "#14c9a4",
    to: "#065a6b",
    image: vXr,
    alt: "Step into the story: a Silver Slate character in a VR headset before a glowing portal into the Forest Friends world, with a 3D wireframe cube, an AR tablet, a game controller and score display, and a Tap to Play button",
  },
];

/* ---------- Awards ---------- */

export const awardsIntro =
  "Our work and our people have been recognised for originality, craft and leadership — from Bangalore award stages to an international film festival.";

/** Newest first; the section lists the first three, the poster and search data carry all. Wording for MSME and LK follows the certificates. */
export const awards: { year: string; title: string; detail: string }[] = [
  {
    year: "2026",
    title: "LK International Short Film Festival",
    detail: "Kochi, Kerala — official participant with “Wild Sparkles”",
  },
  { year: "2025", title: "Best Production Studio", detail: "" },
  {
    year: "2024 & 2025",
    title: "Creative Entrepreneur of the Year",
    detail: "",
  },
  {
    year: "2024",
    title: "India 5000 Best MSME Awards",
    detail: "Nominee — Silver Slate Animation Pvt. Ltd.",
  },
  {
    year: "2023",
    title: "Leaders Forum Award",
    detail: "Woman Leaders Forum — Woman Leader Award in Leadership",
  },
  {
    year: "2022",
    title: "Rising Star of Animation Award",
    detail: "India’s Top 100 Brands — Global Triumph Foundation, Bangalore",
  },
  { year: "Honour", title: "Golden Pixel Award", detail: "" },
];

export const awardsPosterAlt =
  "Our Awards & Recognitions: Best Production Studio 2025, Creative Entrepreneur of the Year 2024 & 2025, Golden Pixel Award, Leaders Forum Award, Rising Star of Animation Award, India 5000 Best MSME Award 2024 and LK Short Film Festival Kochi 2026 Official Showcase Selection";

/** The three latest certificates. */
export const awardGallery: {
  image: StaticImageData;
  alt: string;
}[] = [
  {
    image: cert2026Lk,
    alt: "Certificate of participation for the film Wild Sparkles at the LK International Short Film Festival 2026, Kochi",
  },
  {
    image: cert2024Msme,
    alt: "Certificate of nomination, India 5000 Best MSME Awards 2024, presented to Silver Slate Animation Pvt. Ltd.",
  },
  {
    image: cert2026IitPatna,
    alt: "Certificate awarded to Mrs. Prinita Gautam for completing the AI-Powered Film & Reel Production program at IIT Patna, 6 December 2026, organised by World Technocon with E-Cell IIT Patna",
  },
];

/* ---------- Studio ---------- */

export const values = [
  {
    title: "Innovation",
    text: "Determined to take our imagination to sky heights.",
    color: "bg-violet",
  },
  {
    title: "Passion",
    text: "Committed to creating the best product in the marketplace.",
    color: "bg-orange",
  },
  {
    title: "Entertainment",
    text: "Bringing happiness into every viewer’s life.",
    color: "bg-gold",
  },
  {
    title: "Growth",
    text: "Collective growth for our company, people and clients.",
    color: "bg-emerald",
  },
];

export const steps = [
  {
    title: "Pre-production",
    text: "We establish the plot, script and shots so every frame is right before animation begins.",
    tags: ["Script", "Storyboard", "Character design", "Animatic"],
  },
  {
    title: "Production",
    text: "Storyline and presentation drive everything. We maximise the viewer experience in every possible way.",
    tags: ["2D/3D animation", "3D modelling", "Rigging", "Lighting"],
  },
  {
    title: "Post production",
    text: "Where the magic lands — editing, sound, VFX and colour grading that mesmerise the audience.",
    tags: ["Editing", "Sound & dubbing", "VFX", "Colour grade"],
  },
];

export const stats = [
  { value: 4, label: "Original IPs", color: "text-orange" },
  { value: 12, label: "Completed projects", color: "text-violet" },
  { value: 10, label: "Happy clients", color: "text-[#0BA67A]" },
  { value: 7, label: "Awards & honours", color: "text-[#D89A12]" },
];

export const testimonialsIntro =
  "Building relationships through creativity, quality and trust.";

export const testimonials: { title: string; quote: string; rating: number }[] =
  [
    {
      title: "Creative Excellence",
      quote:
        "A wonderful experience combining creativity, storytelling and technical expertise.",
      rating: 5,
    },
    {
      title: "Professional Partnership",
      quote:
        "They brought our vision to life with impressive creativity and professionalism.",
      rating: 5,
    },
    {
      title: "Innovation & AI",
      quote:
        "An innovative team combining AI technology with creative storytelling.",
      rating: 5,
    },
    {
      title: "Characters With Heart",
      quote:
        "Our characters went from rough sketches to personalities our audience instantly loved.",
      rating: 5,
    },
    {
      title: "On Time, Every Time",
      quote:
        "Clear timelines, regular updates and every milestone delivered as promised.",
      rating: 5,
    },
    {
      title: "Stunning Visual Quality",
      quote:
        "Every frame was polished, from lighting and colour to smooth, expressive animation.",
      rating: 5,
    },
    {
      title: "Collaborative Process",
      quote:
        "They listened closely, welcomed our feedback and made the whole journey enjoyable.",
      rating: 5,
    },
  ];
