import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import T from "@/components/i18n/T";
import LegalPage, { LegalSection } from "@/components/legal/LegalPage";

// Comme la page de confidentialité : non indexée.
export const metadata: Metadata = buildMetadata({
  title: "Mentions légales",
  description: "Mentions légales de JÖRO Studio : éditeur, directeur de publication, hébergeur.",
  alternates: { canonical: "/mentions-legales" },
  robots: { index: false, follow: false },
});

// Mise en page sombre commune aux pages légales (déc. 2026, maquette « page-legal.html ») : components/legal/LegalPage.tsx.
// Textes inchangés (locales/pages.yml, mentions.*) ; numéros des titres affichés à part (retirés des titres).
export default function MentionsLegalesPage() {
  return (
    <LegalPage title="mentions.titre" intro="mentions.intro" active="mentions">
      <LegalSection id="editeur" index={1} title="mentions.editeur.titre">
        <p><T k="mentions.editeur.texte" /></p>
        <ul className="lg__list">
          <li><strong><T k="mentions.editeur.denomination" /></strong> JÖRO Studio SAS</li>
          <li><strong><T k="mentions.editeur.forme" /></strong> <T k="mentions.editeur.forme_valeur" /></li>
          <li><strong><T k="mentions.editeur.siren" /></strong> 910 748 276</li>
          <li><strong><T k="mentions.editeur.immatriculation" /></strong> RCS Paris 910 748 276</li>
          <li><strong><T k="mentions.editeur.siege" /></strong> 15 bis rue Jean-Baptiste Pigalle, 75009 Paris, France</li>
          <li><strong><T k="mentions.editeur.directeur" /></strong> Romain Ruby, <T k="mentions.editeur.president" /></li>
          <li>
            <strong><T k="mentions.editeur.email" /></strong> <a href="mailto:hello@joro-studio.fr">hello@joro-studio.fr</a>
          </li>
          <li><strong><T k="mentions.editeur.telephone" /></strong> +33 (0)1 45 00 00 09</li>
        </ul>
      </LegalSection>
      <LegalSection id="hebergeur" index={2} title="mentions.hebergeur.titre">
        <p><T k="mentions.hebergeur.texte" /></p>
      </LegalSection>
      <LegalSection index={3} title="mentions.propriete.titre">
        <p><T k="mentions.propriete.texte" /></p>
      </LegalSection>
      <LegalSection index={4} title="mentions.responsabilite.titre">
        <p><T k="mentions.responsabilite.texte" /></p>
      </LegalSection>
      <LegalSection index={5} title="mentions.droit.titre">
        <p><T k="mentions.droit.texte" /></p>
      </LegalSection>
    </LegalPage>
  );
}
