import { STEPS } from "../lib/data";
import { Reveal, SectionHeading } from "./ui";

export default function HowItWorks() {
  return (
    <section id="how" className="dark-grid relative overflow-hidden bg-ink py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          tone="dark"
          kicker="WP·03 — How it will work"
          title={
            <>
              From &ldquo;I should do something&rdquo;
              <br />
              to momentum.
            </>
          }
          lede="Five steps, one direction. Each step makes the next one easier."
        />

        <div className="relative mt-20">
          {/* dashed connector (desktop) */}
          <div className="absolute left-[10%] right-[10%] top-[22px] hidden border-t border-dashed border-paper/20 lg:block" aria-hidden />

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.num} delay={i * 110}>
                <div className="group flex gap-5 lg:block">
                  <div className="relative z-10 flex h-11 w-11 shrink-0 rotate-45 items-center justify-center border-[1.5px] border-paper/30 bg-deep transition-all duration-300 group-hover:-translate-y-1 group-hover:border-ember group-hover:bg-ember/10">
                    <span className="-rotate-45 font-mono text-[11px] font-medium text-ember">{s.num}</span>
                  </div>
                  <div className="lg:mt-7">
                    <h3 className="font-display text-[1.12rem] font-bold leading-tight tracking-tight text-paper">
                      {s.title}
                    </h3>
                    <p className="mt-2.5 text-[0.87rem] leading-relaxed text-mist">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={200}>
          <p className="mt-20 border-t border-dashed border-paper/15 pt-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-mist/70">
            The loop is the product — discovery without action is just browsing.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
