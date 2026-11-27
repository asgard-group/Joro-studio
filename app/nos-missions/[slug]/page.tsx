import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { missions } from "@/data/missions";
import { Container } from "@/components/ui/Section";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";
import ContactButton from "@/components/ui/ContactButton";

// Gabarit de page mission : chaque mission affiche ses propres références.
export function generateStaticParams() {
  return missions.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const m = missions.find((x) => x.slug === params.slug);
  if (!m) return {};
  return buildMetadata({ title: m.title, description: m.lead, alternates: { canonical: `/nos-missions/${m.slug}` } });
}

export default function MissionPage({ params }: { params: { slug: string } }) {
  const m = missions.find((x) => x.slug === params.slug);
  if (!m) notFound();

  return (
    <main data-navbar-theme="light" className="bg-cream pb-[100px] pt-[140px] min-[1280px]:pb-[160px] min-[1280px]:pt-[200px]">
      <Container>
        <div className="text-[14px] font-medium text-charcoal/50">{m.n} · Nos missions</div>
        <h1 className="m-0 mt-[12px] max-w-[14em] text-[length:clamp(36px,5vw,96px)] font-medium leading-[1.05] tracking-[-0.02em]">{m.title}</h1>
        <p className="mt-[16px] text-[13px] font-semibold uppercase tracking-[0.08em] text-charcoal/50">{m.tags.join(" · ")}</p>
        <p className="mt-[16px] max-w-[640px] text-[17px] leading-[1.55]">{m.lead}</p>

        <div className="mt-[56px] grid gap-[32px] min-[835px]:grid-cols-2">
          <div>
            <h2 className="m-0 text-[14px] font-semibold uppercase">Nos missions</h2>
            <ul className="m-0 mt-[16px] list-none p-0">
              {m.bullets.map((b) => (
                <li key={b} className="border-t border-charcoal/30 py-[16px] text-[16px] leading-[1.4]">{b}</li>
              ))}
              <li className="border-t border-charcoal/30" aria-hidden="true" />
            </ul>
            <div className="mt-[24px] bg-cream-100 p-[24px]">
              <h2 className="m-0 text-[14px] font-semibold uppercase">Livrables</h2>
              <p className="mt-[8px] text-[16px] leading-[1.5]">{m.deliverables}</p>
            </div>
            <div className="mt-[32px]">
              <ContactButton />
            </div>
          </div>
          <PhotoPlaceholder slot={`Photo ${m.n} ${m.title}`} className="aspect-[4/5] w-full" />
        </div>

        <section className="mt-[80px]" aria-label="Références">
          <h2 className="m-0 text-[length:clamp(26px,2.6vw,48px)] font-medium tracking-[-0.02em]">Références</h2>
          <div className="mt-[24px] grid gap-[16px] min-[700px]:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <PhotoPlaceholder key={i} slot={`Référence ${i}`} className="aspect-[4/3] w-full" />
            ))}
          </div>
        </section>

        <nav aria-label="Autres missions" className="mt-[80px] flex flex-wrap gap-x-[32px] gap-y-[12px] border-t border-charcoal pt-[24px] text-[14px] font-medium uppercase">
          {missions
            .filter((x) => x.slug !== m.slug)
            .map((x) => (
              <Link key={x.slug} href={`/nos-missions/${x.slug}`} className="transition-opacity hover:opacity-60">
                {x.n} {x.title}
              </Link>
            ))}
        </nav>
      </Container>
    </main>
  );
}
