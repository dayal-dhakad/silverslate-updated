const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://silverslate.in";

export const siteConfig = {
  name: "Silver Slate Animation",
  shortName: "Silver Slate",
  legalName: "Silver Slate Pvt Ltd",
  url: rawUrl.replace(/\/+$/, ""),
  email: "hello@silverslate.in",
  locale: "en_IN",
  title: "Silver Slate Animation — 2D, 3D & Original IP Animation Studio in India",
  description:
    "Silver Slate is an Indian animation studio creating original IP, 2D & 3D series, brand films and AR/VR experiences — from first sketch to final frame. Little spark, big creation.",
  keywords: [
    "animation studio India",
    "2D animation",
    "3D animation",
    "original IP animation",
    "kids animated series",
    "brand film production",
    "character design",
    "storyboarding",
    "AR VR animation",
    "Silver Slate Animation",
  ],
  themeColor: "#0B1230",
  nav: [
    { label: "Home", href: "#top" },
    { label: "Studio", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ],
  /** TODO: add the real profile URLs. Empty entries render as placeholders and are left out of structured data. */
  social: [
    { label: "Instagram", href: "" },
    { label: "YouTube", href: "" },
    { label: "LinkedIn", href: "" },
  ],
} as const;

export const siteHost = new URL(siteConfig.url).host.replace(/^www\./, "");
