import Image from "next/image";

import { images, steps, values } from "@/lib/content";

export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-heading" className="rounded-t-[48px] bg-ivory py-0 text-ink">
      <div className="wrap">
        <div className="screen grid! grid-cols-[1.05fr_.95fr] content-center items-center gap-[clamp(28px,5vw,72px)] tab:h-auto! tab:pt-[96px]! tab:grid-cols-[1fr] tab:gap-[clamp(16px,3svh,32px)]">
          <div className="reveal">
            <span className="eyebrow text-orange">We are Silver Slate</span>
            <h2 id="studio-heading" className="mt-[clamp(10px,2svh,18px)] mb-[clamp(12px,3svh,26px)] text-[length:clamp(30px,min(5.8vw,8svh),80px)]">
              Where imagination meets <em className="em-grad">the screen.</em>
            </h2>
            <p className="mb-[clamp(10px,2svh,16px)] max-w-[560px] text-[length:clamp(14px,2svh,17px)] text-muted mob:line-clamp-3">
              Animation is a mixture of creative art and powerful technology — it turns imaginary visualisation into reality on screen, and it
              is the most direct way to connect with an audience.
            </p>
            <p className="mb-[clamp(10px,2svh,16px)] max-w-[560px] text-[length:clamp(14px,2svh,17px)] text-muted mob:hidden">
              We build our own worlds and characters, and partner with brands and broadcasters to create stories and experiences that last —
              across 2D/3D, AR and VR.
            </p>
          </div>
          <div className="reveal relative justify-self-center tab:w-full tab:max-w-[640px]">
            <Image
              src={images.studio}
              alt="A pencil-sketched jungle turns to full colour on a tablet screen as a boy with a glowing wand and a baby elephant step out of it"
              sizes="(max-width: 1040px) 100vw, 580px"
              className="aspect-[4/5] h-[min(72svh,640px)] w-auto max-w-full rounded-[32px] object-cover object-[50%_74%] tab:aspect-auto tab:h-[28svh] tab:w-full mob:h-[22svh] mob:rounded-[24px]"
            />
            <span className="absolute top-7 -left-[30px] rotate-[-6deg] animate-bob rounded-full bg-ink px-5 py-3 font-display text-[15px] font-extrabold text-white shadow-[0_14px_30px_-10px_rgba(20,16,46,.4)] tab:left-3 mob:top-2.5 mob:left-2.5 mob:px-3 mob:py-1.5 mob:text-[11px]">
              Made in India
            </span>
            <span className="absolute -right-6 bottom-14 rotate-[5deg] animate-bob rounded-full bg-emerald px-5 py-3 font-display text-[15px] font-extrabold text-ink shadow-[0_14px_30px_-10px_rgba(20,16,46,.4)] [animation-delay:-2.5s] tab:right-3 mob:right-2.5 mob:bottom-2.5 mob:px-3 mob:py-1.5 mob:text-[11px]">
              2D/3D · AR/VR
            </span>
          </div>
        </div>

        <div className="screen h-auto! pt-[clamp(16px,3svh,32px)]!">
        <div className="reveal mb-[clamp(16px,4svh,40px)] shrink-0">
          <span className="eyebrow text-orange">What drives us</span>
          <h3 className="mt-[clamp(10px,2svh,16px)] text-[length:clamp(28px,min(4vw,6.5svh),54px)]">Our values.</h3>
        </div>
        <div className="grid grid-cols-[repeat(4,1fr)] gap-4 tab:grid-cols-[repeat(2,1fr)] mob:gap-2.5">
          {values.map((v) => (
            <article
              key={v.title}
              className="reveal rounded-3xl border border-[rgba(20,16,46,.08)] bg-white p-[clamp(16px,3.4svh,28px)] mob:rounded-[18px] mob:p-4 hover:-translate-y-1.5 hover:shadow-[0_24px_40px_-20px_rgba(20,16,46,.25)]"
            >
              <i className={`mb-[clamp(14px,4svh,40px)] block h-1.5 w-11 rounded-[6px] ${v.color}`} />
              <h3 className="mb-2 text-[length:clamp(19px,3.4svh,28px)] font-bold mob:text-[18px]">{v.title}</h3>
              <p className="max-w-[560px] text-[length:clamp(13px,2svh,15px)] text-muted">{v.text}</p>
            </article>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}

export function Pipeline() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-ivory py-0 text-ink">
      <div className="wrap screen h-auto! pt-[clamp(112px,14svh,132px)]! tab:pt-[96px]!">
        <div className="pipeline-box relative shrink-0 overflow-hidden rounded-[40px] bg-ink px-14 py-[clamp(28px,6svh,72px)] text-white tab:px-8 mob:rounded-[28px] mob:px-5 mob:py-6">
          <div className="reveal relative mb-[clamp(16px,4svh,64px)] flex flex-wrap items-end justify-between gap-[clamp(10px,3svh,32px)]">
            <div>
              <span className="eyebrow text-emerald">What we offer</span>
              <h2 id="services-heading" className="mt-[clamp(10px,2svh,18px)] text-[length:clamp(28px,min(6vw,7.5svh),84px)]">
                From first sketch to final frame.
                <br />
                From script to screen.
              </h2>
            </div>
            <p className="max-w-[420px] text-[length:clamp(14px,2svh,17px)] text-dim mob:hidden">
              A dedicated team and proper management for every film, series or brand video — and above all, peace of mind.
            </p>
          </div>
          <div className="rail relative grid grid-cols-[repeat(3,1fr)] gap-5 tab:mx-[-32px]! tab:px-8! mob:mx-[-20px]! mob:px-5!">
            {steps.map((s, i) => (
              <article
                key={s.title}
                className="reveal rounded-[28px] border border-line bg-white/4 p-[clamp(18px,3.6svh,34px)] mob:rounded-[22px] hover:-translate-y-1.5 hover:border-emerald hover:bg-emerald/5"
              >
                <div className="outline-num mb-[clamp(10px,2.6svh,24px)] font-display text-[length:clamp(34px,6svh,56px)] leading-none font-extrabold" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mb-[clamp(6px,1.4svh,12px)] text-[length:clamp(21px,3.6svh,30px)] font-bold">{s.title}</h3>
                <p className="mb-[clamp(12px,2.4svh,22px)] text-[length:clamp(13.5px,2svh,15.5px)] text-dim">{s.text}</p>
                <ul className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <li key={t} className="rounded-full bg-white/8 px-3 py-1.5 text-[13px] font-medium mob:px-2.5 mob:py-1 mob:text-[12px]">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
