"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { verticals, verticalsIntro, type VerticalIcon } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

/** Line art for each card, drawn on a 120 × 120 grid in the card's ink. */
const art: Record<VerticalIcon, ReactNode> = {
  film: (
    <>
      <rect x="14" y="46" width="92" height="58" rx="8" className="fill" />
      <path d="M14 46 L100 22 L106 40 L20 64 Z" />
      <path d="M34 40 L44 57 M56 34 L66 51 M78 28 L88 45" />
      <path d="M50 66 L50 90 L72 78 Z" className="solid" />
    </>
  ),
  kids: (
    <>
      <rect x="14" y="62" width="40" height="40" rx="6" className="fill" />
      <rect x="62" y="62" width="40" height="40" rx="6" />
      <rect x="38" y="18" width="40" height="40" rx="6" className="fill" />
      <path d="M26 92 L34 72 L42 92 M29 85 H39" />
      <path d="M74 72 V92 H86 C92 92 92 82 86 82 H74 M74 72 H85 C90 72 90 82 85 82" />
      <path d="M66 30 C60 26 50 28 50 38 C50 48 60 50 66 46" />
      <path
        d="M100 18 L103 26 L111 28 L103 30 L100 38 L97 30 L89 28 L97 26 Z"
        className="solid"
      />
    </>
  ),
  ai: (
    <>
      <rect x="30" y="30" width="60" height="60" rx="12" className="fill" />
      <path d="M42 30 V16 M60 30 V16 M78 30 V16 M42 90 V104 M60 90 V104 M78 90 V104 M30 42 H16 M30 60 H16 M30 78 H16 M90 42 H104 M90 60 H104 M90 78 H104" />
      <path
        d="M60 42 L64 56 L78 60 L64 64 L60 78 L56 64 L42 60 L56 56 Z"
        className="solid"
      />
    </>
  ),
  ads: (
    <>
      <path d="M18 50 H36 L84 24 V96 L36 70 H18 Z" className="fill" />
      <path d="M36 50 V70" />
      <path d="M30 70 L38 100 H50 L44 70" />
      <path d="M96 46 C102 52 102 68 96 74 M104 36 C116 48 116 72 104 84" />
    </>
  ),
  design: (
    <>
      <path
        d="M60 14 C30 14 12 36 12 60 C12 86 32 106 56 106 C64 106 66 100 62 94 C58 88 62 82 70 82 H84 C98 82 108 72 108 58 C108 32 86 14 60 14 Z"
        className="fill"
      />
      <circle cx="38" cy="50" r="7" className="solid" />
      <circle cx="58" cy="34" r="7" className="solid" />
      <circle cx="82" cy="42" r="7" className="solid" />
      <circle cx="36" cy="76" r="7" className="solid" />
    </>
  ),
  ip: (
    <>
      <path
        d="M38 34 L60 24 L82 34 L104 46 L94 64 L84 58 V104 H36 V58 L26 64 L16 46 Z"
        className="fill"
      />
      <path d="M50 28 C52 38 68 38 70 28" />
      <path
        d="M60 60 L64 70 L74 71 L66 78 L69 88 L60 82 L51 88 L54 78 L46 71 L56 70 Z"
        className="solid"
      />
    </>
  ),
  xr: (
    <>
      <path
        d="M14 46 C14 38 20 34 28 34 H92 C100 34 106 38 106 46 V70 C106 80 100 86 92 86 H76 L68 76 C64 72 56 72 52 76 L44 86 H28 C20 86 14 80 14 70 Z"
        className="fill"
      />
      <circle cx="38" cy="58" r="10" />
      <circle cx="82" cy="58" r="10" />
      <path d="M20 22 C40 8 80 8 100 22 M24 104 C44 114 76 114 96 104" />
      <path d="M96 98 L100 104 L94 108" />
    </>
  ),
};

/** Cards on screen at once on desktop; the rest wait off either side. */
const VISIBLE = 3;
const LAST_START = verticals.length - VISIBLE;

const arrowClass =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/5 text-[20px] text-white transition-[background,opacity] duration-200 hover:bg-white/15 disabled:cursor-default disabled:opacity-30 disabled:hover:bg-white/5";

/** Time each set of cards stays on screen before the carousel moves on. */
const AUTOPLAY_MS = 4000;

export function BusinessVerticals() {
  /** Index of the leftmost card on screen (desktop only; tablets and phones swipe). */
  const [start, setStart] = useState(0);
  const go = (to: number) => setStart(Math.max(0, Math.min(LAST_START, to)));

  const sectionRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Autoplay: one card along every few seconds, back to the start after the
  // last. Waits while the pointer is on the cards or arrows, while keyboard
  // focus is in the section, while
  // it is off screen or the tab is hidden, and never moves on tablets and
  // phones (they swipe) or for visitors who ask for reduced motion. Any move,
  // by hand or by the timer, restarts the countdown.
  useEffect(() => {
    if (hovered || focused || !inView) return;
    const t = setInterval(() => {
      const desktop = matchMedia(
        "(min-width: 1041px) and (prefers-reduced-motion: no-preference)",
      ).matches;
      if (!desktop || document.hidden) return;
      setStart((s) => (s >= LAST_START ? 0 : s + 1));
    }, AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [start, hovered, focused, inView]);

  const hover = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  };

  return (
    <section
      ref={sectionRef}
      id="business-verticals"
      aria-labelledby="verticals-heading"
      className="scroll-mt-12 overflow-hidden bg-night py-0"
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div className="wrap screen h-auto! max-h-[calc(100svh-48px)] pt-[clamp(52px,7svh,68px)]! tab:pt-12! tab:max-h-none mob:pt-10! mob:pb-10!">
        <div className="reveal mb-[clamp(16px,4svh,44px)] shrink-0 text-center">
          <h2
            id="verticals-heading"
            className="text-[length:clamp(32px,min(6vw,8.5svh),84px)] text-gold"
          >
            Business Verticals
          </h2>
          <p className="mx-auto mt-2 max-w-[560px] text-[length:clamp(15px,2svh,18px)] text-dim">
            {verticalsIntro}
          </p>
        </div>
        <div
          className="vrail rail reveal flex h-[clamp(420px,58svh,560px)] min-h-0 mob:h-[clamp(460px,70svh,540px)]"
          {...hover}
        >
          {verticals.map((v, i) => {
            const num = String(i + 1).padStart(2, "0");
            const off = i < start || i >= start + VISIBLE;
            return (
              <a
                key={v.name}
                href={whatsappLink(
                  `Hi, I am interested in your ${v.name} services`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${v.name}: ${v.tags.join(", ")}. Enquire on WhatsApp`}
                className={`vcard${v.image ? " vcard-photo" : ""}${off ? " off" : ""}`}
                style={{ "--vf": v.from, "--vt": v.to } as CSSProperties}
              >
                {v.image ? (
                  <Image
                    src={v.image}
                    alt={v.alt ?? ""}
                    fill
                    sizes="(max-width: 1040px) 82vw, 560px"
                    className="vcard-bg"
                  />
                ) : (
                  <svg
                    viewBox="0 0 120 120"
                    className="vcard-art"
                    aria-hidden="true"
                  >
                    {art[v.icon]}
                  </svg>
                )}
                <span className="vcard-num" aria-hidden="true">
                  {num}
                </span>
                <span className="vcard-title" aria-hidden="true">
                  {v.name}
                </span>
                <div className="vcard-body">
                  <div className="vcard-text">
                    <h3
                      className={
                        v.image
                          ? "mb-1 text-[19px] leading-[1.15] font-bold"
                          : "mb-2 text-[26px] leading-[1.1] font-bold mob:text-[22px]"
                      }
                    >
                      {v.name}
                    </h3>
                    <p
                      className={
                        v.image
                          ? "mb-2 text-[13px] leading-[1.45]"
                          : "mb-3 text-[15px] leading-[1.5]"
                      }
                    >
                      {v.text}
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {v.tags.map((t) => (
                        <li key={t} className="vcard-tag">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="vcard-wa" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width="24"
                      height="24"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                    </svg>
                  </span>
                </div>
              </a>
            );
          })}
        </div>
        <div
          className="mt-[clamp(14px,2.6svh,28px)] flex shrink-0 items-center justify-center gap-5 tab:hidden"
          role="group"
          aria-label="Business verticals carousel"
          {...hover}
        >
          <button
            type="button"
            className={arrowClass}
            onClick={() => go(start - 1)}
            disabled={start === 0}
            aria-label="Previous verticals"
          >
            ←
          </button>
          <div className="flex gap-2">
            {verticals.map((v, i) => {
              const on = i >= start && i < start + VISIBLE;
              return (
                <button
                  key={v.name}
                  type="button"
                  onClick={() => go(i - 1)}
                  aria-label={`Show ${v.name}`}
                  aria-current={on ? "true" : undefined}
                  className={`h-2.5 cursor-pointer rounded-full border-0 p-0 transition-all duration-300 ${on ? "w-7 bg-gold" : "w-2.5 bg-white/30 hover:bg-white/60"}`}
                />
              );
            })}
          </div>
          <button
            type="button"
            className={arrowClass}
            onClick={() => go(start + 1)}
            disabled={start === LAST_START}
            aria-label="Next verticals"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
