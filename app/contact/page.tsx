import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import ContactForm from "@/components/sections/ContactForm";
import { ArrowSvg, Ph, ScrollDown } from "@/components/rf/Rf";
import RfEffects from "@/components/rf/RfEffects";
import T from "@/components/i18n/T";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Contacter JÖRO Studio : formulaire, e-mail et adresse postale.",
  alternates: { canonical: "/contact" },
});

// Page Contact (maquette « Contact.dc.html », déc. 2026), mise en page conservée, UI des pages intérieures
// appliquée aux éléments (classe `rf`, styles dans app/rf.css, bloc « Page Contact ») le 8 déc. 2026 ; version précédente (styles .ctf seuls) : voir git.
export default function ContactPage() {
  return (
    <main className="rf ctf">
      <RfEffects />
      {/* Bandeau photo comme la page Réalisations (headerPortfolio, déc. 2026). Photo : ancienne photo de la page Contact
          (/images/contact.webp, verticale, 1074 px de large : un peu juste en plein écran). Libellés gauche/droite — À FAIRE VALIDER. */}
      <header className="headerPortfolio g" data-header data-navbar-theme="dark">
        <div className="headerPortfolio__image">
          {/* Photo en test (8 déc. 2026, choisie par l'utilisatrice) : Jöro House, fauteuil, coussin jaune, portrait encadré.
              Essais précédents : joro-house-10.webp (canapé rouge), taster-07.webp ; d'origine : /images/contact.webp,
              position « 50% 55% ». */}
          <Ph src="/images/realisations/joro-house/joro-house-01.webp" position="50% 100%" priority /> {/* cadré en bas (fauteuil et coussin), demandé le 8 déc. 2026 */}
        </div>
        <div className="headerPortfolio__content">
          <span className="headerPortfolio__left font-S"><T k="menu.contact" /></span>
          <span className="headerPortfolio__right font-S">Paris 9</span>
          <div className="headerPortfolio__title">
            {/* Titre « Rencontrons-nous » choisi par l'utilisatrice (déc. 2026), proposition inventée — À FAIRE VALIDER ; avant : « Contactez Jöro Studio » ; à l'origine : « Contactez Jöro Studio via notre formulaire ou aux coordonnées indiquées ci-contre. » */}
            <h1 className="font-3XL"><T k="contact.titre" /></h1>
          </div>
          <div className="headerPortfolio__button">
            <ScrollDown />
          </div>
        </div>
      </header>
      <section className="ctf__inner" data-navbar-theme="light">
        {/* Titre de section, même style que « Nos projets / Un même savoir-faire… » de Réalisations (déc. 2026).
            Phrase sur deux lignes, sans petit libellé (retiré : « Nous écrire »). Texte À FAIRE VALIDER
            (locales/contact.yml, contact.formulaire_titre.intro). */}
        <div className="filterApi ctf__head">
          <div className="filterApi__header">
            <h2 className="filterApi__intro font-L"><T k="contact.formulaire_titre.intro" /></h2>
          </div>
        </div>
        <div className="ctf__grid">
          <ContactForm />
          <address className="ctf__aside">
            <div className="ctf__note"><T k="contact.projets" /></div>
            <div className="ctf__arrow" aria-hidden="true">{ArrowSvg}</div>
            <a href="mailto:hello@joro-studio.fr" className="ctf__big ctf__mail">hello@joro-studio.fr</a>
            <div className="ctf__sep" />
            <div className="ctf__note"><T k="contact.adresse" /></div>
            <div className="ctf__arrow" aria-hidden="true">{ArrowSvg}</div>
            <div className="ctf__big">
              JÖRO STUDIO
              <br />
              15 bis rue Jean-Baptiste Pigalle
              <br />
              75009 Paris
            </div>
          </address>
        </div>
      </section>
    </main>
  );
}
