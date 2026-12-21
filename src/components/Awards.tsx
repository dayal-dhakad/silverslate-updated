import Image from "next/image";

import { awardGallery, awards, awardsIntro, awardsPosterAlt, images } from "@/lib/content";

function Trophy() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-ink">
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  );
}

export function Awards() {
  return (
    <section id="awards" aria-labelledby="awards-heading" className="awards-bg overflow-hidden pt-[clamp(88px,11svh,104px)] pb-[clamp(28px,5svh,48px)]">
      <div className="wrap">
        <div className="reveal mb-[clamp(16px,3svh,28px)] flex flex-col items-center justify-center gap-[clamp(6px,1.2svh,12px)] text-center">
          <span className="eyebrow">Awards &amp; recognition</span>
          <h2 id="awards-heading" className="mx-auto text-[length:clamp(30px,min(4.4vw,6.5svh),56px)]">
            Celebrated on <span className="text-gold">the big stage.</span>
          </h2>
          <p className="max-w-[620px] text-[length:clamp(14px,1.8svh,16px)] text-dim mob:line-clamp-3">{awardsIntro}</p>
        </div>

        <div className="grid grid-cols-[repeat(2,minmax(0,1fr))] gap-8 tab:grid-cols-[minmax(0,1fr)]">
          {/* Centred in its half; as tall as the column beside it, trimming only the foot of the stage. */}
          <figure className="reveal relative aspect-[18/25] justify-self-center min-h-[clamp(380px,52svh,460px)] overflow-hidden rounded-[24px] border border-[rgba(255,201,77,.3)] shadow-[0_40px_90px_-40px_rgba(255,201,77,.45)] tab:hidden">
            <Image
              src={images.awardsPoster}
              alt={awardsPosterAlt}
              sizes="(max-width: 1040px) 1px, 340px"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <span className="beam" aria-hidden="true" />
          </figure>

          <div className="flex min-w-0 flex-col">
            <ol className="grid gap-[clamp(6px,1.1svh,10px)]" aria-label="Latest awards">
              {awards.slice(0, 3).map((a) => (
                <li
                  key={a.title}
                  className="reveal grid grid-cols-[44px_1fr] items-center gap-4 rounded-[20px] border border-[rgba(255,201,77,.25)] bg-[linear-gradient(140deg,rgba(255,201,77,.12),rgba(255,255,255,.02))] px-4 py-[clamp(7px,1.2svh,11px)] hover:translate-x-1.5 hover:border-gold"
                >
                  <span className="medal grid h-11 w-11 place-items-center rounded-full" aria-hidden="true">
                    <Trophy />
                  </span>
                  <div>
                    <small className="text-[11px] font-bold tracking-[.16em] text-gold uppercase">{a.year}</small>
                    <h3 className="mt-0.5 text-[length:clamp(15px,2svh,18px)] leading-[1.2] font-bold">{a.title}</h3>
                    {a.detail ? <p className="mt-0.5 text-[length:clamp(12.5px,1.6svh,14px)] text-dim">{a.detail}</p> : null}
                  </div>
                </li>
              ))}
            </ol>

            <div className="rail min-h-[130px] flex-1 mt-[clamp(10px,1.6svh,14px)] grid grid-cols-[repeat(3,minmax(0,1fr))] gap-3">
              {awardGallery.map((g) => (
                <figure
                  key={g.image.src}
                  className="reveal group overflow-hidden rounded-[18px] border border-[rgba(255,201,77,.25)] bg-[rgba(255,201,77,.05)] hover:border-gold"
                >
                  <a href={g.image.src} target="_blank" rel="noopener" className="relative block h-full w-full overflow-hidden bg-[#0d0b24] tab:aspect-[4/3] tab:h-auto">
                    <Image
                      src={g.image}
                      alt={g.alt}
                      sizes="(max-width: 1040px) min(82vw, 420px), 200px"
                      className="absolute inset-0 h-full w-full object-contain p-2 transition-[scale] duration-700 ease-out-soft group-hover:scale-105"
                    />
                  </a>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
