import { useEffect, useMemo, useState } from "react";
import { PIPELINE, STARTUP_FLOW, STUDENT_FLOW } from "../lib/data";
import { cn } from "../utils/cn";
import { DiamondSolid } from "./icons";
import { Reveal, SectionHeading } from "./ui";

export default function RealWorld() {
  const [active, setActive] = useState(0);
  const reduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  useEffect(() => {
    if (reduced) {
      setActive(3);
      return;
    }
    const id = window.setInterval(() => setActive((a) => (a + 1) % PIPELINE.length), 2300);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <section id="experience" className="dark-grid relative overflow-hidden bg-pine py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          tone="dark"
          kicker="WP·05 — Real-world experience"
          title={
            <>
              Don't wait until you have experience
              <br />
              to get <span className="text-ember">experience</span>.
            </>
          }
          lede="The hardest step is the first real one. We're designing a way for small startups to hand students real problems — scoped, supervised, fair — so experience is earned the honest way: by doing work that matters."
        />

        {/* pipeline */}
        <div className="relative mt-20">
          <div className="absolute inset-x-[8%] top-[7px] hidden border-t border-dashed border-paper/25 md:block" aria-hidden />
          <div className="hidden grid-cols-6 md:grid">
            {PIPELINE.map((_, i) => (
              <div key={i} className="flex justify-center">
                <span
                  className={cn(
                    "relative z-10 h-3.5 w-3.5 rotate-45 border-[1.5px] transition-all duration-500",
                    i === active ? "scale-125 border-ember bg-ember shadow-[0_0_18px_rgba(255,122,60,0.6)]" : "border-paper/40 bg-pine"
                  )}
                />
              </div>
            ))}
          </div>

          <div className="mt-0 grid gap-3 md:mt-7 md:grid-cols-6">
            {PIPELINE.map((step, i) => (
              <Reveal key={step} delay={i * 70}>
                <div
                  className={cn(
                    "h-full rounded-md border p-4 transition-all duration-500 md:min-h-[118px]",
                    i === active ? "-translate-y-1 border-ember/80 bg-ember/10" : "border-paper/15 bg-deep/50"
                  )}
                >
                  <p className={cn("font-mono text-[9.5px] uppercase tracking-[0.18em]", i === active ? "text-ember" : "text-mist/60")}>
                    S·{i + 1}
                  </p>
                  <p className={cn("mt-2 font-display text-[0.92rem] font-bold leading-snug", i === active ? "text-paper" : "text-paper/70")}>
                    {step}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* two sides */}
        <div className="mt-16 grid gap-10 md:grid-cols-2 lg:mt-20">
          <Reveal>
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ember">From the startup side</p>
              <ul className="mt-5 space-y-3.5">
                {STARTUP_FLOW.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-paper/85">
                    <DiamondSolid className="mt-[7px] h-2 w-2 shrink-0 text-ember" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ember">From the student side</p>
              <ul className="mt-5 space-y-3.5">
                {STUDENT_FLOW.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-paper/85">
                    <DiamondSolid className="mt-[7px] h-2 w-2 shrink-0 text-ember" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* honesty strip */}
        <div className="mt-14 grid gap-3.5 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-lg border border-paper/15 bg-deep/60 p-6">
              <p className="font-display text-[1.05rem] font-bold text-paper">Reviewed, not automated</p>
              <p className="mt-2 text-[0.87rem] leading-relaxed text-mist">
                Startup opportunities will be reviewed as the system develops. Legitimacy, scope and terms come
                before volume — always.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="h-full rounded-lg border border-paper/15 bg-deep/60 p-6">
              <p className="font-display text-[1.05rem] font-bold text-paper">No promises — just proof</p>
              <p className="mt-2 text-[0.87rem] leading-relaxed text-mist">
                No guaranteed placements. No promises of employment. Real problems, real work, and evidence you can
                point to.
              </p>
            </div>
          </Reveal>
        </div>

        {/* labelled placeholder */}
        <Reveal delay={140}>
          <div className="mt-3.5 rounded-lg border border-dashed border-paper/30 p-6 lg:flex lg:items-center lg:justify-between lg:gap-8">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ember">[Future student story]</p>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-mist lg:mt-0 lg:text-right">
              The first real example will live here. It hasn't happened yet — we won't pretend otherwise.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
