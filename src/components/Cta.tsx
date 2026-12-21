export function Cta() {
  return (
    <div className="bg-night px-4 mob:pt-4">
      <div className="cta-box reveal relative isolate flex flex-col items-center justify-center overflow-hidden rounded-[48px] bg-[linear-gradient(120deg,#FF6A2B,#FF3D7F_50%,#6C4BFF)] px-6 py-[clamp(40px,7svh,64px)] text-center mob:rounded-[32px] mob:px-5">
        <span className="eyebrow text-white">Got a story to tell?</span>
        <h2 className="mx-auto mt-[clamp(10px,2svh,18px)] mb-[clamp(14px,3svh,28px)] max-w-[1000px] text-[length:clamp(34px,min(6vw,8.5svh),84px)]">Let’s build the next great character.</h2>
        <p className="mx-auto mb-[clamp(20px,4.6svh,40px)] max-w-[540px] text-[length:clamp(15px,2.3svh,18px)] opacity-90">
          Co-productions, licensing or a brand film — our team will turn your little spark into a big creation.
        </p>
        <a href="#contact" className="btn btn-dark magnetic">
          Start a project →
        </a>
      </div>
    </div>
  );
}
