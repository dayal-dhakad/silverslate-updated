import type { ReactNode } from "react";

import { siteConfig } from "@/lib/site";

import { ContactForm } from "./ContactForm";

const icons: Record<string, ReactNode> = {
  Instagram: <path fillRule="evenodd" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m0 2.2A2.8 2.8 0 0 0 4.2 7v10A2.8 2.8 0 0 0 7 19.8h10a2.8 2.8 0 0 0 2.8-2.8V7A2.8 2.8 0 0 0 17 4.2zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6M17.3 5.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4" />,
  YouTube: <path fillRule="evenodd" d="M4 5h16a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3m6 3.5v7l6-3.5z" />,
  Facebook: <path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.8C11 2 10 3.6 10 6v2H7.5v3H10v11h4V11h2.7l.4-3z" />,
  LinkedIn: <path d="M3 9h4v12H3zM5 3a2.1 2.1 0 1 1 0 4.2A2.1 2.1 0 0 1 5 3m4.5 6h3.8v1.7c.6-1 1.9-2 3.9-2 4 0 4.8 2.5 4.8 5.9V21h-4v-5.7c0-1.5-.1-3.2-2.1-3.2s-2.4 1.5-2.4 3.1V21h-4z" />,
};

const linkClass = "block w-fit transition-colors hover:text-emerald";

export function Contact() {
  const { headOffice, workStation, phones, emails } = siteConfig.contact;
  const lines = (rows: readonly string[]) => rows.map((r) => <span key={r} className="block">{r}</span>);

  const details = [
    { title: "Email", body: emails.map((e) => <a key={e} href={`mailto:${e}`} className={linkClass}>{e}</a>) },
    { title: "Phone", body: phones.map((p) => <a key={p} href={`tel:${p.replace(/[^+\d]/g, "")}`} className={linkClass}>{p}</a>) },
    { title: "Head office", body: lines(headOffice) },
    { title: "Work station", body: lines(workStation) },
  ];
  // Profiles without a URL in site.ts stay hidden until one is added.
  const social = siteConfig.social.filter((s) => s.href && icons[s.label]);

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-10 bg-night pt-20 pb-20 mob:pt-14 mob:pb-12">
      <div className="wrap grid grid-cols-[1fr_1fr] gap-[clamp(40px,7vw,110px)] tab:grid-cols-[1fr] tab:gap-12">
        <div className="reveal">
          <h2 id="contact-heading" className="text-[length:clamp(34px,4.4vw,56px)]">Let’s stay in touch</h2>
          <p className="mt-4 max-w-[440px] text-[16px] text-dim">
            Feel free to discuss your projects, or send us any questions you have.
          </p>

          <dl className="mt-10 grid grid-cols-[repeat(2,1fr)] gap-x-8 gap-y-7 text-[15px] mob:mt-8 mob:grid-cols-[1fr] mob:gap-y-5">
            {details.map((d) => (
              <div key={d.title}>
                <dt className="mb-1 text-[14px] text-dim">{d.title}</dt>
                <dd>{d.body}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-8 -ml-2.5 flex gap-2 mob:mt-6">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-11 w-11 place-items-center transition-colors hover:text-emerald">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-6 w-6">{icons[s.label]}</svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
