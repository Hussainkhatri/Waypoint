import { useEffect, useMemo, useState } from "react";
import { ONBOARDING } from "../lib/data";
import { cn } from "../utils/cn";
import { DiamondCheck, DiamondSolid } from "./icons";
import { Button, Chip, Modal } from "./ui";

type Answers = {
  name: string;
  contact: string;
  interests: string[];
  goal: string;
  year: string;
  skills: string[];
  opportunities: string[];
  time: string;
};

const EMPTY: Answers = { name: "", contact: "", interests: [], goal: "", year: "", skills: [], opportunities: [], time: "" };

export default function StudentModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [customSkill, setCustomSkill] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setStep(0);
      setAnswers(EMPTY);
      setCustomSkill("");
      setSaving(false);
    }
  }, [open]);

  const canNext = useMemo(() => {
    if (step === 0) return answers.interests.length > 0;
    if (step === 1) return answers.goal !== "";
    if (step === 2) return answers.year !== "";
    if (step === 3) return true;
    if (step === 4) return answers.opportunities.length > 0;
    if (step === 5) return answers.time !== "" && answers.name.trim() !== "" && answers.contact.trim() !== "";
    return false;
  }, [step, answers]);

  const toggle = (key: "interests" | "skills" | "opportunities", value: string) =>
    setAnswers((a) => ({
      ...a,
      [key]: a[key].includes(value) ? a[key].filter((v) => v !== value) : [...a[key], value],
    }));

  const addCustomSkill = () => {
    const v = customSkill.trim();
    if (v && !answers.skills.includes(v)) {
      setAnswers((a) => ({ ...a, skills: [...a.skills, v] }));
    }
    setCustomSkill("");
  };

  const handleNext = async () => {
    if (step === 5) {
      setSaving(true);
      try {
        await fetch("/api/student", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(answers),
        });
      } catch (e) {
        console.error(e);
      }
      setSaving(false);
    }
    setStep((s) => s + 1);
  };

  return (
    <Modal open={open} onClose={onClose}>
      <div className="p-6 sm:p-8">
        {step <= 5 ? (
          <>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-blaze">Student onboarding</p>
            <h3 className="mt-2 font-display text-[1.6rem] font-bold text-ink">Six questions. That's the whole form.</h3>
            <div className="mt-5 flex items-center gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <span key={i} className={cn("h-1 flex-1 rounded-full", i < step ? "bg-ink" : i === step ? "bg-blaze" : "bg-ink/12")} />
              ))}
              <span className="ml-3 font-mono text-[10px] text-ink/45">{step + 1} / 6</span>
            </div>
            <div className="mt-7 min-h-[240px]">
              {step === 0 && (
                <div>
                  <p className="font-display text-[1.08rem] font-bold text-ink">Q·1 What are you interested in?</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {ONBOARDING.interests.map((o) => (
                      <Chip key={o} active={answers.interests.includes(o)} onClick={() => toggle("interests", o)}>{o}</Chip>
                    ))}
                  </div>
                </div>
              )}
              {step === 1 && (
                <div>
                  <p className="font-display text-[1.08rem] font-bold text-ink">Q·2 What are you trying to achieve?</p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {ONBOARDING.goals.map((g) => (
                      <button key={g} type="button" onClick={() => setAnswers((a) => ({ ...a, goal: g }))} className={cn("rounded-lg border px-3.5 py-3 text-left text-[0.87rem] font-medium", answers.goal === g ? "border-ink bg-ink text-paper" : "border-ink/20 bg-paper text-ink/75")}>{g}</button>
                    ))}
                  </div>
                </div>
              )}
              {step === 2 && (
                <div>
                  <p className="font-display text-[1.08rem] font-bold text-ink">Q·3 What grade / year are you in?</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {ONBOARDING.years.map((y) => (
                      <Chip key={y} active={answers.year === y} onClick={() => setAnswers((a) => ({ ...a, year: y }))}>{y}</Chip>
                    ))}
                  </div>
                </div>
              )}
              {step === 3 && (
                <div>
                  <p className="font-display text-[1.08rem] font-bold text-ink">Q·4 What skills do you currently have?</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[...ONBOARDING.skills, ...answers.skills.filter((s) => !ONBOARDING.skills.includes(s))].map((s) => (
                      <Chip key={s} active={answers.skills.includes(s)} onClick={() => toggle("skills", s)}>{s}</Chip>
                    ))}
                  </div>
                  <div className="mt-4 flex gap-2">
                    <input value={customSkill} onChange={(e) => setCustomSkill(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addCustomSkill()} placeholder="Add custom skill..." className="flex-1 rounded-full border border-ink/20 bg-paper px-4 py-2 text-[0.88rem]" />
                    <Button variant="outline" size="sm" withArrow={false} onClick={addCustomSkill}>Add</Button>
                  </div>
                </div>
              )}
              {step === 4 && (
                <div>
                  <p className="font-display text-[1.08rem] font-bold text-ink">Q·5 What opportunities are you looking for?</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {ONBOARDING.opportunities.map((o) => (
                      <Chip key={o} active={answers.opportunities.includes(o)} onClick={() => toggle("opportunities", o)}>{o}</Chip>
                    ))}
                  </div>
                </div>
              )}
              {step === 5 && (
                <div>
                  <p className="font-display text-[1.08rem] font-bold text-ink">Q·6 Weekly time & your contact details</p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {ONBOARDING.time.map((t) => (
                      <button key={t} type="button" onClick={() => setAnswers((a) => ({ ...a, time: t }))} className={cn("rounded-lg border px-4 py-3 text-center font-display text-[0.95rem] font-bold", answers.time === t ? "border-ink bg-ink text-paper" : "border-ink/20 bg-paper text-ink/70")}>{t}</button>
                    ))}
                  </div>
                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    <input value={answers.name} onChange={(e) => setAnswers((a) => ({ ...a, name: e.target.value }))} placeholder="Full Name *" className="rounded-lg border border-ink/20 bg-paper px-3.5 py-2.5 text-[0.88rem]" />
                    <input value={answers.contact} onChange={(e) => setAnswers((a) => ({ ...a, contact: e.target.value }))} placeholder="Email or WhatsApp *" className="rounded-lg border border-ink/20 bg-paper px-3.5 py-2.5 text-[0.88rem]" />
                  </div>
                </div>
              )}
            </div>
            <div className="mt-7 flex items-center justify-between border-t border-dashed border-ink/20 pt-5">
              <button onClick={() => setStep((s) => Math.max(0, s - 1))} className={cn("font-mono text-[11px] uppercase text-ink/50", step === 0 && "invisible")}>← Back</button>
              <Button onClick={handleNext} disabled={!canNext || saving} withArrow>{saving ? "Saving..." : step === 5 ? "Finish" : "Next"}</Button>
            </div>
          </>
        ) : (
          <div className="py-2 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-moss bg-sage/60">
              <DiamondCheck className="h-8 w-8 text-moss" />
            </div>
            <h3 className="mt-5 font-display text-[1.9rem] font-bold text-ink">You're in, {answers.name}.</h3>
            <p className="mx-auto mt-3 max-w-md text-[0.95rem] text-ink/70">Saved! We'll reach out via {answers.contact}.</p>
            <p className="mt-5 flex items-center justify-center gap-2 font-mono text-[9.5px] uppercase text-moss">
              <DiamondSolid className="h-1.5 w-1.5 text-moss" /> Saved to database
            </p>
            <Button onClick={onClose} className="mt-6" withArrow={false}>Done</Button>
          </div>
        )}
      </div>
    </Modal>
  );
}
