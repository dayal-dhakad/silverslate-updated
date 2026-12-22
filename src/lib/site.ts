const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://silverslate.in";

export const siteConfig = {
  name: "Silver Slate Animation",
  shortName: "Silver Slate",
  /** As on the logo, certificates and LinkedIn page. */
  legalName: "Silver Slate Animation Pvt. Ltd.",
  url: rawUrl.replace(/\/+$/, ""),
  email: "studio@silverslate.in",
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
  /** WhatsApp number (+91 93982 20645) for enquiries: country code + number, digits only. */
  whatsapp: "919398220645",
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
    emails: ["studio@silverslate.in"],
  },
  /** The same two offices, structured for search engines (schema.org PostalAddress). */
  offices: [
    {
      name: "Head office",
      streetAddress: "Lt. Bhagirath Prasad, In Front Of Bata, New Market",
      addressLocality: "Patna",
      addressRegion: "Bihar",
      postalCode: "800001",
      addressCountry: "IN",
    },
    {
      name: "Work station",
      streetAddress: "Vitthal Rao Nagar, Hitech City",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      postalCode: "500081",
      addressCountry: "IN",
    },
  ],
  locale: "en_IN",
  /** Search-result title (keep it under ~60 characters). */
  title: "Silver Slate Animation | Original IP Animation Studio in India",
  /** Title for link previews on social apps. */
  shareTitle: "Silver Slate Animation — Original Worlds, Unforgettable Characters",
  /** Search-result snippet (keep it under ~160 characters). */
  description:
    "Original-IP animation studio in Patna and Hyderabad, India: 2D/3D animated series, characters, brand films and AR/VR. Home of Wild Sparkles — The Lost Legacy.",
  keywords: [
    "Silver Slate Animation",
    "animation studio India",
    "animation studio Patna",
    "animation studio Hyderabad",
    "original IP animation",
    "Wild Sparkles",
    "Wild Sparkles The Lost Legacy",
    "2D/3D animated series",
    "3D animation studio",
    "kids animated series India",
    "character design",
    "brand film production",
    "AI animation",
    "AR VR animation",
  ],
  themeColor: "#0B0A22",
  /** Wild Sparkles trailer on YouTube. */
  trailerUrl: "https://www.youtube.com/watch?v=HMwsvZOrtG0",
  trailerId: "HMwsvZOrtG0",
  /** Wild Sparkles' own Instagram, linked from the Wild Sparkles section. */
  wildSparklesInstagram: "https://www.instagram.com/wild__sparkles",
  /** Add the real profile URLs. Empty entries render as "#" and are left out of structured data. */
  social: [
    { label: "Facebook", href: "https://www.facebook.com/share/1FhCdoKoW3/" },
    { label: "Instagram", href: "https://www.instagram.com/silverslateanimations" },
    { label: "YouTube", href: "https://www.youtube.com/@silverslateanimations" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/silver-slate-animation-pvt-ltd/",
    },
  ],
} as const;

/** Opens a WhatsApp chat with the studio, with the message already typed. */
export const whatsappLink = (message: string) =>
  `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;

export const siteHost = new URL(siteConfig.url).host.replace(/^www\./, "");
