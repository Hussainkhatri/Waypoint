import { useEffect, useMemo, useState } from "react";
import { cn } from "../utils/cn";
import { HERO_ROUTE, TICKER_ITEMS } from "../lib/data";
import { DiamondSolid, PinIcon } from "./icons";
import { Button, CornerTicks, Reveal } from "./ui";

const VB_W = 500;
const VB_H = 600;

const ROUTE_PATH =
  "M 110 90 C 190 102, 272 110, 336 128 C 330 178, 212 190, 142 216 " +
  "C 162 262, 288 266, 356 296 C 338 346, 196 354, 128 384 " +
  "C 156 428, 292 428, 348 462 C 330 506, 258 522, 196 544";

function EcosystemVisual() {
  const [active, setActive] = useState(0);
  const reduced = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  useEffect(() => {
    if (reduced) {
      setActive(2);
      return;
    }
    const id = window.setInterval(() => setActive((a) => (a + 1) % HERO_ROUTE.length), 1900);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div className="relative rounded-xl border border-ink/15 bg-bone/70 shadow-[0_30px_80px_-40px_rgba(11,27,35,0.45)]">
      <CornerTicks />
      {/* panel header */}
      <div className="flex items-center justify-between border-b border-dashed border-ink/20 px-5 py-3.5">
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink/60">
          Route — ambition → proof
        </p>
        <p className="flex items-center gap-2 rounded-full border border-moss/30 bg-sage/60 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-moss">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-moss" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-moss" />
          </span>
          live concept
        </p>
      </div>

      {/* route canvas */}
      <div className="blueprint-grid relative mx-3 my-3 overflow-hidden rounded-lg border border-ink/10 bg-paper">
        <div className="relative aspect-[5/6] w-full">
          <svg viewBox={`0 0 ${VB_W} ${VB_H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
            <path d={ROUTE_PATH} fill="none" stroke="var(--color-ink)" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="3 8" />
            <path
              d={ROUTE_PATH}
              fill="none"
              stroke="var(--color-blaze)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="2 12"
              className="animate-dash"
              opacity="0.85"
            />
            {HERO_ROUTE.map((n, i) => {
              const isActive = i === active;
              return (
                <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
                  {isActive && <circle r="16" fill="var(--color-blaze)" opacity="0.14" />}
                  <rect
                    x="-6.5"
                    y="-6.5"
                    width="13"
                    height="13"
                    transform="rotate(45)"
                    className="transition-all duration-500"
                    fill={isActive ? "var(--color-blaze)" : "var(--color-paper)"}
                    stroke={isActive ? "var(--color-blaze)" : "var(--color-ink)"}
                    strokeOpacity={isActive ? 1 : 0.45}
                    strokeWidth="1.5"
                  />
                  <circle r="1.8" fill={isActive ? "var(--color-paper)" : "var(--color-ink)"} fillOpacity={isActive ? 1 : 0.55} className="transition-all duration-500" />
                </g>
              );
            })}
          </svg>

          {/* node cards */}
          {HERO_ROUTE.map((n, i) => {
            const isActive = i === active;
            return (
              <div
                key={n.id}
                className="absolute -translate-x-1/2 -translate-y-[118%] transition-all duration-500"
                style={{ left: `${(n.x / VB_W) * 100}%`, top: `${(n.y / VB_H) * 100}%` }}
              >
                <div
                  className={cn(
                    "min-w-[118px] rounded-md border bg-paper px-3 py-1.5 text-center shadow-sm transition-all duration-500",
                    isActive
                      ? "-translate-y-1 border-blaze shadow-[0_14px_30px_-14px_rgba(244,87,27,0.55)]"
                      : "border-ink/15"
                  )}
                >
                  <p className="font-display text-[12.5px] font-bold leading-tight text-ink">{n.label}</p>
                  <p className={cn("mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] transition-colors duration-500", isActive ? "text-blaze" : "text-ink/45")}>
                    {n.sub}
                  </p>
                </div>
              </div>
            );
          })}

          {/* you are here */}
          <div
            className="animate-float absolute -translate-x-1/2 translate-y-[18px]"
            style={{ left: `${(HERO_ROUTE[0].x / VB_W) * 100}%`, top: `${(HERO_ROUTE[0].y / VB_H) * 100}%` }}
          >
            <p className="flex items-center gap-1.5 rounded-full bg-ink px-3 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-paper shadow-lg">
              <PinIcon className="h-3 w-3 text-ember" />
              you are here
            </p>
          </div>
        </div>

        {/* panel footer */}
        <div className="flex items-center justify-between border-t border-dashed border-ink/20 px-4 py-2.5">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink/50">Fig. 01 — the waypoint loop</p>
          <p className="hidden font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink/50 sm:block">7 waypoints · one direction</p>
        </div>
      </div>
    </div>
  );
}

export default function Hero({ onJoinStudent, onJoinStartup }: { onJoinStudent: () => void; onJoinStartup: () => void }) {
  return (
    <section id="top" className="relative overflow-hidden pt-28 lg:pt-36">
      {/* faint topographic contours */}
      <svg
        className="pointer-events-none absolute -left-24 top-10 h-[560px] w-[560px] text-ink/[0.055]"
        viewBox="0 0 600 600"
        fill="none"
        stroke="currentColor"
        aria-hidden
      >
        <path d="M120 300c0-110 80-190 180-190s180 80 180 190-80 190-180 190-180-80-180-190Z" strokeWidth="1.2" />
        <path d="M165 300c0-85 62-148 135-148s135 63 135 148-62 148-135 148-135-63-135-148Z" strokeWidth="1.2" />
        <path d="M210 300c0-60 42-105 90-105s90 45 90 105-42 105-90 105-90-45-90-105Z" strokeWidth="1.2" />
        <path d="M60 300c0-145 108-250 240-250s240 105 240 250S432 550 300 550 60 445 60 300Z" strokeWidth="1.2" strokeDasharray="4 7" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-8">
          {/* left — message */}
          <div className="lg:col-span-6 lg:pt-6">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="flex items-center gap-2 rounded-full border border-blaze/35 bg-blaze/8 px-3.5 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.18em] text-blaze">
                  <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-blaze" />
                  Early community — now forming
                </p>
                <p className="rounded-full border border-ink/15 px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink/55">
                  Not a live platform — yet
                </p>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-7 font-display text-[clamp(2.55rem,6vw,4.6rem)] font-extrabold leading-[1.03] tracking-tight text-ink">
                You know where
                <br />
                you want to go.
                <br />
                <span className="text-ink/45">We help you figure out</span>
                <br />
                <span className="relative inline-block">
                  what to do next.
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 14" fill="none" aria-hidden>
                    <path d="M4 10C70 3.5 230 3 296 8.5" stroke="var(--color-blaze)" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-8 max-w-xl text-[1.06rem] leading-relaxed text-ink/70">
                Waypoint is being built to help ambitious students discover meaningful opportunities — internships,
                competitions, research, startup projects — and turn ambition into real-world experience.
                <span className="font-semibold text-ink"> Not someday. Next.</span>
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Button size="lg" onClick={onJoinStudent}>
                  Join as a Student
                </Button>
                <Button size="lg" variant="outline" onClick={onJoinStartup}>
                  I'm a Startup
                </Button>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/45">
                <span>No admission guarantees</span>
                <DiamondSolid className="h-1.5 w-1.5 text-blaze" />
                <span>No invented numbers</span>
                <DiamondSolid className="h-1.5 w-1.5 text-blaze" />
                <span>Just better infrastructure for ambition</span>
              </p>
            </Reveal>
          </div>

          {/* right — ecosystem visual */}
          <div className="lg:col-span-6">
            <Reveal delay={200} className="mx-auto max-w-[520px] lg:ml-auto">
              <EcosystemVisual />
            </Reveal>
          </div>
        </div>
      </div>

      {/* opportunity ticker */}
      <Reveal delay={120}>
        <div className="marquee mt-16 border-y border-ink/12 bg-paper py-3.5 lg:mt-24" aria-hidden>
          <div className="marquee-track flex w-max items-center gap-7">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-7">
                {TICKER_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="flex items-center gap-7">
                    <span className="whitespace-nowrap font-mono text-[12px] font-medium uppercase tracking-[0.22em] text-ink/60">
                      {item}
                    </span>
                    <DiamondSolid className="h-2 w-2 text-blaze" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
