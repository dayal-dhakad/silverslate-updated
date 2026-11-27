import Image from "next/image";

import studio from "@/assets/img/studio.png";
import { type Accent, values } from "@/lib/content";

import { Eyebrow } from "./Eyebrow";

const barColor: Record<Accent, string> = {
  blue: "bg-blue",
  red: "bg-red",
  amber: "bg-amber",
  green: "bg-green",
};

/** Section 2 — structure from Theme 1 ("We are Silver Slate"), styled with Theme 2. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 sm:py-[clamp(56px,9svh,120px)]">
      <div className="wrap">
        <div className="grid items-center gap-[72px] lg:grid-cols-[1.05fr_.95fr]">
          <div className="reveal">
            <Eyebrow>We are Silver Slate</Eyebrow>
            <h2 id="about-title" className="isolate mt-3.5 mb-6 text-[clamp(40px,min(5.6vw,8.5svh),72px)]">
              Where imagination meets{" "}
              <em className="relative text-blue not-italic after:absolute after:inset-x-0 after:bottom-0.5 after:-z-10 after:h-3 after:rounded-md after:bg-amber/50">
                the screen.
              </em>
            </h2>
            <div className="max-w-[560px] space-y-4 text-[17px] text-muted">
              <p>
                Animation is a mixture of creative art and powerful technology — it turns imaginary visualisation into
                reality on screen, and it is the most direct way to connect with an audience.
              </p>
              <p>
                We build our own worlds and characters, and partner with brands and broadcasters to create stories and
                experiences that last — across 2D, 3D, AR and VR.
              </p>
            </div>
          </div>

          <div className="reveal relative">
            <Image
              src={studio}
              alt="Animator's desk with storyboard sketches, clay character models and a drawing tablet"
              sizes="(min-width: 1001px) 560px, (min-width: 601px) 90vw, 100vw"
              placeholder="blur"
              className="aspect-[4/5] w-full rounded-[32px] lg:aspect-auto lg:h-[clamp(380px,calc(100svh_-_2*clamp(56px,9svh,120px)_-_14px),700px)] border-4 border-ink object-cover shadow-[14px_14px_0_var(--color-ink)]"
            />
            <span className="sticker top-6 left-3 -rotate-[8deg] bg-green text-white lg:-left-9">Made in India</span>
            <span className="sticker right-3 bottom-12 rotate-6 bg-red text-white [animation-delay:-2s] lg:-right-7">
              2D · 3D · AR/VR
            </span>
          </div>
        </div>

        <div className="mt-20 grid gap-4 sm:mt-24 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <article
              key={v.title}
              className="reveal rounded-[28px] border-[3px] border-ink bg-paper p-7 shadow-[6px_6px_0_var(--color-ink)] hover:-translate-y-1.5 hover:-rotate-1"
            >
              <span aria-hidden="true" className={`mb-10 block h-1.5 w-11 rounded-md ${barColor[v.accent]}`} />
              <h3 className="mb-2 text-[28px]">{v.title}</h3>
              <p className="text-[15px] text-muted">{v.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
