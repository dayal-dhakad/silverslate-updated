import Image from "next/image";

import { images, wildSparkles as ws } from "@/lib/content";
import { siteConfig } from "@/lib/site";

import { Sparkles } from "./Sparkles";
import { SquadVideo } from "./SquadVideo";
import { TrailerLink } from "./TrailerLink";

export function Spotlight() {
  const instagram = siteConfig.social.find((s) => s.label === "Instagram")?.href;

  return (
    <section
      id="wild-sparkles"
      aria-labelledby="ws-heading"
      className="spotlight-bg isolate overflow-hidden py-0"
    >
      <Sparkles density={9000} />
      <div className="wrap">
        <div className="grid h-svh grid-cols-[.95fr_1.05fr] content-center items-center gap-[clamp(32px,6vw,72px)] pt-[clamp(88px,12svh,120px)] pb-[clamp(24px,5svh,64px)] tab:grid-cols-[1fr] tab:gap-[clamp(16px,3svh,40px)] tab:pt-[84px]">
          <div className="reveal">
            <span className="eyebrow text-emerald">Our flagship original</span>
            <h2 id="ws-heading" className="grad-text mt-[clamp(10px,2svh,20px)] mb-2 text-[length:clamp(36px,min(10vw,13svh),150px)] leading-[.88]">
              Wild Sparkles
            </h2>
            <p className="mb-[clamp(12px,2.6svh,26px)] font-display text-[length:clamp(18px,min(2.6vw,3.6svh),34px)] font-bold text-gold">The Lost Legacy</p>
            <p className="mb-[clamp(14px,2.8svh,28px)] max-w-[520px] text-[length:clamp(14px,2svh,17px)] text-white/75 tab:line-clamp-4 mob:line-clamp-3">{ws.logline}</p>
            <ul className="mb-[clamp(16px,3.6svh,36px)] flex flex-wrap gap-2 tab:hidden">
              {ws.chips.map((c) => (
                <li key={c} className="rounded-full border border-emerald/40 bg-emerald/8 px-[14px] py-2 text-[13px] font-bold text-emerald">
                  {c}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-3">
              <TrailerLink className="btn btn-primary magnetic">
                <span className="play" aria-hidden="true" /> Watch the trailer
              </TrailerLink>
              <a href="#contact" className="btn btn-glass magnetic">
                Licensing &amp; partnerships
              </a>
              {instagram && (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="btn btn-glass magnetic h-[52px] w-[52px] justify-center p-0 hover:text-pink"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                    <circle cx="12" cy="12" r="4.2" />
                    <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          <div className="ws-frame tilt reveal relative rounded-[28px] [transform-style:preserve-3d]">
            <Image
              src={images.wsTitle}
              alt="Wild Sparkles key art: two heroines in action poses as green and gold sparkle dust bursts around them in ancient ruins"
              sizes="(max-width: 1040px) 100vw, 640px"
              className="aspect-[16/10] max-h-[62svh] w-full rounded-[28px] tab:max-h-[24svh] mob:max-h-[20svh] object-cover shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)]"
            />
            <span className="absolute -top-[22px] right-7 rotate-[4deg] rounded-full bg-gold px-[18px] py-2.5 font-display text-[15px] font-extrabold text-ink shadow-[0_12px_30px_-10px_rgba(255,201,77,.7)] [transform:translateZ(40px)]">
              Season 1
            </span>
          </div>
        </div>

        <div className="grid h-svh grid-cols-[1fr_1.4fr] content-center items-center gap-[clamp(28px,5vw,56px)] pt-[clamp(88px,12svh,120px)] pb-[clamp(24px,5svh,64px)] tab:grid-cols-[1fr] tab:gap-[clamp(16px,3svh,32px)] tab:pt-[84px] mob:pb-4">
          <figure className="crew-img reveal group relative aspect-[4/5] h-[min(72svh,640px)] max-w-full justify-self-center overflow-hidden rounded-[28px] tab:aspect-auto tab:h-[30svh] tab:w-full tab:max-w-[640px] mob:h-[20svh]">
            <SquadVideo />
            <figcaption className="absolute bottom-5 left-6 z-[2] font-bold">The Sparkle Squad</figcaption>
          </figure>
          <div className="reveal">
            <span className="eyebrow text-emerald">Meet the crew</span>
            <h3 className="mt-[clamp(10px,2svh,16px)] mb-[clamp(10px,2.2svh,18px)] text-[length:clamp(26px,min(4vw,6.5svh),54px)]">{ws.crewHeading}</h3>
            <p className="mb-[clamp(12px,2.6svh,22px)] text-[length:clamp(14px,2svh,16px)] text-white/72 mob:line-clamp-2">{ws.crewCopy}</p>
            <ul className="mb-[clamp(12px,3svh,24px)] flex flex-wrap gap-2" aria-label="The heroes">
              {ws.heroes.map((h) => (
                <li
                  key={h.name}
                  className={`rounded-full px-[14px] py-2 font-display text-[15px] mob:px-3 mob:py-1 mob:text-[13px] font-bold ${h.lead ? "bg-gold text-ink" : "border border-white/20 bg-white/6 text-white"}`}
                >
                  {h.name}
                  {h.lead && <span className="ml-1.5 text-[11px] font-bold tracking-[.12em] uppercase opacity-70">Lead</span>}
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-[repeat(3,1fr)] gap-3 mob:gap-2">
              {ws.facts.map((f) => (
                <div key={f.label} className="rounded-[18px] border border-white/12 bg-white/3 p-[clamp(10px,2svh,16px)] mob:rounded-[14px]">
                  <b className="block font-display text-[length:clamp(17px,2.8svh,22px)] text-emerald">{f.value}</b>
                  <span className="block text-[13px] leading-[1.3] text-white/60 mob:text-[11px]">{f.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div id="ws-journey" className="pt-[clamp(16px,3svh,32px)] pb-[clamp(48px,8svh,80px)]">
          <div className="reveal mb-[clamp(16px,4svh,32px)] flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow text-emerald">The journey</span>
              <h3 className="mt-[clamp(10px,2svh,16px)] text-[length:clamp(26px,min(4vw,6.5svh),54px)]">The road to Lakufa.</h3>
            </div>
          </div>
          <ol className="grid grid-cols-[repeat(4,1fr)] gap-4 tab:grid-cols-[repeat(2,1fr)] mob:gap-2.5">
            {ws.journey.map((j, i) => (
              <li
                key={j.title}
                className="reveal rounded-3xl border border-white/12 bg-white/3 p-[clamp(14px,3svh,24px)] mob:rounded-[18px] mob:p-3.5 hover:-translate-y-1.5 hover:border-emerald hover:bg-emerald/5"
              >
                <div className="outline-num mb-[clamp(8px,2svh,16px)] font-display text-[length:clamp(28px,5.5svh,44px)] leading-none font-extrabold" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h4 className="mb-2 text-[length:clamp(18px,3svh,24px)] font-bold mob:mb-1 mob:text-[17px]">{j.title}</h4>
                <p className="text-[length:clamp(13px,2svh,15px)] text-white/70 mob:text-[12.5px] mob:leading-[1.45]">{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
