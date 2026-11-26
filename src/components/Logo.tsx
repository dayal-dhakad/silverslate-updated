import { siteConfig } from "@/lib/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`flex items-center gap-3 text-white ${className}`} aria-label={`${siteConfig.name} — back to top`}>
      <span
        aria-hidden="true"
        className="grid size-11 -rotate-6 grid-cols-2 gap-[3px] rounded-xl bg-white p-1.5 [&>span]:rounded-[4px]"
      >
        <span className="bg-blue" />
        <span className="bg-red" />
        <span className="bg-amber" />
        <span className="bg-green" />
      </span>
      <span>
        <span className="block font-display text-[22px] leading-none font-bold">Silver Slate</span>
        <span className="text-[10px] tracking-[.3em] opacity-70">ANIMATION</span>
      </span>
    </a>
  );
}
