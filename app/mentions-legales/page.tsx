import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import T from "@/components/i18n/T";

// Comme la page de confidentialité : non indexée.
export const metadata: Metadata = buildMetadata({
  title: "Mentions légales",
  description: "Mentions légales de JÖRO Studio : éditeur, directeur de publication, hébergeur.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: false },
});

export default function MentionsLegalesPage() {
  return (
    <article className="py-24 pt-36">
      <div className="container-site">
        <div className="mx-auto max-w-3xl">
          <h1 className="heading-display mb-4"><T k="mentions.titre" /></h1>
          <p className="mb-16 text-charcoal-muted">
            <T k="mentions.intro" />
          </p>

          <section className="prose-content flex flex-col gap-12">
            <div id="editeur">
              <h2 className="font-serif text-2xl text-charcoal mb-4"><T k="mentions.editeur.titre" /></h2>
              <p className="leading-relaxed text-charcoal-muted">
                <T k="mentions.editeur.texte" />
              </p>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-charcoal-muted">
                <li><strong><T k="mentions.editeur.denomination" /></strong> JÖRO Studio SAS</li>
                <li><strong><T k="mentions.editeur.forme" /></strong> <T k="mentions.editeur.forme_valeur" /></li>
                <li><strong><T k="mentions.editeur.siren" /></strong> 910 748 276</li>
                <li><strong><T k="mentions.editeur.immatriculation" /></strong> RCS Paris 910 748 276</li>
                <li><strong><T k="mentions.editeur.siege" /></strong> 15 bis rue Jean-Baptiste Pigalle, 75009 Paris, France</li>
                <li><strong><T k="mentions.editeur.directeur" /></strong> Romain Ruby, <T k="mentions.editeur.president" /></li>
                <li>
                  <strong><T k="mentions.editeur.email" /></strong>{" "}
                  <a href="mailto:hello@joro-studio.fr" className="text-taupe underline">hello@joro-studio.fr</a>
                </li>
                <li><strong><T k="mentions.editeur.telephone" /></strong> +33 (0)1 45 00 00 09</li>
              </ul>
            </div>

            <div id="hebergeur">
              <h2 className="font-serif text-2xl text-charcoal mb-4"><T k="mentions.hebergeur.titre" /></h2>
              <p className="leading-relaxed text-charcoal-muted">
                <T k="mentions.hebergeur.texte" />
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl text-charcoal mb-4"><T k="mentions.propriete.titre" /></h2>
              <p className="leading-relaxed text-charcoal-muted">
                <T k="mentions.propriete.texte" />
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl text-charcoal mb-4"><T k="mentions.responsabilite.titre" /></h2>
              <p className="leading-relaxed text-charcoal-muted">
                <T k="mentions.responsabilite.texte" />
              </p>
            </div>

            <div>
              <h2 className="font-serif text-2xl text-charcoal mb-4"><T k="mentions.droit.titre" /></h2>
              <p className="leading-relaxed text-charcoal-muted">
                <T k="mentions.droit.texte" />
              </p>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
