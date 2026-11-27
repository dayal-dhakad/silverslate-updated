import Image from "next/image";

import hero from "@/assets/img/hero.png";
import { siteConfig } from "@/lib/site";

import { Dots } from "./Eyebrow";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Hero() {
  return (
    <header
      id="top"
      className="relative h-svh max-h-[920px] min-h-[520px] overflow-hidden bg-ink text-white after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(90deg,rgba(11,18,48,.92)_0%,rgba(11,18,48,.55)_42%,rgba(11,18,48,0)_70%),linear-gradient(0deg,rgba(11,18,48,.9)_0%,rgba(11,18,48,0)_40%)]"
    >
      <Image
        src={hero}
        alt="Animated girl painting glowing stars across a night sky from a floating island"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="animate-kenburns object-cover object-[70%_center]"
      />

      <nav aria-label="Primary" className="absolute inset-x-0 top-0 z-10 py-[22px]">
        <div className="wrap flex items-center justify-between gap-6">
          <Logo />
          <ul className="hidden gap-1.5 rounded-full border border-white/15 bg-white/10 p-1.5 backdrop-blur-[10px] lg:flex">
            {siteConfig.nav.map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={i === 0 ? "page" : undefined}
                  className="block rounded-full px-4 py-2 text-sm font-medium text-white hover:bg-white/15 aria-[current=page]:bg-white/15"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <a href="#contact" className="btn btn-amber hidden px-5 py-[11px] sm:inline-flex">
              Start a project
            </a>
            <MobileMenu />
          </div>
        </div>
      </nav>

      <div className="wrap relative z-[2] flex h-full flex-col justify-end pt-24 pb-[clamp(40px,10svh,96px)]">
        <p className="eyebrow">
          <Dots /> Little spark. Big creation.
        </p>
        <h1 className="mt-[clamp(10px,2svh,18px)] mb-[clamp(12px,2.4svh,22px)] max-w-[820px] text-[clamp(40px,min(8.4vw,12svh),120px)] [&>span]:inline-block">
          <span>You</span> <span className="text-amber">dream</span> <span>it.</span>
          <br />
          <span>We</span> <span className="text-sky">design</span> <span>it.</span>
        </h1>
        <p className="mb-[clamp(20px,3.5svh,32px)] max-w-[500px] text-[clamp(16px,2.2svh,19px)] opacity-85">
          We believe in coming up with original ideas and turning them into measurable digital work — stories that leap
          off the screen.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <a href="#work" className="btn btn-amber">
            <span className="play" aria-hidden="true" /> Watch showreel
          </a>
          <a href="#services" className="btn btn-ghost">
            Explore our craft
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="absolute right-6 bottom-10 z-[2] hidden items-center gap-2.5 text-[13px] opacity-80 sm:flex">
        <span className="scroll-cue" /> Scroll to explore
      </div>
    </header>
  );
}
