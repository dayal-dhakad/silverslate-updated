import type { StaticImageData } from "next/image";

import forest from "@/assets/img/forest.webp";
import hero from "@/assets/img/hero.png";
import krishna from "@/assets/img/krishna.webp";
import workCity from "@/assets/img/work-city.png";
import workJungle from "@/assets/img/work-jungle.png";
import workSpace from "@/assets/img/work-space.png";
import wsLegacy from "@/assets/img/ws-legacy.webp";

export const marqueeItems = [
  "2D Animation",
  "3D Animation",
  "Storyboarding",
  "Character Design",
  "AR & VR",
  "Post Production",
];

export type Accent = "blue" | "red" | "amber" | "green";

export const values: { title: string; text: string; accent: Accent }[] = [
  { title: "Innovation", text: "Determined to take our imagination to sky heights.", accent: "blue" },
  { title: "Passion", text: "Committed to creating the best product in the marketplace.", accent: "red" },
  { title: "Entertainment", text: "Bringing happiness into every viewer’s life.", accent: "amber" },
  { title: "Growth", text: "Collective growth for our company, people and clients.", accent: "green" },
];

export const steps: { title: string; text: string; tags: string[]; accent: Accent }[] = [
  {
    title: "Pre-production",
    text: "We establish the plot, script and shots so every frame is right before animation begins.",
    tags: ["Script", "Storyboard", "Character design", "Animatic"],
    accent: "blue",
  },
  {
    title: "Production",
    text: "Storyline and presentation drive everything. We maximise the viewer experience in every possible way.",
    tags: ["2D animation", "3D modelling", "Rigging", "Lighting"],
    accent: "red",
  },
  {
    title: "Post production",
    text: "Where the magic lands — editing, sound, VFX and colour grading that mesmerise the audience.",
    tags: ["Editing", "Sound & dubbing", "VFX", "Colour grade"],
    accent: "green",
  },
];

export type WorkCategory = "ip" | "series" | "brand";
export type WorkSize = "big" | "tall" | "wide" | "normal";
export type TagTone = "amber" | "red" | "sky" | "green";

export interface WorkItem {
  title: string;
  meta: string;
  tag: string;
  tone: TagTone;
  size: WorkSize;
  categories: WorkCategory[];
  image: StaticImageData;
  alt: string;
  objectPosition?: string;
}

export const workFilters: { label: string; value: "all" | WorkCategory }[] = [
  { label: "All", value: "all" },
  { label: "Original IP", value: "ip" },
  { label: "Series", value: "series" },
  { label: "Brand films", value: "brand" },
];

export const works: WorkItem[] = [
  {
    title: "Wild Sparkles",
    meta: "The Lost Legacy · Season 1",
    tag: "Flagship · 3D Series",
    tone: "amber",
    size: "big",
    categories: ["ip", "series"],
    image: wsLegacy,
    alt: "Wild Sparkles heroine in an orange cape crouched in ancient jungle ruins",
  },
  {
    title: "Friends Forever",
    meta: "Krishna & Sudama’s Journey",
    tag: "Coming soon",
    tone: "red",
    size: "tall",
    categories: ["ip"],
    image: krishna,
    alt: "Young Krishna hugging his friend Sudama at a gurukul under a banyan tree",
  },
  {
    title: "Forest Friends",
    meta: "3D Series",
    tag: "In development",
    tone: "sky",
    size: "normal",
    categories: ["ip", "series"],
    image: forest,
    alt: "Forest Friends animal ensemble: a wolf, a fennec fox, a red panda, a cheetah and a gazelle",
  },
  {
    title: "Jungle Whispers",
    meta: "52 × 11 min",
    tag: "3D Series",
    tone: "amber",
    size: "normal",
    categories: ["series"],
    image: workJungle,
    alt: "Boy and baby elephant exploring a glowing jungle",
  },
  {
    title: "The Star Painter",
    meta: "Feature in development",
    tag: "Original IP",
    tone: "green",
    size: "wide",
    categories: ["ip"],
    image: hero,
    alt: "Girl painting glowing stars into the night sky from a floating island",
    objectPosition: "70% center",
  },
  {
    title: "Bolt & Whiskers",
    meta: "Short film · 7 min",
    tag: "2D Short",
    tone: "sky",
    size: "normal",
    categories: ["series"],
    image: workSpace,
    alt: "Round robot and cat astronaut floating near a ringed planet",
  },
  {
    title: "Chai Street",
    meta: "Commercial · 60 sec",
    tag: "Brand film",
    tone: "red",
    size: "normal",
    categories: ["brand"],
    image: workCity,
    alt: "Whimsical miniature Indian street at sunset with rickshaws and kites",
  },
];

/** TODO: replace with real, approved client testimonials before launch. */
export const testimonials: { quote: string; name: string; company: string; initials: string }[] = [
  {
    quote: "Their services are beyond anything I could have imagined. It gets my highest recommendation.",
    name: "Johnny Appleseed",
    company: "Apple Studios",
    initials: "JA",
  },
  {
    quote: "We needed a reliable team for some finishing touches. Reliable, fair and trustworthy — A+ quality.",
    name: "Seth MacFarlane",
    company: "Aktish Solutions",
    initials: "SM",
  },
  {
    quote: "Absolutely amazing results. Their services are beyond anything. Thank you!",
    name: "Mr. Generic",
    company: "Design Lab",
    initials: "MG",
  },
];
