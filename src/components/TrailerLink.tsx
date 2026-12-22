"use client";

import { type ReactNode, useRef, useState } from "react";

import { siteConfig } from "@/lib/site";

/**
 * A link that plays the Wild Sparkles trailer in an on-page YouTube player
 * instead of leaving the site. Without JavaScript it falls back to YouTube.
 */
export function TrailerLink({ className, label, children }: { className?: string; label?: string; children?: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const id = siteConfig.trailerId;
  const href = siteConfig.trailerUrl || "#contact";

  const show = (e: React.MouseEvent) => {
    if (!id) return;
    e.preventDefault();
    e.stopPropagation();
    setOpen(true);
    dialog.current?.showModal();
  };

  const close = () => dialog.current?.close();

  return (
    <>
      <a href={href} aria-label={label} className={className} onClick={show}>
        {children}
      </a>
      {id && (
        <dialog
          ref={dialog}
          aria-label="Wild Sparkles trailer"
          onClose={() => setOpen(false)}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          className="m-auto w-[min(1100px,92vw,calc((100dvh_-_96px)*16/9))] max-w-none bg-transparent p-0 text-white backdrop:bg-black/85 backdrop:backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close trailer"
            className="mb-3 ml-auto flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-white/10 text-2xl leading-none text-white hover:bg-white/20"
          >
            ×
          </button>
          <div className="aspect-video w-full overflow-hidden rounded-[18px] bg-black shadow-2xl">
            {open && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                title="Wild Sparkles — The Lost Legacy trailer"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            )}
          </div>
        </dialog>
      )}
    </>
  );
}
