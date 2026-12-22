"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

import { navLinks } from "@/lib/content";
import { siteConfig } from "@/lib/site";

import { Logo } from "./Logo";

const noop = () => () => {};
const useMounted = () => useSyncExternalStore(noop, () => true, () => false);

/** Hamburger + full-screen menu for ≤1040px, where the desktop links are hidden. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const mounted = useMounted();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    // focus once the panel has painted (visibility flips instantly on open, see className)
    const raf = requestAnimationFrame(() => closeRef.current?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      // keep Tab focus inside the open menu
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>("a, button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    // close if the viewport grows back to desktop
    const mq = matchMedia("(min-width: 1041px)");
    const onMq = () => mq.matches && setOpen(false);

    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      toggle?.focus({ preventScroll: true });
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="btn-glass hidden h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full transition-[background] duration-300 tab:grid"
      >
        <span aria-hidden="true" className="grid gap-[5px]">
          <i className="block h-0.5 w-[18px] rounded-full bg-white" />
          <i className="block h-0.5 w-[18px] rounded-full bg-white" />
          <i className="ml-auto block h-0.5 w-3 rounded-full bg-gold" />
        </span>
      </button>

      {mounted &&
        createPortal(
          <div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            inert={!open}
            data-open={open}
            className="group/menu fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-night bg-[radial-gradient(70%_50%_at_90%_0%,rgba(108,75,255,.35),transparent_70%),radial-gradient(60%_40%_at_0%_100%,rgba(34,227,161,.16),transparent_70%)] invisible opacity-0 [transition:opacity_.4s_var(--ease-out-soft),visibility_0s_.4s] data-[open=true]:visible data-[open=true]:opacity-100 data-[open=true]:[transition:opacity_.4s_var(--ease-out-soft),visibility_0s]"
          >
            <div className="wrap flex w-full shrink-0 items-center justify-between gap-6 py-[18px]">
              <Logo label="Silver Slate Animation home" onClick={close} />
              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                onClick={close}
                className="btn-glass grid h-11 w-11 cursor-pointer place-items-center rounded-full transition-[background] duration-300"
              >
                <span aria-hidden="true" className="relative block h-[18px] w-[18px]">
                  <i className="absolute top-1/2 left-0 block h-0.5 w-full -translate-y-1/2 rotate-45 rounded-full bg-white" />
                  <i className="absolute top-1/2 left-0 block h-0.5 w-full -translate-y-1/2 -rotate-45 rounded-full bg-white" />
                </span>
              </button>
            </div>

            <nav aria-label="Mobile" className="wrap flex w-full flex-1 flex-col justify-center py-[clamp(8px,3svh,40px)]">
              <span className="eyebrow mb-[clamp(8px,2.4svh,24px)]">Menu</span>
              <ul>
                {navLinks.map((l, i) => (
                  <li
                    key={l.href}
                    style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                    className="translate-y-6 border-b border-line opacity-0 transition-[opacity,translate] duration-700 ease-out-soft group-data-[open=true]/menu:translate-y-0 group-data-[open=true]/menu:opacity-100"
                  >
                    <a
                      href={l.href}
                      onClick={close}
                      className="group/link flex items-center justify-between py-[clamp(7px,1.7svh,16px)] font-display text-[length:clamp(20px,min(6.4vw,4.4svh),44px)] leading-none font-extrabold tracking-[-.025em] transition-colors duration-200 hover:text-emerald"
                    >
                      {l.label}
                      <span
                        aria-hidden="true"
                        className="text-[18px] text-dim transition-[translate,color] duration-300 group-hover/link:translate-x-1 group-hover/link:text-emerald"
                      >
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div
              style={{ transitionDelay: open ? `${120 + navLinks.length * 60}ms` : "0ms" }}
              className="wrap flex w-full translate-y-6 flex-wrap items-center justify-between gap-5 shrink-0 pb-[clamp(16px,4svh,40px)] opacity-0 transition-[opacity,translate] duration-700 ease-out-soft group-data-[open=true]/menu:translate-y-0 group-data-[open=true]/menu:opacity-100"
            >
              <a href="#contact" onClick={close} className="btn btn-primary">
                Start a project
              </a>
              <a href={`mailto:${siteConfig.email}`} className="text-[15px] text-dim transition-colors hover:text-white">
                {siteConfig.email}
              </a>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
