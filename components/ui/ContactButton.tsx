import type { ReactNode } from "react";
import Link from "next/link";

// Bouton « Prendre rendez-vous » : mène à la page /contact (formulaire).
export default function ContactButton({ children = "Prendre rendez-vous", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <Link
      href="/contact"
      className={`inline-block cursor-pointer border-0 border-b border-charcoal bg-transparent p-0 pb-[4px] text-[13px] font-medium uppercase leading-none text-charcoal transition-opacity hover:opacity-60 min-[940px]:text-[14px] ${className}`}
    >
      {children} <span aria-hidden="true">↘</span>
    </Link>
  );
}
