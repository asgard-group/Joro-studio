import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import ContactForm from "@/components/sections/ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Contacter JÖRO Studio : formulaire, e-mail et adresse postale.",
  alternates: { canonical: "/contact" },
});

// Nouvelle page Contact (maquette « Contact.dc.html », déc. 2026).
// Ancienne version (bloc sombre + photo + réseaux + ouverture du panneau) : voir git.
export default function ContactPage() {
  return (
    <main className="ctf" data-navbar-theme="light">
      <section className="ctf__inner">
        <h1 className="ctf__title">Contactez Jöro Studio via notre formulaire ou aux coordonnées indiquées ci-contre.</h1>
        <div className="ctf__grid">
          <ContactForm />
          <address className="ctf__aside">
            <div className="ctf__note">Projets et appels d’offres :</div>
            <div className="ctf__arrow" aria-hidden="true">↘</div>
            <a href="mailto:hello@joro-studio.fr" className="ctf__big ctf__mail">hello@joro-studio.fr</a>
            <div className="ctf__sep" />
            <div className="ctf__note">Adresse postale :</div>
            <div className="ctf__arrow" aria-hidden="true">↘</div>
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
