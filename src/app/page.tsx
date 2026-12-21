import { Awards } from "@/components/Awards";
import { BusinessVerticals } from "@/components/BusinessVerticals";
import { Characters } from "@/components/Characters";
import { Contact } from "@/components/Contact";
import { Cta } from "@/components/Cta";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Nav } from "@/components/Nav";
import { Originals } from "@/components/Originals";
import { SiteEffects } from "@/components/SiteEffects";
import { Spotlight } from "@/components/Spotlight";
import { Stats, Testimonials } from "@/components/Stats";
import { Pipeline, Studio } from "@/components/Studio";
import { awards, images, steps, wildSparkles, works } from "@/lib/content";
import { siteConfig } from "@/lib/site";

function JsonLd() {
  const url = siteConfig.url;
  const sameAs = siteConfig.social.map((s) => s.href).filter(Boolean);
  const orgId = `${url}/#organization`;

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        alternateName: siteConfig.shortName,
        url,
        logo: `${url}/icon-512.png`,
        email: siteConfig.email,
        slogan: "Little spark, big creation.",
        description: siteConfig.description,
        address: { "@type": "PostalAddress", addressCountry: "IN" },
        knowsAbout: steps.flatMap((s) => s.tags),
        award: awards.map((a) => `${a.title} (${a.year})`),
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: siteConfig.name,
        inLanguage: "en-IN",
        publisher: { "@id": orgId },
      },
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${url}/#website` },
        about: { "@id": orgId },
        primaryImageOfPage: `${url}${images.wsTitle.src}`,
      },
      {
        "@type": "TVSeries",
        "@id": `${url}/#wild-sparkles`,
        name: "Wild Sparkles",
        alternateName: "Wild Sparkles — The Lost Legacy",
        description: wildSparkles.logline,
        character: wildSparkles.heroes.map((h) => ({ "@type": "Person", name: h.name })),
        keywords: "Eartha, Lakufa, adventure school, mystical island, kids animated series",
        genre: ["Animation", "Action", "Adventure", "Kids & Family"],
        image: `${url}${images.wsTitle.src}`,
        trailer: {
          "@type": "VideoObject",
          name: "Wild Sparkles — trailer",
          description: wildSparkles.logline,
          url: siteConfig.trailerUrl,
          embedUrl: `https://www.youtube.com/embed/${siteConfig.trailerId}`,
          thumbnailUrl: `https://i.ytimg.com/vi/${siteConfig.trailerId}/hqdefault.jpg`,
        },
        numberOfSeasons: 1,
        inLanguage: "en",
        productionCompany: { "@id": orgId },
        url: `${url}/#wild-sparkles`,
      },
      {
        "@type": "ItemList",
        name: "Silver Slate originals and work",
        itemListElement: works.map((w, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: w.title,
            description: w.tag ? `${w.tag} — ${w.meta}` : w.meta,
            image: `${url}${w.image.src}`,
            creator: { "@id": orgId },
          },
        })),
      },
    ],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export default function Home() {
  return (
    <>
      <JsonLd />
      <Nav />
      <Hero />
      <Marquee />
      <main id="main">
        <Spotlight />
        <Characters />
        <Originals />
        <BusinessVerticals />
        <Awards />
        <Studio />
        <Pipeline />
        <Stats />
        <Testimonials />
        <Cta />
        <Contact />
      </main>
      <Footer />
      <SiteEffects />
    </>
  );
}
