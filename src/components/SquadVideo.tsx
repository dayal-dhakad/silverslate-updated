"use client";

import { useEffect, useRef, useState } from "react";

import poster from "@/assets/img/ws-squad-poster.webp";

const SRC = "/videos/sparkle-squad.mp4";

/**
 * Muted looping clip of the Sparkle Squad. Loads and plays only while on screen,
 * stays on the poster for reduced-motion users, and has a sound toggle.
 */
export function SquadVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (v.paused) v.play().catch(() => {});
  };

  return (
    <>
      <video
        ref={ref}
        src={SRC}
        poster={poster.src}
        muted
        loop
        playsInline
        preload="none"
        aria-label="Wild Sparkles: the five heroes stand on a cliff edge as golden and blue sparkle trails swirl around them, ending on the line “Sahas humara, saath humara!”"
        className="h-full w-full object-cover transition-[scale] duration-[1.2s] ease-out-soft group-hover:scale-105"
      />
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={!muted}
        aria-label={muted ? "Turn sound on" : "Turn sound off"}
        className="btn-glass absolute right-5 bottom-4 z-[3] grid h-11 w-11 cursor-pointer place-items-center rounded-full transition-[background] duration-300"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
          <path d="M11 5 6 9H2v6h4l5 4V5Z" />
          {muted ? (
            <>
              <path d="m22 9-6 6" />
              <path d="m16 9 6 6" />
            </>
          ) : (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M19 5a10 10 0 0 1 0 14" />
            </>
          )}
        </svg>
      </button>
    </>
  );
}
