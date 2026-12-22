import { stats, testimonials, testimonialsIntro } from "@/lib/content";

export function Stats() {
  return (
    <div className="bg-ivory py-[clamp(40px,8svh,96px)] text-ink tab:py-14 mob:py-10">
      <div className="wrap">
        <dl className="reveal grid grid-cols-[repeat(4,1fr)] border-t border-[rgba(20,16,46,.12)] tab:grid-cols-[repeat(2,1fr)]">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end border-r border-[rgba(20,16,46,.12)] px-6 pt-9 last:border-r-0 tab:nth-2:border-r-0">
              <dt className="font-medium text-muted">{s.label}</dt>
              <dd className={`block font-display text-[length:clamp(56px,7vw,96px)] leading-none font-extrabold ${s.color}`} data-count={s.value}>
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1 text-gold" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, n) => (
        <svg key={n} viewBox="0 0 24 24" className={`h-5 w-5 ${n < rating ? "fill-current" : "fill-white/15"}`} aria-hidden="true">
          <path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.53L12 17.5l-5.87 3.07 1.12-6.53L2.5 9.41l6.56-.95z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section aria-labelledby="testi-heading" className="bg-night py-0">
      <div className="wrap screen h-auto! pt-[clamp(56px,8svh,80px)]! mob:pt-12!">
        <div className="reveal mb-[clamp(16px,4svh,64px)] flex shrink-0 flex-wrap items-end justify-between gap-[clamp(10px,3svh,32px)]">
          <div>
            <span className="eyebrow">Kind words</span>
            <h2 id="testi-heading" className="mt-[clamp(10px,2svh,18px)] max-w-[780px] text-[length:clamp(32px,min(6vw,8.5svh),84px)]">
              What our clients say.
            </h2>
          </div>
          <p className="max-w-[360px] text-[length:clamp(14px,2svh,17px)] text-dim">{testimonialsIntro}</p>
        </div>
        <div className="rail flex flex-wrap justify-center gap-5">
          {testimonials.map((t) => (
            <figure
              key={t.title}
              className="reveal flex basis-[calc((100%_-_40px)/3)] flex-col gap-[clamp(14px,3svh,28px)] min-[1200px]:basis-[calc((100%_-_60px)/4)] rounded-[28px] border border-line bg-night-2 p-[clamp(20px,3.6svh,34px)] mob:rounded-[22px] hover:-translate-y-1.5 hover:border-white/30"
            >
              <div className="flex items-center justify-between gap-4">
                <Stars rating={t.rating} />
                <span className="font-display text-[72px] leading-[.5] text-emerald" aria-hidden="true">
                  &ldquo;
                </span>
              </div>
              <blockquote className="flex-1">
                <p className="text-[length:clamp(15px,2.3svh,18px)] font-medium">{t.quote}</p>
              </blockquote>
              <figcaption className="border-t border-line pt-5 text-[14px] text-dim">
                <b className="block font-display text-[18px] text-white">{t.title}</b>
                Client review
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
