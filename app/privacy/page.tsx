import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import T from "@/components/i18n/T";
import LegalPage, { LegalSection } from "@/components/legal/LegalPage";

export const metadata: Metadata = buildMetadata({
  title: "Politique de confidentialité & cookies",
  description: "Politique de confidentialité, informations RGPD et cookies de JÖRO Studio.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: false },
});

// Mise en page sombre commune aux pages légales (déc. 2026, maquette « page-legal.html ») : components/legal/LegalPage.tsx.
// L'onglet « Cookies » mène à la section #cookies de cette page. Textes inchangés (locales/pages.yml, privacy.*).
export default function PrivacyPage() {
  return (
    <LegalPage title="privacy.titre" intro="privacy.intro" active="confidentialite">
      <LegalSection id="rgpd" index={1} title="privacy.rgpd.titre">
        <p><T k="privacy.rgpd.p1" /></p>
        <p><T k="privacy.rgpd.p2" /></p>
        <p>
          <T k="privacy.rgpd.p3" /> <a href="mailto:hello@joro-studio.fr">hello@joro-studio.fr</a>
        </p>
      </LegalSection>
      <LegalSection id="cookies" index={2} title="privacy.cookies.titre">
        <p><T k="privacy.cookies.texte" /></p>
      </LegalSection>
    </LegalPage>
  );
}
