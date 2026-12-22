import Image from "next/image";

import { characterUniverse } from "@/lib/content";

export function Characters() {
  return (
    <section
      id="characters"
      aria-labelledby="chars-heading"
      className="overflow-hidden py-0 bg-[linear-gradient(180deg,var(--color-night),#1A0F3D_40%,#2A0F3A_100%)]"
    >
      <div className="char-stage wrap flex h-svh flex-col justify-center tab:h-auto">
        <div className="char-head reveal shrink-0">
          <span className="eyebrow">Character universe</span>
          <h2 id="chars-heading">
            The faces of <span className="grad-text">Silver Slate.</span>
          </h2>
        </div>

        <figure className="char-universe reveal shrink-0">
          <Image
            src={characterUniverse.image}
            alt={characterUniverse.alt}
            sizes="(max-width: 1040px) 111vw, (max-width: 1240px) 88vw, 1080px"
            className="char-img"
          />
        </figure>
      </div>
    </section>
  );
}
