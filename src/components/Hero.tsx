import Image from "next/image";

import { images } from "@/lib/content";

import { Sparkles } from "./Sparkles";

export function Hero() {
  return (
    <header id="top" className="hero-shade relative isolate h-svh overflow-hidden">
      <div data-parallax="0.25" className="absolute -inset-x-[2%] -inset-y-[6%] z-[-3]">
        <Image
          src={images.hero}
          alt="Animated girl painting glowing stars across a night sky from a floating island"
          priority
          fetchPriority="high"
          sizes="104vw"
          className="h-full w-full animate-kenburns object-cover object-[70%_center] mob:object-[78%_center]"
        />
      </div>
      <Sparkles density={7000} />

      <div className="wrap flex h-full flex-col justify-center pt-20 mob:pt-0">
        <span className="eyebrow">Original IP Animation Studio&nbsp;·&nbsp;India</span>
        <h1 className="mt-[clamp(12px,2.2svh,22px)] mb-[clamp(14px,2.6svh,26px)] max-w-[900px] text-[length:clamp(34px,min(8.6vw,10.5svh),128px)]">
          <span className="line"><span>Original worlds.</span></span>
          <span className="line"><span className="grad-text">Unforgettable</span></span>
          <span className="line"><span>characters.</span></span>
        </h1>
        <p className="fade-in mb-[clamp(18px,3.6svh,36px)] max-w-[520px] text-[length:clamp(16px,2.2svh,19px)] text-dim [animation-delay:.6s]">
          Silver Slate creates and owns its stories — from first sketch to final frame. Little spark, big creation.
        </p>
        <div className="fade-in flex flex-wrap gap-[14px] [animation-delay:.8s]">
          <a href="#characters" className="btn btn-glass magnetic">
            Meet our characters
          </a>
        </div>
      </div>
    </header>
  );
}
