"use client";

import Image from "next/image";
import { type ReactNode, useState } from "react";

import { type TagTone, type WorkCategory, type WorkItem, type WorkSize, workFilters, works } from "@/lib/content";

const sizeClass: Record<WorkSize, string> = {
  big: "sm:col-span-2 sm:row-span-2",
  tall: "sm:row-span-2",
  wide: "sm:col-span-2",
  normal: "",
};

const imageSizes: Record<WorkSize, string> = {
  big: "(min-width: 1001px) 600px, 100vw",
  wide: "(min-width: 1001px) 600px, 100vw",
  tall: "(min-width: 1001px) 300px, (min-width: 601px) 50vw, 100vw",
  normal: "(min-width: 1001px) 300px, (min-width: 601px) 50vw, 100vw",
};

const toneClass: Record<TagTone, string> = {
  amber: "bg-amber text-ink",
  red: "bg-red text-white",
  sky: "bg-sky text-ink",
  green: "bg-green text-white",
};

/** Section 4 — Theme 1 bento grid + filters, styled with Theme 2. */
export function WorkGrid({ heading }: { heading: ReactNode }) {
  const [filter, setFilter] = useState<"all" | WorkCategory>("all");

  return (
    <>
      <div className="reveal mb-[clamp(24px,4svh,56px)] flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        {heading}
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {workFilters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className="cursor-pointer rounded-full border-2 border-ink bg-transparent px-[18px] py-[9px] text-sm font-medium text-ink transition-colors hover:bg-ink/5 aria-pressed:bg-ink aria-pressed:text-white"
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid auto-rows-[340px] grid-flow-dense gap-5 sm:auto-rows-[clamp(170px,calc((100svh_-_260px)/2),260px)] sm:grid-cols-2 lg:grid-cols-4">
        {works.map((w) => (
          <WorkCard key={w.title} item={w} hidden={filter !== "all" && !w.categories.includes(filter)} />
        ))}
      </div>
    </>
  );
}

function WorkCard({ item, hidden }: { item: WorkItem; hidden: boolean }) {
  return (
    <article
      hidden={hidden}
      className={`reveal group relative overflow-hidden rounded-[32px] bg-ink after:absolute after:inset-0 after:bg-[linear-gradient(0deg,rgba(11,18,48,.9),transparent_55%)] ${sizeClass[item.size]}`}
    >
      <Image
        src={item.image}
        alt={item.alt}
        fill
        sizes={imageSizes[item.size]}
        placeholder="blur"
        style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
        className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.06]"
      />
      <div className="absolute inset-x-6 bottom-6 z-[2] flex items-end justify-between gap-3 text-white">
        <div>
          <span
            className={`mb-2.5 inline-block rounded-full px-2.5 py-[5px] text-xs font-bold tracking-[.08em] uppercase ${toneClass[item.tone]}`}
          >
            {item.tag}
          </span>
          <h3 className={item.size === "big" ? "text-[28px] lg:text-[40px]" : "text-[28px]"}>{item.title}</h3>
          <p className="text-sm opacity-75">{item.meta}</p>
        </div>
        <span className="play play-lg transition-transform duration-300 group-hover:scale-[1.12]" aria-hidden="true" />
      </div>
    </article>
  );
}
