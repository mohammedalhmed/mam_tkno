import type { CSSProperties, ReactNode } from 'react';

type ProjectBrandFrameProps = {
  children: ReactNode;
  projectNumber: string;
  category: string;
  accent: string;
  label?: string;
  className?: string;
};

export default function ProjectBrandFrame({
  children,
  projectNumber,
  category,
  accent,
  label = 'MAM_TKNO / SELECTED WORK',
  className = '',
}: ProjectBrandFrameProps) {
  return (
    <div
      className={`project-brand-frame relative overflow-hidden border border-white/16 bg-[#0b2459] shadow-[0_26px_70px_rgba(0,7,30,.42)] ${className}`}
      style={{ '--project-frame-accent': accent } as CSSProperties}
    >
      <div className="project-brand-frame__bar flex min-h-12 items-center justify-between gap-3 border-b border-white/10 px-4 text-white/58">
        <span className="flex min-w-0 items-center gap-2 truncate font-latin text-[9px] font-extrabold tracking-[.14em]">
          <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: accent }} aria-hidden="true" />
          <span className="truncate">{label}</span>
        </span>
        <span className="font-latin shrink-0 text-[10px] font-extrabold tracking-[.12em] text-white/34">{projectNumber}</span>
      </div>
      <div className="project-brand-frame__content relative">{children}</div>
      <div className="pointer-events-none absolute inset-2 border border-[var(--project-frame-accent)]/25" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-1/3 bg-[var(--project-frame-accent)]" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-3 right-4 font-latin text-[8px] font-extrabold tracking-[.18em] text-white/35" aria-hidden="true">{category}</div>
    </div>
  );
}
