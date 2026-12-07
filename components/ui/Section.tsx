import type { ReactNode } from "react";

// Marges latérales communes aux sections de la page d'accueil (mêmes paliers que le reste du site).
export const gutter = "px-[16px] min-[835px]:px-[32px] min-[1280px]:px-[40px]";

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className={`flex items-center gap-[8px] text-[11px] min-[940px]:text-[13px] font-medium uppercase leading-none ${dark ? "text-cream" : "text-charcoal"}`}>
      <span className={`block h-[6px] w-[6px] shrink-0 rounded-full ${dark ? "bg-cream/50" : "bg-taupe"}`} aria-hidden="true" />
      {children}
    </div>
  );
}

export const sectionTitle =
  "m-0 font-medium leading-[1.08] tracking-[-0.02em] text-[length:clamp(34px,4.2vw,80px)]";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1920px] ${gutter} ${className}`}>{children}</div>;
}
