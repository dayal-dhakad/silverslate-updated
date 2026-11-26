"use client";

import { useEffect } from "react";

const STAGGER_MS = 70;
const MAX_STAGGER_STEPS = 3;

/**
 * Fades `.reveal` elements in as they enter the viewport.
 * - Triggers as soon as any part of an element is on screen (no waiting for 15% visibility).
 * - Staggers only siblings within the same row/group, so cards cascade but
 *   unrelated blocks never wait on each other.
 */
export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }

    els.forEach((el) => {
      const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => c.classList.contains("reveal")) : [];
      const index = Math.min(siblings.indexOf(el), MAX_STAGGER_STEPS);
      if (index > 0) el.style.setProperty("--reveal-delay", `${index * STAGGER_MS}ms`);
    });

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
