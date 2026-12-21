import Image from "next/image";

import logoWhite from "../../public/logo-white.svg";

export function Logo({ label, onClick }: { label?: string; onClick?: () => void }) {
  return (
    <a href="#top" className="flex items-center" aria-label={label} onClick={onClick}>
      <Image
        src={logoWhite}
        alt={label ? "" : "Silver Slate Animation Pvt. Ltd. — Imagine create entertain"}
        priority
        unoptimized
        className="h-[68px] w-auto mob:h-[52px]"
      />
    </a>
  );
}
