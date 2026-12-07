import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { actualites } from "@/data/actualites";
import { Container } from "@/components/ui/Section";
import PhotoPlaceholder from "@/components/ui/PhotoPlaceholder";

// Gabarit de page d'article : les textes entre crochets sont des emplacements. Pages non indexées tant
// qu'elles n'ont pas de contenu réel (retirer `robots` au moment de publier un article).
const internal = actualites.filter((a) => !a.external);

export function generateStaticParams() {
  return internal.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = internal.find((x) => x.slug === params.slug);
  if (!a) return {};
  return buildMetadata({
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/actualites/${a.slug}` },
    robots: { index: false, follow: false },
  });
}

export default function ActualitePage({ params }: { params: { slug: string } }) {
  const a = internal.find((x) => x.slug === params.slug);
  if (!a) notFound();

  return (
    <main data-navbar-theme="light" className="bg-cream pb-[100px] pt-[140px] min-[1280px]:pb-[160px] min-[1280px]:pt-[200px]">
      <Container>
        <div className="text-[14px] font-medium text-charcoal/50">Actualités · {a.date}</div>
        <h1 className="m-0 mt-[12px] max-w-[16em] text-[length:clamp(34px,4.4vw,80px)] font-medium leading-[1.05] tracking-[-0.02em]">{a.title}</h1>
        <p className="mt-[16px] max-w-[640px] text-[17px] leading-[1.55]">{a.excerpt}</p>

        <PhotoPlaceholder slot="Photo de l’article" className="mt-[48px] aspect-[16/9] w-full" />

        <div className="mt-[48px] max-w-[720px] text-[17px] leading-[1.65]">
          <p className="m-0">[Premier paragraphe de l’article.]</p>
          <p className="mt-[24px]">[Deuxième paragraphe de l’article.]</p>
        </div>

        <Link href="/#actualites" className="mt-[56px] inline-block border-b border-charcoal pb-[4px] text-[14px] font-medium uppercase leading-none text-charcoal">
          ← Retour aux actualités
        </Link>
      </Container>
    </main>
  );
}
