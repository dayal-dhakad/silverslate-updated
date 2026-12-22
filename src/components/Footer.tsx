import { siteConfig, siteHost } from "@/lib/site";

import { Logo } from "./Logo";

const columns = [
  {
    title: "Originals",
    links: [
      { label: "Wild Sparkles", href: "#wild-sparkles" },
      { label: "Characters", href: "#characters" },
      { label: "All projects", href: "#originals" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "About", href: "#studio" },
      { label: "Services", href: "#services" },
      { label: "Awards", href: "#awards" },
    ],
  },
  {
    title: "Follow",
    links: siteConfig.social.map((s) => ({ label: s.label, href: s.href || "#" })),
  },
];

export function Footer() {
  return (
    <footer className="slate reveal bg-night-2 pb-10 text-dim">
      {/* Clapperboard: the top stick snaps shut when the footer scrolls into view */}
      <div aria-hidden="true" className="clapper mb-16 mob:mb-12">
        <div className="clap-stick clap-arm" />
        <div className="clap-stick clap-base" />
      </div>
      <div className="wrap">
        <div className="mb-14 grid grid-cols-[1.4fr_1fr_1fr_1fr] gap-10 tab:grid-cols-[repeat(2,1fr)] mob:mb-10 mob:grid-cols-[repeat(3,auto)] mob:justify-between mob:gap-x-4 mob:gap-y-8">
          <div className="mob:col-span-full">
            <Logo />
            <p className="mt-[18px] max-w-[320px] text-[15px]">
              {siteConfig.legalName} — an original-IP animation studio for stories, characters and digital experiences.
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-4 text-[17px] font-bold text-white">{col.title}</h2>
              <ul>
                {col.links.map((l) => {
                  const external = l.href.startsWith("http");
                  return (
                    <li key={l.label} className="mb-2.5 text-[15px]">
                      <a href={l.href} className="hover:text-emerald" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {l.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-line pt-7 text-[14px]">
          <span>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
          </span>
          <span>{siteHost}</span>
        </div>
      </div>
    </footer>
  );
}
