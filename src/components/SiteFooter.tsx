import { siteConfig, siteHost } from "@/lib/site";

import { Logo } from "./Logo";

const columns = [
  {
    title: "Studio",
    links: [
      { label: "About", href: "#about" },
      { label: "Work", href: "#work" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Pre-production", href: "#services" },
      { label: "Production", href: "#services" },
      { label: "Post production", href: "#services" },
    ],
  },
];

/** Section 7 — Theme 2 footer. */
export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-4 mb-4 rounded-[32px] bg-ink pt-[72px] pb-10 text-white/70 sm:rounded-[48px]">
      <div className="wrap">
        <div className="mb-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-[18px] max-w-[320px] text-[15px]">
              {siteConfig.legalName} — a one-stop studio for animation, storytelling and digital experiences.
            </p>
          </div>
          {columns.map((col) => (
            <FooterColumn key={col.title} title={col.title} links={col.links} />
          ))}
          <FooterColumn
            title="Follow"
            links={siteConfig.social.map((s) => ({ label: s.label, href: s.href || "#", external: Boolean(s.href) }))}
          />
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-7 text-sm">
          <span>
            © {year} {siteConfig.legalName}. All rights reserved.
          </span>
          <span>{siteHost}</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string; external?: boolean }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-4 text-lg text-white">{title}</h2>
      <ul className="space-y-2.5 text-[15px]">
        {links.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="hover:text-amber"
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
