import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (props: P): P => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});

/* Brand mark: a route passing through a waypoint node */
export function LogoMark(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M1.5 12h4.2" />
      <path d="M18.3 12h4.2" />
      <path d="M12 4.8 19.2 12 12 19.2 4.8 12Z" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function DiamondSolid(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 4.5 19.5 12 12 19.5 4.5 12Z" />
    </svg>
  );
}

export function DiamondCheck(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M12 2.8 21.2 12 12 21.2 2.8 12Z" />
      <path d="m8.4 12.2 2.4 2.4 4.8-5" />
    </svg>
  );
}

export function ArrowRight(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M4 12h15" />
      <path d="m13.5 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M6.5 17.5 17.5 6.5" />
      <path d="M8.5 6.5h9v9" />
    </svg>
  );
}

export function CloseIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

export function MenuIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M4 7.2h16" />
      <path d="M4 12h16" />
      <path d="M4 16.8h16" />
    </svg>
  );
}

export function PinIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M12 21.5s-6.2-5.6-6.2-10.4a6.2 6.2 0 1 1 12.4 0C18.2 15.9 12 21.5 12 21.5Z" />
      <circle cx="12" cy="10.8" r="2.1" />
    </svg>
  );
}

/* ---------- opportunity category icons ---------- */

export function BriefcaseIcon(props: P) {
  return (
    <svg {...base(props)}>
      <rect x="3" y="7.5" width="18" height="12.5" rx="2" />
      <path d="M8.5 7.5V5.6A2.1 2.1 0 0 1 10.6 3.5h2.8a2.1 2.1 0 0 1 2.1 2.1v1.9" />
      <path d="M3 12.5h18" />
      <path d="M12 11.4 13.2 12.6 12 13.8 10.8 12.6Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function AwardIcon(props: P) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="9" r="5.2" />
      <path d="m8.8 13.4-1.6 7.1 4.8-2.4 4.8 2.4-1.6-7.1" />
    </svg>
  );
}

export function TrophyIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M7 4h10v5.2a5 5 0 0 1-10 0Z" />
      <path d="M7 5.4H4v1.4a3 3 0 0 0 3 3" />
      <path d="M17 5.4h3v1.4a3 3 0 0 1-3 3" />
      <path d="M12 14.5v3" />
      <path d="M8.5 21h7" />
      <path d="M12 17.5 13.4 19 12 20.5 10.6 19Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BracesIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M8.5 4C6.8 4 6 5 6 6.6v2.6c0 1.2-.9 2-2 2.8 1.1.8 2 1.6 2 2.8v2.6C6 19 6.8 20 8.5 20" />
      <path d="M15.5 4c1.7 0 2.5 1 2.5 2.6v2.6c0 1.2.9 2 2 2.8-1.1.8-2 1.6-2 2.8v2.6c0 1.6-.8 2.6-2.5 2.6" />
    </svg>
  );
}

export function FlaskIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M9.6 3h4.8" />
      <path d="M10.2 3v6.2L4.6 19a1.5 1.5 0 0 0 1.4 2.1h12a1.5 1.5 0 0 0 1.4-2.1l-5.6-9.8V3" />
      <path d="M7.4 15h9.2" />
      <path d="m12 17.4 1 1-1 1-1-1Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function CalendarIcon(props: P) {
  return (
    <svg {...base(props)}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 9.6h17" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
      <path d="M12 13.2 13.6 14.8 12 16.4 10.4 14.8Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function PennantIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M5.5 3v18" />
      <path d="M5.5 4.5h13l-3.6 4 3.6 4h-13" />
    </svg>
  );
}

export function CompassIcon(props: P) {
  return (
    <svg {...base(props)}>
      <circle cx="7.2" cy="7.6" r="3.4" />
      <circle cx="16.8" cy="16.4" r="3.4" />
      <path d="m9.8 10 4.4 4" />
    </svg>
  );
}

export function RocketIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M13.4 4.4c3.5.5 6.1 3.1 6.6 6.6-2.1 5.4-6.4 8.3-10.8 9.3l-4.2-4.2c1-4.4 3.9-8.7 8.4-11.7Z" />
      <circle cx="14" cy="10" r="1.7" />
      <path d="m9 15-4.4 4.4" />
    </svg>
  );
}

export function TargetIcon(props: P) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8.4" />
      <circle cx="12" cy="12" r="4.4" />
      <path d="M12 10.4 13.6 12 12 13.6 10.4 12Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const CATEGORY_ICONS: Record<string, (props: P) => ReturnType<typeof BriefcaseIcon>> = {
  briefcase: BriefcaseIcon,
  award: AwardIcon,
  trophy: TrophyIcon,
  braces: BracesIcon,
  flask: FlaskIcon,
  calendar: CalendarIcon,
  pennant: PennantIcon,
  compass: CompassIcon,
  rocket: RocketIcon,
  target: TargetIcon,
};
