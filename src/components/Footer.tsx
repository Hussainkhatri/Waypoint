import { ORG } from "../lib/data";
import { LogoMark } from "./icons";

const EXPLORE = [
  { label: "About", href: "#belief" },
  { label: "For Students", href: "#students" },
  { label: "For Startups", href: "#startups" },
  { label: "Opportunities", href: "#ecosystem" },
  { label: "How it works", href: "#how" },
];

export default function Footer({
  onJoinStudent,
  onJoinStartup,
}: {
  onJoinStudent: () => void;
  onJoinStartup: () => void;
}) {
  return (
    <footer className="dark-grid relative border-t border-paper/10 bg-ink pb-8 pt-16 text-paper">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#top" className="flex items-center gap-2.5">
              <LogoMark className="h-7 w-7 text-ember" />
              <span className="font-display text-[1.35rem] font-bold tracking-tight">{ORG.name}</span>
            </a>
            <p className="mt-4 max-w-sm text-[0.92rem] leading-relaxed text-mist">
              Better infrastructure for ambitious students — discover meaningful opportunities, build real-world
              experience, and know what to do next.
            </p>
            <p className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-paper/15 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/60">
              <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-ember" />
              {ORG.status}
            </p>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.22em] text-paper/45">Explore</p>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-[0.9rem] text-paper/75 transition-colors hover:text-ember">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.22em] text-paper/45">Join</p>
            <ul className="mt-4 space-y-2.5 text-[0.9rem]">
              <li>
                <button onClick={onJoinStudent} className="text-paper/75 transition-colors hover:text-ember">
                  Join as a Student
                </button>
              </li>
              <li>
                <button onClick={onJoinStartup} className="text-paper/75 transition-colors hover:text-ember">
                  Join as a Startup
                </button>
              </li>
              <li>
                <a href="#community" className="text-paper/75 transition-colors hover:text-ember">
                  Early Community
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.22em] text-paper/45">Contact</p>
            <a href={`mailto:${ORG.email}`} className="mt-4 inline-block text-[0.9rem] text-paper/75 transition-colors hover:text-ember">
              {ORG.email}
            </a>
            <p className="mt-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-paper/35">
              // placeholder — a real address lands soon
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-dashed border-paper/15 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {ORG.name} — a working name, like everything else here</p>
          <p>Privacy & Terms: being drafted</p>
          <p className="text-ember/70">Nothing on this page is a promise</p>
        </div>
      </div>
    </footer>
  );
}
