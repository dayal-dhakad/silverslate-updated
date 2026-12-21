"use client";

import { useEffect } from "react";

/**
 * Page-wide behaviour ported from Theme1's script: scroll reveal, nav state,
 * parallax, 3D tilt, magnetic buttons and count-up stats.
 */
export function SiteEffects() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, type: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    /* Scroll reveal */
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    document.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
      el.style.setProperty("--d", `${(i % 3) * 90}ms`);
      io.observe(el);
    });
    cleanups.push(() => io.disconnect());

    /* Nav background + parallax */
    const nav = document.querySelector<HTMLElement>(".nav");
    const parallax = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
    const onScroll = () => {
      const y = window.scrollY;
      nav?.classList.toggle("scrolled", y > 40);
      parallax.forEach((el) => (el.style.transform = `translateY(${y * Number(el.dataset.parallax)}px)`));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));
    onScroll();

    if (!reduce) {
      /* 3D tilt */
      document.querySelectorAll<HTMLElement>(".tilt").forEach((el) => {
        on(el, "pointermove", (e) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
        });
        on(el, "pointerleave", () => (el.style.transform = ""));
      });

      /* Magnetic buttons */
      document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
        on(el, "pointermove", (e) => {
          const r = el.getBoundingClientRect();
          el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
        });
        on(el, "pointerleave", () => (el.style.transform = ""));
      });

      /* Count-up stats (the real number is in the HTML for crawlers) */
      const cio = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            const el = e.target as HTMLElement;
            const end = Number(el.dataset.count);
            const t0 = performance.now();
            const step = (t: number) => {
              const k = Math.min((t - t0) / 1400, 1);
              el.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3))));
              if (k < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
            cio.unobserve(el);
          }),
        { threshold: 0.6 },
      );
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        el.textContent = "0";
        cio.observe(el);
      });
      cleanups.push(() => cio.disconnect());
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
