"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ScrollTrigger } from "@/lib/gsap";

// Onglets « Introduction / Détails » de la fiche projet (modèle « projet-2.html ») :
// le trait glisse sous l'onglet actif, les contenus se relaient en fondu.
export default function ProjectTabs({ intro, details }: { intro: ReactNode; details: ReactNode }) {
  const [tab, setTab] = useState<"intro" | "details">("intro");
  const [line, setLine] = useState<{ left: number; width: number } | null>(null);
  const refs = { intro: useRef<HTMLButtonElement>(null), details: useRef<HTMLButtonElement>(null) };

  useEffect(() => {
    const place = () => {
      const b = refs[tab].current;
      if (b) setLine({ left: b.offsetLeft, width: b.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    ScrollTrigger.refresh();
    return () => window.removeEventListener("resize", place);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  return (
    <section className="introDouble g" data-navbar-theme="light">
      <div className="introDouble__header font-S">
        <div className="introDouble__tabs" role="tablist">
          {(["intro", "details"] as const).map((k) => (
            <button key={k} ref={refs[k]} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
              {k === "intro" ? "Introduction" : "Détails"}
            </button>
          ))}
          <span className="introDouble__line" style={line ? { left: line.left, width: line.width, transition: "left .3s, width .3s" } : undefined} />
        </div>
      </div>
      {tab === "intro" ? (
        <div className="introDouble__wrap projectTab" key="intro">{intro}</div>
      ) : (
        <div className="projectDetails projectDetails--tab projectTab" key="details" style={{ display: "grid" }}>
          {details}
        </div>
      )}
    </section>
  );
}
