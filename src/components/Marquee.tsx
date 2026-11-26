import { marqueeItems } from "@/lib/content";

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    // The strip overhangs the viewport by 10px each side (as in Theme 2); the wrapper clips it horizontally only.
    <div aria-hidden="true" className="relative z-[3] -mt-[22px] overflow-x-clip">
      <div className="-mx-2.5 -rotate-[1.2deg] overflow-hidden border-y-[3px] border-ink bg-amber text-ink">
        <div className="flex w-max animate-marquee gap-10 py-4">
          {items.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-display text-[28px] font-bold whitespace-nowrap after:text-[22px] after:content-['✦']"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
