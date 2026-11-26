import { siteConfig } from "@/lib/site";

/** Section 6 — Theme 2 "Got a story to tell?" call to action. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-4 pb-4">
      <div className="reveal relative overflow-hidden rounded-[32px] bg-red px-6 py-24 text-center text-white sm:rounded-[48px]">
        <span aria-hidden="true" className="absolute -top-10 left-[8%] size-[140px] animate-bob-slow rounded-full bg-amber opacity-90" />
        <span aria-hidden="true" className="absolute right-[10%] bottom-10 size-[90px] animate-bob-slow rounded-full bg-blue opacity-90 [animation-delay:-3s]" />
        <span aria-hidden="true" className="absolute top-[30%] right-[22%] size-14 animate-bob-slow rounded-full bg-green opacity-90 [animation-delay:-1.5s]" />
        <p className="eyebrow relative">Got a story to tell?</p>
        <h2 id="contact-title" className="relative mx-auto mt-4 mb-8 max-w-[980px] text-[clamp(44px,7vw,104px)]">
          Let&rsquo;s make something beautiful together.
        </h2>
        <p className="relative mx-auto mb-9 max-w-[520px] text-lg opacity-90">
          Tell us your idea — our team will turn your little spark into a big creation, on time.
        </p>
        <a href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("New project enquiry")}`} className="btn btn-ink relative">
          Start a project →
        </a>
      </div>
    </section>
  );
}
