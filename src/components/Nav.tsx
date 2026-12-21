import { navLinks } from "@/lib/content";

import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Nav() {
  return (
    <nav
      aria-label="Primary"
      className="nav fixed inset-x-0 top-0 z-50 py-3.5 before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:border-b before:border-line before:bg-[rgba(11,10,34,.72)] before:opacity-0 before:backdrop-blur-[16px] before:transition-opacity before:duration-500 before:ease-[ease] before:content-[''] [&.scrolled]:before:opacity-100"
    >
      <div className="wrap flex items-center justify-between gap-6">
        <Logo label="Silver Slate Animation home" />
        <div className="flex gap-1 tab:hidden">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-[clamp(8px,1.1vw,16px)] py-[9px] whitespace-nowrap text-[14px] font-medium text-dim transition-[color,background] duration-200 ease-[ease] hover:bg-white/8 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a href="#contact" className="btn btn-primary magnetic whitespace-nowrap px-5 py-[11px] text-[14px] mob:hidden">
            Start a project
          </a>
          <MobileMenu />
        </div>
      </div>
    </nav>
  );
}
