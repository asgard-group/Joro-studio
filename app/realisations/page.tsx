import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import RealisationsGrid from "@/components/sections/RealisationsGrid";

export const metadata: Metadata = buildMetadata({
  title: "Nos réalisations",
  description: "Les réalisations de JÖRO Studio : bureaux, lieux événementiels, habitat et espaces hybrides à Paris.",
  alternates: { canonical: "/realisations" },
});

export default function RealisationsPage() {
  return (
    <main data-navbar-theme="light" className="bg-cream pb-[100px] pt-[140px] min-[1280px]:pb-[160px] min-[1280px]:pt-[200px]">
      <div className="mx-auto max-w-[1920px] px-[16px] min-[835px]:px-[32px] min-[1280px]:px-[40px]">
        <h1 className="m-0 mb-[40px] text-[length:clamp(40px,5vw,96px)] font-medium leading-[1.05] tracking-[-0.02em]">Nos réalisations</h1>
      </div>
      <RealisationsGrid />
    </main>
  );
}
