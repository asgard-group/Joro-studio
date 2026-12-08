import Link from "next/link";
import type { Metadata } from "next";
import T from "@/components/i18n/T";

export const metadata: Metadata = {
  title: "Page introuvable — JÖRO Studio",
};

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-cream text-center">
      <p className="label-eyebrow mb-4"><T k="erreur_404.surtitre" /></p>
      <h1 className="heading-display mb-6"><T k="erreur_404.titre" /></h1>
      <p className="mb-10 max-w-md text-charcoal-muted">
        <T k="erreur_404.texte" />
      </p>
      <div className="flex flex-wrap gap-4">
        <Link href="/" className="btn-primary">
          <T k="erreur_404.retour" />
        </Link>
      </div>
    </section>
  );
}
