import Image from "next/image";
import type { CSSProperties } from "react";

import { products } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

export function BusinessVerticals() {
  return (
    <section
      id="business-verticals"
      aria-labelledby="verticals-heading"
      className="scroll-mt-12 overflow-hidden bg-night py-0"
    >
      <div className="wrap screen h-auto! max-h-[calc(100svh-48px)] pt-[clamp(52px,7svh,68px)]! tab:pt-12!">
        <div className="reveal mb-[clamp(16px,4svh,48px)] shrink-0 text-center">
          <h2
            id="verticals-heading"
            className="text-[length:clamp(32px,min(6vw,8.5svh),84px)] text-gold"
          >
            Our Merchandise
          </h2>
        </div>
        <div className="rail reveal flex h-[600px] min-h-0 gap-6">
          {products.map((p) => (
            <a
              key={p.name}
              href={whatsappLink(
                `Hi, I am interested in this product: ${p.name}`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${p.name}: enquire on WhatsApp`}
              className="vcard"
              style={{ "--vc": p.color, "--vo": p.outline } as CSSProperties}
            >
              <span className="vcard-title" aria-hidden="true">
                {p.label}
              </span>
              <Image
                src={p.image}
                alt={p.alt}
                sizes="440px"
                className="vcard-img"
              />
              <div className="vcard-body">
                <h3 className="mb-2 text-[26px] font-bold mob:text-[22px]">
                  {p.name}
                </h3>
                <p className="mb-3 text-[15px] leading-[1.5]">{p.text}</p>
                <span className="text-[14px] font-bold text-emerald">
                  Enquire on WhatsApp →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
