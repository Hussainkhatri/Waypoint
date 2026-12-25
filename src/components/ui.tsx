import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../utils/cn";
import { ArrowRight, CloseIcon, DiamondSolid } from "./icons";

/* ---------------- scroll reveal ---------------- */

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "figure" | "blockquote";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", inView && "in-view", className)}
      style={{ ["--rv-delay" as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ---------------- mono kicker ---------------- */

export function Kicker({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em]",
        tone === "light" ? "text-blaze" : "text-ember"
      )}
    >
      <DiamondSolid className="h-2.5 w-2.5 shrink-0" />
      {children}
    </p>
  );
}

/* ---------------- section heading ---------------- */

export function SectionHeading({
  kicker,
  title,
  lede,
  tone = "light",
  className,
}: {
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <Kicker tone={tone}>{kicker}</Kicker>
      <h2
        className={cn(
          "mt-5 font-display text-[clamp(1.9rem,4.2vw,3.1rem)] font-bold leading-[1.04] tracking-tight",
          tone === "light" ? "text-ink" : "text-paper"
        )}
      >
        {title}
      </h2>
      {lede ? (
        <p className={cn("mt-5 max-w-2xl text-[1.02rem] leading-relaxed", tone === "light" ? "text-ink/70" : "text-mist")}>
          {lede}
        </p>
      ) : null}
    </Reveal>
  );
}

/* ---------------- buttons ---------------- */

type BtnProps = {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "dark" | "outline" | "light-outline" | "paper";
  size?: "md" | "lg" | "sm";
  className?: string;
  withArrow?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button({
  children,
  onClick,
  href,
  variant = "primary",
  size = "md",
  className,
  withArrow = true,
  type = "button",
  disabled,
}: BtnProps) {
  const styles = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full font-display font-semibold tracking-tight transition-all duration-300",
    size === "lg" && "px-7 py-3.5 text-[1.02rem]",
    size === "md" && "px-6 py-3 text-[0.95rem]",
    size === "sm" && "px-4.5 py-2 text-[0.85rem]",
    variant === "primary" &&
      "bg-blaze text-paper shadow-[0_10px_28px_-10px_rgba(244,87,27,0.55)] hover:bg-ink hover:shadow-[0_12px_30px_-12px_rgba(11,27,35,0.5)]",
    variant === "dark" && "bg-ink text-paper hover:bg-blaze",
    variant === "outline" &&
      "border-[1.5px] border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
    variant === "light-outline" &&
      "border-[1.5px] border-paper/30 text-paper hover:border-ember hover:bg-ember hover:text-ink",
    variant === "paper" && "bg-paper text-ink hover:bg-ember",
    disabled && "pointer-events-none opacity-40",
    className
  );

  const arrow = withArrow ? (
    <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
  ) : null;

  if (href) {
    return (
      <a href={href} className={styles} onClick={onClick}>
        {children}
        {arrow}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={styles}>
      {children}
      {arrow}
    </button>
  );
}

/* ---------------- corner ticks (instrument-panel detail) ---------------- */

export function CornerTicks({ tone = "light" }: { tone?: "light" | "dark" }) {
  const c = tone === "light" ? "border-ink/30" : "border-paper/30";
  const tick = "absolute h-3.5 w-3.5 " + c;
  return (
    <>
      <span className={cn(tick, "left-0 top-0 border-l-[1.5px] border-t-[1.5px]")} />
      <span className={cn(tick, "right-0 top-0 border-r-[1.5px] border-t-[1.5px]")} />
      <span className={cn(tick, "bottom-0 left-0 border-b-[1.5px] border-l-[1.5px]")} />
      <span className={cn(tick, "bottom-0 right-0 border-b-[1.5px] border-r-[1.5px]")} />
    </>
  );
}

/* ---------------- modal base ---------------- */

export function Modal({
  open,
  onClose,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true">
      <button aria-label="Close dialog" onClick={onClose} className="backdrop-fade absolute inset-0 cursor-default bg-ink/70" />
      <div
        className={cn(
          "modal-panel relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl border border-ink/10 bg-paper shadow-2xl sm:rounded-2xl",
          wide ? "sm:max-w-2xl" : "sm:max-w-xl"
        )}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:border-blaze hover:bg-blaze hover:text-paper"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}

/* ---------------- chip (multi-select) ---------------- */

export function Chip({
  active,
  onClick,
  children,
  tone = "light",
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-[0.85rem] font-medium transition-all duration-200",
        tone === "light"
          ? active
            ? "border-ink bg-ink text-paper shadow-sm"
            : "border-ink/20 bg-paper text-ink/75 hover:border-ink/50 hover:text-ink"
          : active
            ? "border-ember bg-ember text-ink"
            : "border-paper/25 text-paper/80 hover:border-paper/60 hover:text-paper"
      )}
    >
      {children}
    </button>
  );
}
