import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import T from "@/components/i18n/T";

export const metadata: Metadata = buildMetadata({
  title: "Politique de confidentialité & cookies",
  description: "Politique de confidentialité, informations RGPD et cookies de JÖRO Studio.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: false },
});

export default function PrivacyPage() {
  return (
    <article className="py-24 pt-36">
      <div className="container-site">
        <div className="mx-auto max-w-3xl">
          <h1 className="heading-display mb-4"><T k="privacy.titre" /></h1>
          <p className="mb-16 text-charcoal-muted">
            <T k="privacy.intro" />
          </p>

          <section className="prose-content flex flex-col gap-12">
            <div id="rgpd">
              <h2 className="font-serif text-2xl text-charcoal mb-4"><T k="privacy.rgpd.titre" /></h2>
              <div className="flex flex-col gap-4 text-charcoal-muted leading-relaxed">
                <p>
                  <T k="privacy.rgpd.p1" />
                </p>
                <p>
                  <T k="privacy.rgpd.p2" />
                </p>
                <p>
                  <T k="privacy.rgpd.p3" />{" "}
                  <a href="mailto:hello@joro-studio.fr" className="text-taupe underline">
                    hello@joro-studio.fr
                  </a>
                </p>
              </div>
            </div>

            <div id="cookies">
              <h2 className="font-serif text-2xl text-charcoal mb-4"><T k="privacy.cookies.titre" /></h2>
              <p className="leading-relaxed text-charcoal-muted">
                <T k="privacy.cookies.texte" />
              </p>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
