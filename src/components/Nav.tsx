import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { NAV_LINKS, ORG } from "../lib/data";
import { LogoMark } from "./icons";
import { Button } from "./ui";

export default function Nav({
  onJoinStudent,
  onJoinStartup,
}: {
  onJoinStudent: () => void;
  onJoinStartup: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[70] transition-all duration-300",
        scrolled || open
          ? "border-b border-ink/10 bg-paper/90 shadow-[0_8px_30px_-18px_rgba(11,27,35,0.35)] backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:h-[72px] lg:px-8">
        <a href="#top" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <LogoMark className="h-7 w-7 text-blaze transition-transform duration-300 group-hover:rotate-90" />
          <span className="font-display text-[1.28rem] font-bold tracking-tight text-ink">{ORG.name}</span>
          <span className="hidden rounded-full border border-ink/20 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/55 sm:inline-block">
            early-stage
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav-link text-[0.9rem] font-medium text-ink/70 transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            onClick={onJoinStartup}
            className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink/60 transition-colors hover:text-blaze"
          >
            For Startups ↗
          </button>
          <Button size="sm" onClick={onJoinStudent} withArrow={false}>
            Join the Early Community
          </Button>
        </div>

        {/* mobile toggle */}
        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="relative block h-3 w-5">
            <span className={cn("absolute left-0 top-0 h-[1.5px] w-full bg-ink transition-all duration-300", open && "top-1/2 -translate-y-1/2 rotate-45")} />
            <span className={cn("absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 bg-ink transition-opacity", open && "opacity-0")} />
            <span className={cn("absolute bottom-0 left-0 h-[1.5px] w-full bg-ink transition-all duration-300", open && "bottom-1/2 translate-y-1/2 -rotate-45")} />
          </span>
        </button>
      </div>

      {/* mobile panel */}
      <div
        className={cn(
          "grid overflow-hidden border-ink/10 bg-paper transition-all duration-300 lg:hidden",
          open ? "grid-rows-[1fr] border-b" : "grid-rows-[0fr]"
        )}
      >
        <div className="min-h-0">
          <nav className="flex flex-col px-5 py-3">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-ink/8 py-3 font-display text-lg font-semibold text-ink last:border-0"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-2.5 px-5 pb-5">
            <Button
              onClick={() => {
                setOpen(false);
                onJoinStudent();
              }}
            >
              Join the Early Community
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setOpen(false);
                onJoinStartup();
              }}
            >
              I'm a Startup
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
