import { type Accent, steps } from "@/lib/content";

import { Eyebrow } from "./Eyebrow";

const badgeColor: Record<Accent, string> = {
  blue: "bg-blue",
  red: "bg-red",
  amber: "bg-amber text-ink",
  green: "bg-green",
};

/** Section 3 — structure from Theme 1 ("What we offer" box inside a section), styled with Theme 2. */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="pt-10 pb-20 sm:pb-[120px]">
      <div className="wrap">
        <div className="relative isolate overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-white before:absolute before:-top-[260px] before:-right-[180px] before:-z-10 before:size-[640px] before:rounded-full before:bg-[radial-gradient(circle,rgba(47,107,255,.35),transparent_70%)] sm:rounded-[48px] sm:px-14 sm:py-[72px]">
          <div className="reveal mb-14 flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow className="text-amber">What we offer</Eyebrow>
              <h2 id="services-title" className="mt-3.5 max-w-[720px] text-[clamp(40px,5.6vw,72px)]">
                From first sketch to final frame.
              </h2>
            </div>
            <p className="max-w-[400px] text-[17px] text-white/65">
              A dedicated team and proper management for every film, series or brand video — and above all, peace of
              mind.
            </p>
          </div>

          <ol className="grid gap-6 lg:grid-cols-3">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="reveal rounded-[32px] border border-white/10 bg-ink-2 p-9 hover:-translate-y-1 hover:border-amber"
              >
                <span
                  aria-hidden="true"
                  className={`mb-7 grid size-16 place-items-center rounded-[20px] font-display text-[26px] font-bold ${badgeColor[s.accent]}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-3.5 text-[32px]">{s.title}</h3>
                <p className="mb-6 text-[15.5px] text-white/70">{s.text}</p>
                <ul className="flex flex-wrap gap-2" aria-label={`${s.title} services`}>
                  {s.tags.map((t) => (
                    <li key={t} className="rounded-full bg-white/[.08] px-3 py-1.5 text-[13px] font-medium">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
