import { useState, type FormEvent } from "react";
import { ORG } from "../lib/data";
import { DiamondCheck } from "./icons";
import { CornerTicks, Reveal, SectionHeading, Button } from "./ui";

const LINES = [
  { text: "Opportunity shouldn't belong", delay: 0 },
  { text: "only to people who already have", delay: 130 },
  { text: "the right connections.", delay: 260, accent: true },
];

function Philosophy() {
  return (
    <section id="belief" className="dark-grid relative overflow-hidden bg-ink py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal>
          <p className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ember">
            <span className="h-2 w-2 rotate-45 bg-ember" />
            WP·08 — What we believe
          </p>
        </Reveal>

        <Reveal className="mt-8" delay={80}>
          <blockquote className="font-display text-[clamp(1.9rem,4.8vw,3.7rem)] font-extrabold leading-[1.1] tracking-tight text-paper">
            {LINES.map((l) => (
              <span key={l.text} className="mask-line">
                <span style={{ ["--lm-delay" as string]: `${l.delay}ms` }} className={l.accent ? "text-ember" : undefined}>
                  {l.text}
                </span>
              </span>
            ))}
          </blockquote>
        </Reveal>

        <Reveal delay={200}>
          <p className="mt-9 max-w-2xl text-[1.03rem] leading-relaxed text-mist">
            A student's next step shouldn't depend on their school, their city, or their family's network. We're
            building infrastructure so that <span className="font-semibold text-paper">what you do</span> — not who
            you know — decides how far you go. We can't promise outcomes. We can make the field less broken.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Community({ onJoinStudent }: { onJoinStudent: () => void }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("That email doesn't look right — try again?");
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <section id="community" className="relative bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              kicker="WP·09 — Early community"
              title="We're building this with students, not just for them."
              lede="We're currently researching the problems ambitious students face and building the first version of the platform around real student needs. If you've ever stared at a blank roadmap, you're exactly who this is for."
            />
            <Reveal delay={160}>
              <p className="mt-7 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-ink/50">
                <span className="h-1.5 w-1.5 rotate-45 bg-blaze" />
                Students, founders, mentors and opportunity providers can all join the early network.
              </p>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div className="relative rounded-xl border border-ink/15 bg-bone p-6 shadow-[0_30px_70px_-40px_rgba(11,27,35,0.5)] sm:p-8">
              <CornerTicks />
              <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.22em] text-ink/55">Get early access</p>

              {done ? (
                <div className="mt-6 rounded-lg border border-moss/35 bg-sage/50 p-5">
                  <p className="flex items-center gap-2.5 font-display text-[1.15rem] font-bold text-ink">
                    <DiamondCheck className="h-5 w-5 text-moss" />
                    You're on the list — for real this time.
                  </p>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-ink/70">
                    We'll be in touch as the first pieces go live, starting with what we learn from students like you.
                  </p>
                  <p className="mt-3 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink/45">
                    // prototype note: this form doesn't send data anywhere yet
                  </p>
                </div>
              ) : (
                <form onSubmit={submit} className="mt-5">
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder="you@school.edu"
                      aria-label="Email address"
                      className="w-full flex-1 rounded-full border border-ink/20 bg-paper px-5 py-3 text-[0.95rem] text-ink placeholder:text-ink/35 transition-colors focus:border-blaze"
                    />
                    <Button type="submit" withArrow={false} className="shrink-0">
                      Join the Early Community
                    </Button>
                  </div>
                  {error && <p className="mt-2.5 font-mono text-[11px] text-blaze">▲ {error}</p>}
                  <p className="mt-3.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink/40">
                    No spam. No fake urgency. Updates when there's something real to show.
                  </p>
                </form>
              )}

              <div className="my-6 flex items-center gap-4" aria-hidden>
                <span className="dashed-rule flex-1 text-ink/25" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">or</span>
                <span className="dashed-rule flex-1 text-ink/25" />
              </div>

              <Button variant="outline" onClick={onJoinStudent} className="w-full">
                Answer 6 quick questions as a student
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
      <span className="sr-only">{ORG.status}</span>
    </section>
  );
}

export default function Belief({ onJoinStudent }: { onJoinStudent: () => void }) {
  return (
    <>
      <Philosophy />
      <Community onJoinStudent={onJoinStudent} />
    </>
  );
}
