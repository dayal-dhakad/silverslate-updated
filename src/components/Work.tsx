import { Eyebrow } from "./Eyebrow";
import { WorkGrid } from "./WorkGrid";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="py-20 sm:py-[120px]">
      <div className="wrap">
        <WorkGrid
          heading={
            <div>
              <Eyebrow>Originals &amp; work</Eyebrow>
              <h2 id="work-title" className="mt-3.5 max-w-[720px] text-[clamp(40px,5.6vw,72px)]">
                Stories we own. Worlds we build.
              </h2>
            </div>
          }
        />
      </div>
    </section>
  );
}
