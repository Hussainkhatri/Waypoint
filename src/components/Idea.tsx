import { PILLARS } from "../lib/data";
import { cn } from "../utils/cn";
import { DiamondSolid } from "./icons";
import { Reveal, SectionHeading } from "./ui";

const STATUS_STYLES: Record<string, string> = {
  "In research": "border-moss/40 bg-sage/60 text-moss",
  "In design": "border-blaze/45 bg-blaze/8 text-blaze",
  "Coming later": "border-ink/25 bg-transparent text-ink/55",
};

export default function Idea() {
  return (
    <section id="idea" className="relative bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <SectionHeading
              kicker="WP·02 — The idea"
              title="One place to discover what comes next."
              lede={
                <>
                  We're building an ecosystem where ambitious students can find opportunities that actually fit
                  their goals — and take action on them. It doesn't fully exist yet.
                  <span className="font-semibold text-ink"> That's exactly why we're building it.</span>
                </>
              }
            />
          </div>
          <div className="hidden items-end lg:col-span-5 lg:flex">
            <Reveal delay={150}>
              <p className="border-l-2 border-blaze pl-5 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-ink/50">
                Three layers.
                <br />
                Built one at a time.
                <br />
                Checked against real students.
              </p>
            </Reveal>
          </div>
        </div>

        {/* ledger */}
        <div className="mt-16 border-t border-ink/15">
          {PILLARS.map((p, i) => (
            <Reveal key={p.num} delay={i * 100}>
              <div className="group grid gap-4 border-b border-ink/12 py-7 transition-colors duration-300 hover:bg-bone/70 md:grid-cols-[90px_1fr_auto] md:items-center md:gap-6 md:px-4">
                <p className="font-display text-[2rem] font-extrabold leading-none tracking-tight text-ink/20 transition-colors duration-300 group-hover:text-blaze">
                  {p.num}
                </p>
                <div>
                  <h3 className="flex items-center gap-3 font-display text-[1.35rem] font-bold tracking-tight text-ink">
                    {p.name}
                    <DiamondSolid className="h-2 w-2 text-blaze opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-[0.95rem] leading-relaxed text-ink/65">{p.desc}</p>
                </div>
                <span
                  className={cn(
                    "w-fit rounded-full border px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em]",
                    STATUS_STYLES[p.status]
                  )}
                >
                  {p.status}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">
            <DiamondSolid className="h-1.5 w-1.5 text-blaze" />
            Waypoint is early-stage — these layers are coming together one at a time, with students involved at each step.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
