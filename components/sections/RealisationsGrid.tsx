"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Section";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import { realisationsProjects } from "@/data/realisationsProjects";

// Page Réalisations (gabarit) : tous les projets, filtrables par typologie d'actif.
// Carte : photo, nom, arrondissement, typologie, mission (les champs non renseignés sont omis).
const ALL = "Tous";

export default function RealisationsGrid() {
  const types = useMemo(() => [ALL, ...Array.from(new Set(realisationsProjects.map((p) => p.tagLeft)))], []);
  const [active, setActive] = useState(ALL);
  const projects = realisationsProjects.filter((p) => active === ALL || p.tagLeft === active);

  return (
    <Container>
      <div role="group" aria-label="Filtrer par typologie d'actif" className="flex flex-wrap gap-[8px]">
        {types.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setActive(t)}
            aria-pressed={active === t}
            className={`cursor-pointer border px-[14px] py-[9px] text-[12px] font-medium uppercase leading-none transition-colors ${
              active === t ? "border-charcoal bg-charcoal text-cream" : "border-charcoal/30 bg-transparent text-charcoal hover:border-charcoal"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <PhotoPlaceholder slot="Carte de Paris des projets" className="mt-[32px] aspect-[16/6] w-full" />

      <ul className="m-0 mt-[40px] grid list-none grid-cols-1 gap-x-[24px] gap-y-[40px] p-0 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-3">
        {projects.map((p) => (
          <li key={p.id}>
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image src={p.image} alt={p.title} fill className="object-cover" sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw" />
            </div>
            <h2 className="m-0 mt-[16px] text-[22px] font-medium leading-[1.2]">{p.title}</h2>
            <p className="m-0 mt-[6px] text-[14px] leading-[1.5] text-charcoal/70">
              {[p.location, p.tagLeft, p.mission].filter(Boolean).join(" · ")}
            </p>
          </li>
        ))}
      </ul>
    </Container>
  );
}
