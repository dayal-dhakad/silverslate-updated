import { testimonials } from "@/lib/content";

import { Eyebrow } from "./Eyebrow";

const cardBg = ["bg-ink", "bg-blue", "bg-green"];

/** Section 5 — Theme 2 "Loved by our clients". */
export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title" className="pb-20 sm:pb-[120px]">
      <div className="wrap">
        <div className="reveal mb-14">
          <Eyebrow>Kind words</Eyebrow>
          <h2 id="testimonials-title" className="mt-3.5 max-w-[720px] text-[clamp(40px,5.6vw,72px)]">
            Loved by our clients.
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className={`reveal flex flex-col justify-between gap-7 rounded-[32px] p-8 text-white ${cardBg[i % cardBg.length]}`}
            >
              <div aria-hidden="true" className="font-display text-[64px] leading-[.6] text-amber">
                &ldquo;
              </div>
              <blockquote className="text-lg font-medium">
                <p>{t.quote}</p>
              </blockquote>
              <figcaption className="flex items-center gap-3 text-sm">
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-white/20 font-bold">
                  {t.initials}
                </span>
                <span>
                  <b>{t.name}</b>
                  <br />
                  {t.company}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
