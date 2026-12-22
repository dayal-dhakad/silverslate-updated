import { marqueeItems } from "@/lib/content";

export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="relative z-[5] -mx-5 -mt-[30px] -rotate-[1.5deg] mob:-mt-5 overflow-hidden bg-[linear-gradient(90deg,var(--color-emerald),var(--color-cyan))] text-ink shadow-[0_20px_50px_-20px_rgba(34,227,161,.5)]"
    >
      <div className="flex w-max animate-marquee">
        {[...marqueeItems, ...marqueeItems].map((item, i) => (
          <span key={i} className="marquee-item flex items-center gap-14 px-7 py-4 font-display text-[26px] font-extrabold whitespace-nowrap mob:gap-7 mob:px-3.5 mob:py-2 mob:text-[16px]">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
