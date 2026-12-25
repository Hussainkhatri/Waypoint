import { FRAGMENTS, STUDENT_VOICES } from "../lib/data";
import { cn } from "../utils/cn";
import { CloseIcon, DiamondSolid } from "./icons";
import { CornerTicks, Reveal, SectionHeading } from "./ui";

export default function Problem() {
  return (
    <section id="problem" className="relative bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="WP·01 — The problem"
          title={
            <>
              Ambition isn't the problem.
              <br />
              Knowing what to do next is.
            </>
          }
          lede="Talk to ambitious students and the goals are clear. The path isn't."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* what students say */}
          <div>
            <Reveal>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ink/50">
                What ambitious students say
              </p>
            </Reveal>
            <div className="mt-6 flex flex-col gap-3.5">
              {STUDENT_VOICES.map((voice, i) => (
                <Reveal key={voice} delay={i * 70}>
                  <div
                    className={cn(
                      "group flex items-center gap-4 rounded-lg border border-ink/12 bg-paper px-5 py-4 shadow-[0_10px_26px_-20px_rgba(11,27,35,0.5)] transition-all duration-300 hover:rotate-0 hover:border-ink/30 hover:shadow-[0_16px_34px_-20px_rgba(11,27,35,0.45)]",
                      i % 2 === 0 ? "-rotate-[1deg]" : "rotate-[0.8deg]"
                    )}
                  >
                    <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-blaze">
                      V·{String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="font-display text-[1.02rem] font-semibold tracking-tight text-ink">
                      &ldquo;{voice}&rdquo;
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* what they run into */}
          <div>
            <Reveal>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ink/50">
                What they actually run into
              </p>
            </Reveal>
            <Reveal delay={120}>
              <div className="dark-grid relative mt-6 rounded-xl bg-ink p-5 sm:p-7">
                <CornerTicks tone="dark" />
                <div className="grid gap-3 sm:grid-cols-2">
                  {FRAGMENTS.map((f, i) => (
                    <div
                      key={f.title}
                      className={cn(
                        "group rounded-md border border-paper/12 bg-deep p-4 transition-all duration-300 hover:rotate-0 hover:border-ember/60",
                        i % 2 === 0 ? "rotate-[0.9deg]" : "-rotate-[0.9deg]",
                        i === 4 && "sm:col-span-2"
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-display text-[0.95rem] font-bold text-paper">{f.title}</p>
                        <CloseIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember/80 transition-transform duration-300 group-hover:rotate-90" />
                      </div>
                      <p className="mt-1.5 text-[0.82rem] leading-relaxed text-mist">{f.body}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 border-t border-dashed border-paper/15 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-mist/70">
                  // signal everywhere · map nowhere
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={100}>
          <p className="mt-16 flex items-start gap-4 font-display text-[clamp(1.4rem,3vw,2.2rem)] font-bold leading-snug tracking-tight text-ink lg:mt-20">
            <DiamondSolid className="mt-3 h-4 w-4 shrink-0 text-blaze" />
            <span>
              The opportunities exist. The infrastructure doesn't — and a student's next step
              shouldn't depend on luck, or on who they already know.
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
