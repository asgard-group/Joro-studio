"use client";

import type { ReactNode } from "react";
import { useContactPanel } from "@/components/providers/ContactPanelProvider";

// Bouton « Prendre rendez-vous » : ouvre le panneau de contact (formulaire).
export default function ContactButton({ children = "Prendre rendez-vous", className = "" }: { children?: ReactNode; className?: string }) {
  const { open } = useContactPanel();
  return (
    <button
      type="button"
      onClick={() => open()}
      className={`cursor-pointer border-0 border-b border-charcoal bg-transparent p-0 pb-[4px] text-[13px] font-medium uppercase leading-none text-charcoal transition-opacity hover:opacity-60 min-[940px]:text-[14px] ${className}`}
    >
      {children} <span aria-hidden="true">↘</span>
    </button>
  );
}
