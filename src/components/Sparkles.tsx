"use client";

import { useEffect, useRef } from "react";

const PALETTE = ["rgba(34,227,161,A)", "rgba(255,201,77,A)", "rgba(140,255,220,A)"];

interface Particle {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  c: string;
  t: number;
  s: number;
}

/** Floating sparkle-dust canvas. Pauses when off-screen; disabled for reduced motion. */
export function Sparkles({ density, colors = PALETTE }: { density: number; colors?: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let parts: Particle[] = [];
    let running = false;
    let raf = 0;

    const spawn = (anywhere: boolean): Particle => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: Math.random() * 2.2 + 0.4,
      vy: -(Math.random() * 0.5 + 0.15),
      vx: (Math.random() - 0.5) * 0.3,
      c: colors[(Math.random() * colors.length) | 0],
      t: Math.random() * Math.PI * 2,
      s: Math.random() * 0.04 + 0.01,
    });

    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: Math.round((w * h) / density) }, () => spawn(true));
    };

    const tick = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const p of parts) {
        p.x += p.vx + Math.sin(p.t) * 0.2;
        p.y += p.vy;
        p.t += p.s;
        if (p.y < -10) Object.assign(p, spawn(false));
        const a = 0.35 + Math.sin(p.t * 3) * 0.35;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, p.c.replace("A", String(a)));
        g.addColorStop(1, p.c.replace("A", "0"));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      const was = running;
      running = e.isIntersecting;
      if (running && !was) tick();
    });
    io.observe(canvas);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [density, colors]);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[-1] h-full w-full" />;
}
