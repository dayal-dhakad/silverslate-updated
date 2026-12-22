"use client";

import Image from "next/image";
import { useState } from "react";

import { type WorkFilter, type WorkItem, workFilters, works } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const sizeClass: Record<WorkItem["size"], string> = {
  big: "col-span-2 row-span-2",
  tall: "row-span-2",
  wide: "col-span-2",
  /* The third column is the one shaped like a 16:10 picture */
  poster: "col-start-3",
  normal: "",
};

const toneClass: Record<WorkItem["tone"], string> = {
  emerald: "bg-emerald text-ink",
  gold: "bg-gold text-ink",
  orange: "bg-orange text-white",
  violet: "bg-violet text-white",
  pink: "bg-pink text-white",
};

/** Cards crop to fill their height, so the width to load follows from card height × image ratio. */
const imageSizes = ({ image, size }: WorkItem) => {
  const width = (height: number, min: number) => `${Math.ceil(Math.max((height * image.width) / image.height, min))}px`;
  const desktop = width(size === "big" || size === "tall" ? 420 : 200, size === "big" || size === "wide" ? 570 : 345);
  return `(max-width: 640px) ${width(390, 420)}, (max-width: 1040px) ${width(450, 420)}, ${desktop}`;
};

export function Originals() {
  const [filter, setFilter] = useState<WorkFilter>("all");
  /** Title of the card whose trailer is playing in place. */
  const [playing, setPlaying] = useState<string | null>(null);
  const trailerId = siteConfig.trailerId;

  return (
    <section id="originals" aria-labelledby="originals-heading" className="bg-night py-0">
      <div className="wrap pt-[clamp(88px,12svh,120px)] pb-20 mob:pt-14 mob:pb-10">
        <div className="reveal mb-[clamp(16px,4svh,56px)] flex flex-wrap items-end justify-between gap-[clamp(12px,3svh,32px)]">
          <div>
            <span className="eyebrow">Originals &amp; work</span>
            <h2 id="originals-heading" className="mt-[clamp(10px,2svh,18px)] max-w-[780px] text-[length:clamp(32px,min(6vw,8.5svh),84px)]">
              Stories we own. Worlds we build.
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {workFilters.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={filter === f.value}
                onClick={() => {
                  setFilter(f.value);
                  setPlaying(null);
                }}
                className="cursor-pointer rounded-full border border-white/20 bg-transparent px-[18px] py-2.5 text-[14px] font-medium mob:px-3.5 mob:py-2 mob:text-[13px] text-white transition-[background,color] duration-200 ease-[ease] aria-pressed:bg-white aria-pressed:text-ink"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rail grid auto-rows-[clamp(170px,14vw,200px)] grid-flow-dense grid-cols-[1fr_1fr_1.25fr_1fr] gap-5 tab:h-[474px] mob:h-[414px]">
          {works.map((w) => {
            const big = w.size === "big";
            return (
              <article
                key={w.title}
                hidden={!(filter === "all" || w.categories.includes(filter))}
                className={`card reveal group relative overflow-hidden rounded-[26px] bg-night-2 ${sizeClass[w.size]}`}
              >
                {w.imagePortrait && (
                  /* Tablet and phone cards are taller than wide: a portrait cut keeps the whole title and hero */
                  <Image
                    src={w.imagePortrait}
                    alt={w.alt}
                    sizes="(max-width: 640px) 82vw, 420px"
                    className="relative hidden h-full w-full object-cover object-top transition-[scale] duration-[900ms] ease-out-soft group-hover:scale-[1.07] tab:block"
                  />
                )}
                <Image
                  src={w.image}
                  alt={w.alt}
                  sizes={imageSizes(w)}
                  style={w.objectPosition ? { objectPosition: w.objectPosition } : undefined}
                  className={`relative h-full w-full object-cover transition-[scale] duration-[900ms] ease-out-soft group-hover:scale-[1.07] ${w.imagePortrait ? "tab:hidden" : ""}`}
                />
                <div className="absolute right-[clamp(14px,2svh,22px)] bottom-[clamp(12px,2svh,20px)] left-[clamp(14px,2svh,22px)] z-[2] flex items-end justify-between gap-3">
                  <div>
                    {w.tag && (
                      <span className={`mb-[clamp(6px,1.2svh,10px)] inline-block rounded-full px-2.5 py-[5px] text-[11px] font-bold tracking-[.12em] uppercase ${toneClass[w.tone]}`}>
                        {w.tag}
                      </span>
                    )}
                    <h3 className={`font-bold ${big ? "text-[length:clamp(26px,4.6svh,40px)]" : "text-[length:clamp(18px,3svh,26px)]"}`}>{w.title}</h3>
                    <div className="text-[length:clamp(12px,1.8svh,14px)] text-dim">{w.meta}</div>
                  </div>
                  {w.trailer && trailerId && (
                    <button
                      type="button"
                      aria-label={`Play the ${w.title} trailer`}
                      onClick={() => setPlaying(w.title)}
                      className="play play-lg shrink-0 cursor-pointer border-0 p-0 scale-[.6] opacity-0 transition-[opacity,scale] duration-300 ease-[ease] group-hover:scale-100 group-hover:opacity-100 focus-visible:scale-100 focus-visible:opacity-100 mob:scale-100 mob:opacity-100"
                    />
                  )}
                </div>
                {playing === w.title && (
                  <div className="absolute inset-0 z-[3] bg-black">
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${trailerId}?autoplay=1&rel=0&playsinline=1`}
                      title={`${w.title} trailer`}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                    <button
                      type="button"
                      onClick={() => setPlaying(null)}
                      aria-label="Close trailer"
                      className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/60 text-xl leading-none text-white hover:bg-black/80"
                    >
                      ×
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
