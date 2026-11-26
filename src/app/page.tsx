import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { RevealObserver } from "@/components/RevealObserver";
import { Services } from "@/components/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { Testimonials } from "@/components/Testimonials";
import { Work } from "@/components/Work";
import { siteConfig } from "@/lib/site";

function StructuredData() {
  const sameAs = siteConfig.social.map((s) => s.href).filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        logo: `${siteConfig.url}/icon-512.png`,
        email: siteConfig.email,
        description: siteConfig.description,
        slogan: "Little spark. Big creation.",
        address: { "@type": "PostalAddress", addressCountry: "IN" },
        knowsAbout: ["2D animation", "3D animation", "Storyboarding", "Character design", "AR & VR", "Post production"],
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        inLanguage: "en-IN",
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Hero />
      <Marquee />
      <main id="main" tabIndex={-1} className="outline-none">
        <About />
        <Services />
        <Work />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
      <RevealObserver />
    </>
  );
}
