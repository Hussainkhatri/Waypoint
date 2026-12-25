import { CATEGORIES } from "../lib/data";
import { CATEGORY_ICONS, DiamondSolid } from "./icons";
import { Reveal, SectionHeading } from "./ui";

export default function Categories() {
  return (
    <section id="ecosystem" className="relative overflow-hidden bg-paper py-24 lg:py-32">
      {/* faint contours, right side */}
      <svg
        className="pointer-events-none absolute -right-32 top-1/2 h-[640px] w-[640px] -translate-y-1/2 text-ink/[0.05]"
        viewBox="0 0 600 600"
        fill="none"
        stroke="currentColor"
        aria-hidden
      >
        <path d="M120 300c0-110 80-190 180-190s180 80 180 190-80 190-180 190-180-80-180-190Z" strokeWidth="1.2" />
        <path d="M175 300c0-78 56-138 125-138s125 60 125 138-56 138-125 138-125-60-125-138Z" strokeWidth="1.2" />
        <path d="M230 300c0-46 32-82 70-82s70 36 70 82-32 82-70 82-70-36-70-82Z" strokeWidth="1.2" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            kicker="WP·04 — The ecosystem"
            title="The kinds of opportunities we're bringing together."
            lede="One map instead of forty tabs. These are the territories — coverage comes category by category."
          />
          <Reveal delay={150} className="shrink-0">
            <p className="inline-flex items-center gap-2.5 rounded-lg border border-dashed border-blaze/60 bg-blaze/5 px-4 py-3 font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-blaze">
              <DiamondSolid className="h-2 w-2" />
              Mapping in progress — not a live directory
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-3.5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {CATEGORIES.map((c, i) => {
            const Icon = CATEGORY_ICONS[c.icon];
            return (
              <Reveal key={c.name} delay={(i % 5) * 70}>
                <div className="group relative h-full rounded-lg border border-ink/12 bg-paper p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-ink hover:shadow-[0_20px_44px_-22px_rgba(11,27,35,0.4)]">
                  <span className="absolute right-4 top-4 font-mono text-[9px] tracking-[0.14em] text-ink/30 transition-colors group-hover:text-blaze">
                    C·{String(i + 1).padStart(2, "0")}
                  </span>
                  <Icon className="h-6 w-6 text-ink/70 transition-colors duration-300 group-hover:text-blaze" />
                  <h3 className="mt-4 font-display text-[1.04rem] font-bold tracking-tight text-ink">{c.name}</h3>
                  <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink/60">{c.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">
            ◆ Starting wherever ambitious students need it most — not where it's easiest to scrape.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
