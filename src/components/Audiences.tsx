import { MOCK_FEED, STARTUP_STANDARDS, STUDENT_BENEFITS } from "../lib/data";
import { DiamondCheck } from "./icons";
import { CornerTicks, Reveal, SectionHeading, Button } from "./ui";

export function ForStudents({ onJoinStudent }: { onJoinStudent: () => void }) {
  return (
    <section id="students" className="relative bg-bone py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading kicker="WP·06 — For students" title="What's in it for you?" />
            <ul className="mt-9 border-t border-ink/12">
              {STUDENT_BENEFITS.map((b, i) => (
                <Reveal key={b} delay={i * 60} as="li">
                  <div className="group flex items-start gap-3.5 border-b border-ink/10 py-3.5 transition-colors hover:bg-paper/70">
                    <DiamondCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-blaze transition-transform duration-300 group-hover:scale-110" />
                    <p className="text-[0.97rem] font-medium leading-relaxed text-ink/85">{b}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={200}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button size="lg" onClick={onJoinStudent}>
                  Join the Early Community
                </Button>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink/45">
                  Two minutes · six questions · no essay
                </p>
              </div>
            </Reveal>
          </div>

          {/* mock feed panel — clearly labelled example */}
          <div className="lg:col-span-6">
            <Reveal delay={160}>
              <div className="relative rounded-xl border border-ink/15 bg-ink shadow-[0_36px_90px_-44px_rgba(11,27,35,0.7)] lg:ml-8 lg:mt-4">
                <CornerTicks tone="dark" />
                <div className="flex items-center justify-between border-b border-dashed border-paper/20 px-5 py-3.5">
                  <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-paper/70">
                    Your next-step feed
                  </p>
                  <p className="rounded-full border border-ember/50 px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-ember">
                    Example — not live
                  </p>
                </div>
                <div className="px-5 py-2">
                  {MOCK_FEED.map((item) => (
                    <div key={item.title} className="group border-b border-dashed border-paper/12 py-4 last:border-0">
                      <div className="flex items-start justify-between gap-4">
                        <p className="font-display text-[0.98rem] font-bold leading-snug text-paper">{item.title}</p>
                        <span className="mt-1 h-2 w-2 shrink-0 rotate-45 border border-paper/30 transition-colors duration-300 group-hover:border-ember group-hover:bg-ember" />
                      </div>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-mist">{item.meta}</p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {item.matches.map((m) => (
                          <span key={m} className="rounded-full border border-paper/20 px-2.5 py-0.5 text-[10.5px] font-medium text-paper/75">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-dashed border-paper/20 px-5 py-3.5">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-mist/80">
                    // the real feed ships with the platform — matched to your goals
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ForStartups({ onJoinStartup }: { onJoinStartup: () => void }) {
  return (
    <section id="startups" className="relative bg-paper py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-12">
          {/* mock project brief — clearly labelled example */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <Reveal delay={140}>
              <div className="relative rounded-xl border border-ink/15 bg-bone/80 p-6 shadow-[0_28px_70px_-40px_rgba(11,27,35,0.5)] transition-transform duration-500 lg:-rotate-1 lg:hover:rotate-0 sm:p-7">
                <CornerTicks />
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.2em] text-ink/60">
                    Project brief — draft
                  </p>
                  <p className="rounded-full border border-blaze/50 px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-blaze">
                    Example
                  </p>
                </div>
                <dl className="mt-6 space-y-5">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">Problem</dt>
                    <dd className="mt-1 font-display text-[1.08rem] font-bold leading-snug text-ink">
                      &ldquo;Onboarding drops 40% in week one — we don't know why.&rdquo;
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">Skills needed</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {["Product sense", "Frontend", "User interviews"].map((s) => (
                        <span key={s} className="rounded-full border border-ink/20 bg-paper px-2.5 py-0.5 text-[11px] font-medium text-ink/75">
                          {s}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">Duration</dt>
                      <dd className="mt-1 text-[0.92rem] font-semibold text-ink">3 weeks, ~6 hrs/wk</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">Terms</dt>
                      <dd className="mt-1 text-[0.92rem] font-semibold text-ink">Paid, stated upfront</dd>
                    </div>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">Status</dt>
                    <dd className="mt-1.5 inline-flex items-center gap-2 rounded-full border border-moss/40 bg-sage/60 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-moss">
                      <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-moss" />
                      Awaiting platform
                    </dd>
                  </div>
                </dl>
                <p className="mt-6 border-t border-dashed border-ink/20 pt-4 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink/45">
                  // briefs like this one will reach matched students
                </p>
              </div>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <SectionHeading
              kicker="WP·07 — For startups"
              title={
                <>
                  Have a problem a talented student
                  <br />
                  could help solve?
                </>
              }
              lede="Small teams have real work that doesn't fit a full-time hire. Students have capability that doesn't fit a résumé yet. We're building the bridge."
            />
            <ul className="mt-9 space-y-3">
              {STARTUP_STANDARDS.map((s, i) => (
                <Reveal key={s} delay={i * 70} as="li">
                  <p className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-ink/80">
                    <DiamondCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-moss" />
                    {s}
                  </p>
                </Reveal>
              ))}
            </ul>
            <Reveal delay={220}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button size="lg" variant="dark" onClick={onJoinStartup}>
                  Join as a Startup
                </Button>
                <p className="max-w-[260px] font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-ink/45">
                  Early-access submission — reviewed by our team, not an automated marketplace
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
