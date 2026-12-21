const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://silverslate.in";

export const siteConfig = {
  name: "Silver Slate Animation",
  shortName: "Silver Slate",
  legalName: "Silver Slate Pvt Ltd",
  url: rawUrl.replace(/\/+$/, ""),
  email: "hello@silverslate.in",
  /**
   * Contact form email, from https://dashboard.emailjs.com (all three are safe to publish).
   * The template can use {{name}}, {{phone}}, {{email}} and {{message}}.
   * While any of them is empty the form opens WhatsApp instead.
   */
  emailjs: {
    serviceId: "service_xvxzrey" as string,
    templateId: "template_7bw008m" as string,
    publicKey: "Gk5QScCMSAiIKy3Cg" as string,
  },
  /** WhatsApp number for product enquiries: country code + number, digits only. */
  whatsapp: "919334990377",
  /** Shown in the Contact section. */
  contact: {
    headOffice: [
      "Lt. Bhagirath Prasad",
      "In Front Of Bata, New Market",
      "Patna, Bihar 800001",
    ],
    workStation: [
      "Vitthal Rao Nagar",
      "Hitech City, Hyderabad",
      "Telangana 500081",
    ],
    phones: ["+91 93982 20645"],
    emails: ["info@silverslate.in", "studio@silverslate.in"],
  },
  locale: "en_IN",
  title: "Silver Slate Animation — Original Worlds, Unforgettable Characters",
  description:
    "Silver Slate Animation is an Indian original-IP animation studio creating 2D/3D series, characters and brand films. Home of Wild Sparkles — The Lost Legacy.",
  keywords: [
    "Silver Slate Animation",
    "animation studio India",
    "original IP animation",
    "Wild Sparkles",
    "Wild Sparkles The Lost Legacy",
    "2D/3D animated series",
    "2D animation",
    "kids animated series India",
    "character design",
    "brand film production",
    "AR VR animation",
  ],
  themeColor: "#0B0A22",
  /** Wild Sparkles trailer on YouTube. */
  trailerUrl: "https://www.youtube.com/watch?v=HMwsvZOrtG0",
  trailerId: "HMwsvZOrtG0",
  /** Add the real profile URLs. Empty entries render as "#" and are left out of structured data. */
  social: [
    { label: "Instagram", href: "https://www.instagram.com/dayal_dhakad/" },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@SilverSlateAnimations",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/Silver-slate-animation-PvtLtd-102068538205146/",
    },
    { label: "LinkedIn", href: "" },
  ],
} as const;

/** Opens a WhatsApp chat with the studio, with the message already typed. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;

export const siteHost = new URL(siteConfig.url).host.replace(/^www\./, "");
