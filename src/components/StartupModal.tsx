import { useEffect, useState } from "react";
import { STARTUP_FORM_OPTIONS } from "../lib/data";
import { DiamondCheck, DiamondSolid } from "./icons";
import { Button, Chip, Modal } from "./ui";

type Form = {
  name: string;
  website: string;
  building: string;
  problem: string;
  skills: string[];
  duration: string;
  type: string;
  terms: string;
  contact: string;
  email: string;
};

const EMPTY: Form = {
  name: "",
  website: "",
  building: "",
  problem: "",
  skills: [],
  duration: "",
  type: "",
  terms: "",
  contact: "",
  email: "",
};

const SKILL_OPTIONS = ["Frontend", "Backend", "Design", "Data / ML", "Research", "Marketing", "Content", "Product"];

const label = "font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ink/55";
const input =
  "w-full rounded-lg border border-ink/20 bg-paper px-4 py-2.5 text-[0.92rem] text-ink placeholder:text-ink/35 transition-colors focus:border-blaze";

export default function StartupModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [form, setForm] = useState<Form>(EMPTY);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (open) {
      setForm(EMPTY);
      setError("");
      setSent(false);
    }
  }, [open]);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));

    const submit = async () => {
    if (!form.name.trim() || !form.building.trim() || !form.problem.trim() || !form.contact.trim()) {
      setError("Please fill the starred fields — name, what you're building, the problem, and a contact person.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("A valid contact email helps us reach you when this opens.");
      return;
    }
    setError("");
    try {
      await fetch("/api/startup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
    } catch (e) {
      console.error(e);
    }
    setSent(true);
  };

    

  return (
    <Modal open={open} onClose={onClose} wide>
      <div className="p-6 sm:p-8">
        {!sent ? (
          <>
            <p className="pr-10 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-blaze">
              Startup early access — prototype
            </p>
            <h3 className="mt-2 font-display text-[1.6rem] font-bold tracking-tight text-ink">
              Tell us what you need solved.
            </h3>
            <div className="mt-4 rounded-lg border border-dashed border-blaze/50 bg-blaze/5 px-4 py-3">
              <p className="text-[0.82rem] leading-relaxed text-ink/70">
                This is an <span className="font-semibold text-ink">early-access submission</span>, not an automated
                marketplace. Submissions are reviewed by our team as the system develops.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <p className={label}>Startup name *</p>
                <input className={`mt-1.5 ${input}`} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Acme Labs" />
              </div>
              <div>
                <p className={label}>Website</p>
                <input className={`mt-1.5 ${input}`} value={form.website} onChange={(e) => set("website", e.target.value)} placeholder="https://" />
              </div>
              <div className="sm:col-span-2">
                <p className={label}>What are you building? *</p>
                <textarea rows={2} className={`mt-1.5 resize-none ${input}`} value={form.building} onChange={(e) => set("building", e.target.value)} placeholder="One or two sentences is plenty." />
              </div>
              <div className="sm:col-span-2">
                <p className={label}>What problem do you need help with? *</p>
                <textarea rows={3} className={`mt-1.5 resize-none ${input}`} value={form.problem} onChange={(e) => set("problem", e.target.value)} placeholder="The more specific, the easier to match." />
              </div>
              <div className="sm:col-span-2">
                <p className={label}>Skills needed</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SKILL_OPTIONS.map((s) => (
                    <Chip
                      key={s}
                      active={form.skills.includes(s)}
                      onClick={() =>
                        set("skills", form.skills.includes(s) ? form.skills.filter((v) => v !== s) : [...form.skills, s])
                      }
                    >
                      {s}
                    </Chip>
                  ))}
                </div>
              </div>
              <div>
                <p className={label}>Expected duration</p>
                <select className={`mt-1.5 ${input}`} value={form.duration} onChange={(e) => set("duration", e.target.value)}>
                  <option value="">Select…</option>
                  {STARTUP_FORM_OPTIONS.durations.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <p className={label}>Project type</p>
                <select className={`mt-1.5 ${input}`} value={form.type} onChange={(e) => set("type", e.target.value)}>
                  <option value="">Select…</option>
                  {STARTUP_FORM_OPTIONS.projectTypes.map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <p className={label}>Compensation / terms</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {STARTUP_FORM_OPTIONS.terms.map((t) => (
                    <Chip key={t} active={form.terms === t} onClick={() => set("terms", t)}>
                      {t}
                    </Chip>
                  ))}
                </div>
              </div>
              <div>
                <p className={label}>Contact person *</p>
                <input className={`mt-1.5 ${input}`} value={form.contact} onChange={(e) => set("contact", e.target.value)} placeholder="Full name" />
              </div>
              <div>
                <p className={label}>Contact email *</p>
                <input type="email" className={`mt-1.5 ${input}`} value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@startup.com" />
              </div>
            </div>

            {error && <p className="mt-4 font-mono text-[11px] text-blaze">▲ {error}</p>}

            <div className="mt-6 flex flex-col-reverse items-stretch justify-between gap-3 border-t border-dashed border-ink/20 pt-5 sm:flex-row sm:items-center">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink/40">
                 Saved to Waypoint database

              </p>
              <Button onClick={submit}>Submit early-access request</Button>
            </div>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-moss bg-sage/60">
              <DiamondCheck className="h-8 w-8 text-moss" />
            </div>
            <h3 className="mt-5 font-display text-[1.9rem] font-bold tracking-tight text-ink">Submission received.</h3>
            <p className="mx-auto mt-3 max-w-md text-[0.95rem] leading-relaxed text-ink/70">
              This is an early-access signal, not a live listing. When startup onboarding opens, you'll be among the
              first we build with — starting with a review of what you need solved.
            </p>
            <p className="mt-5 flex items-center justify-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink/40">
              <DiamondSolid className="h-1.5 w-1.5 text-blaze" />
              Saved to Waypoint database
            </p>
            <Button onClick={onClose} className="mt-6" withArrow={false}>
              Done — back to the page
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
}
