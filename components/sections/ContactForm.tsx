"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowSvg } from "@/components/rf/Rf";
import T from "@/components/i18n/T";
import { useT } from "@/lib/i18n/useT";

// Formulaire de la page Contact (maquette « Contact.dc.html », déc. 2026).
// Envoi (déc. 2026) : le formulaire garde son design et envoie ses données au formulaire HubSpot
// « 6fe859d7… » (portail 145387833, région eu1) via l'API publique d'envoi de formulaires HubSpot
// (pas de clé nécessaire). Les champs du site sont associés aux propriétés HubSpot dans `hubspotFields`.
// Anti-robot (déc. 2026, CAPTCHA HubSpot retiré) : protection invisible, sans service externe — un champ
// piège caché (« site_web », rempli seulement par les robots) et un délai minimum de 3 s avant l'envoi.
// Dans les deux cas, rien n'est envoyé à HubSpot mais le message de réussite s'affiche (le robot n'apprend rien).
// label = clé de traduction (locales/contact.yml).
const fields = [
  [
    { id: "nom", label: "contact.formulaire.nom", type: "text", autoComplete: "family-name" },
    { id: "prenom", label: "contact.formulaire.prenom", type: "text", autoComplete: "given-name" },
  ],
  [
    { id: "mail", label: "contact.formulaire.mail", type: "email", autoComplete: "email" },
    { id: "tel", label: "contact.formulaire.tel", type: "tel", autoComplete: "tel", placeholder: "+33 6 12 34 56 78" },
  ],
];

const HUBSPOT_PORTAL = "145387833";
const HUBSPOT_FORM = "6fe859d7-a258-4ba1-a67a-a317895b4758";
const HUBSPOT_URL = `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL}/${HUBSPOT_FORM}`;
// Champ du site → nom interne de la propriété HubSpot. Noms standards de HubSpot : À VÉRIFIER dans le
// formulaire HubSpot (ils doivent correspondre exactement, sinon HubSpot refuse l'envoi).
// Le choix « Professionnel / Particulier » n'est pas envoyé : aucune propriété HubSpot connue pour lui.
const hubspotFields: Record<string, string> = {
  nom: "lastname",
  prenom: "firstname",
  mail: "email",
  tel: "phone",
  message: "message",
};

// Consentement RGPD (repris du formulaire HubSpot) : textes envoyés à HubSpot avec la soumission (en français,
// langue du formulaire HubSpot). Le consentement au traitement est donné en envoyant le formulaire (mention
// sous la case) ; la case « communications » est facultative.
// À RENSEIGNER : l'identifiant du type d'abonnement HubSpot (Paramètres > Marketing > E-mail > Types
// d'abonnement). Tant qu'il est vide, le choix de la case n'est pas transmis à HubSpot.
const HUBSPOT_SUBSCRIPTION_TYPE_ID: number | null = null;
const CONSENT_TEXTS = {
  intro: "En cochant les cases ci-dessous, vous acceptez de recevoir des communications de la part de JORO. Vous pouvez choisir de vous désabonner à tout moment.",
  case: "J'accepte de recevoir d'autres communications de JORO.",
  traitement: "Pour fournir votre service, nous avons besoin de votre autorisation de stocker et de traiter vos données personnelles.",
};

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const t = useT();
  const [status, setStatus] = useState<Status>("idle");
  const startedAt = useRef(Date.now());

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("site_web") || Date.now() - startedAt.current < 3000) {
      form.reset();
      setStatus("success");
      return;
    }
    // Cookie de suivi HubSpot (s'il existe) : relie l'envoi au visiteur dans HubSpot.
    const hutk = document.cookie.match(/(?:^|; )hubspotutk=([^;]+)/)?.[1];
    setStatus("sending");
    try {
      const res = await fetch(HUBSPOT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields: Object.entries(hubspotFields).map(([id, name]) => ({ name, value: String(data.get(id) ?? "") })),
          context: { pageUri: window.location.href, pageName: document.title, ...(hutk ? { hutk } : {}) },
          legalConsentOptions: {
            consent: {
              consentToProcess: true,
              text: CONSENT_TEXTS.traitement,
              communications:
                HUBSPOT_SUBSCRIPTION_TYPE_ID === null
                  ? []
                  : [{ value: data.get("communications") === "oui", subscriptionTypeId: HUBSPOT_SUBSCRIPTION_TYPE_ID, text: CONSENT_TEXTS.case }],
            },
          },
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      form.reset();
      setStatus("success");
    } catch (err) {
      console.error("Envoi HubSpot", err);
      setStatus("error");
    }
  }

  return (
    <form className="ctf__form" onSubmit={submit}>
      <div role="radiogroup" aria-label={t("contact.formulaire.vous_etes")} className="ctf__radios">
        <label className="ctf__radio">
          <input type="radio" name="profil" value="professionnel" defaultChecked />
          <T k="contact.formulaire.professionnel" />
        </label>
        <label className="ctf__radio">
          <input type="radio" name="profil" value="particulier" />
          <T k="contact.formulaire.particulier" />
        </label>
      </div>

      {fields.map((row, i) => (
        <div className="ctf__row" key={i}>
          {row.map((f) => (
            <div className="ctf__field" key={f.id}>
              <label htmlFor={f.id} className="ctf__label"><T k={f.label} /></label>
              <input id={f.id} name={f.id} type={f.type} autoComplete={f.autoComplete} placeholder={f.placeholder} required className="ctf__input" />
            </div>
          ))}
        </div>
      ))}

      <div>
        <label htmlFor="msg" className="ctf__label"><T k="contact.formulaire.message" /></label>
        <textarea
          id="msg"
          name="message"
          maxLength={350}
          required
          placeholder={t("contact.formulaire.message_placeholder")}
          className="ctf__input ctf__textarea"
        />
        {/* Retiré (déc. 2026) : « Merci de ne pas transmettre d’informations sensibles via ce formulaire. »
            (<div className="ctf__note ctf__noteTop">, clé contact.formulaire.sensible). */}
      </div>

      {/* Champ piège anti-robot : invisible pour les visiteurs et les lecteurs d'écran, ignoré au clavier.
          Avant (déc. 2026) : encadré « [Vérification anti-robot] » (.ctf__captcha, clé contact.formulaire.captcha). */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
        <label htmlFor="site_web">Site web</label>
        <input id="site_web" name="site_web" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Consentement RGPD (comme le formulaire HubSpot) : texte, case « communications » (facultative), traitement. */}
      <div className="ctf__note"><T k="contact.formulaire.communications_intro" /></div>
      <label className="ctf__radio ctf__check">
        <input type="checkbox" name="communications" value="oui" />
        <T k="contact.formulaire.communications_case" />
      </label>
      <div className="ctf__note"><T k="contact.formulaire.traitement" /></div>

      {/* Retiré (déc. 2026, doublon avec le texte HubSpot ci-dessus) : « En envoyant ce formulaire, vous acceptez le
          traitement de vos données personnelles conformément à notre politique de confidentialité » (lien /privacy ;
          clés contact.formulaire.consentement et .confidentialite). */}

      <button type="submit" className="buttonArrow ctf__submit" disabled={status === "sending"}>
        <span className="t"><T k={status === "sending" ? "contact.formulaire.envoi.en_cours" : "contact.formulaire.envoyer"} /></span>
        <span className="a" aria-hidden="true">
          {ArrowSvg}
          {ArrowSvg}
        </span>
      </button>
      {(status === "success" || status === "error") && (
        <div className="ctf__note" role="status">
          <T k={status === "success" ? "contact.formulaire.envoi.succes" : "contact.formulaire.envoi.erreur"} />
        </div>
      )}
    </form>
  );
}
