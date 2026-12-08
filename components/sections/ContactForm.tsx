"use client";

import Link from "next/link";
import { ArrowSvg } from "@/components/rf/Rf";

// Formulaire de la page Contact (maquette « Contact.dc.html », déc. 2026).
// ENVOI NON BRANCHÉ : le bouton vérifie les champs mais n'envoie encore rien
// (à relier à HubSpot ou à un autre service, + vérification anti-robot).
const fields = [
  [
    { id: "nom", label: "Nom*", type: "text", autoComplete: "family-name" },
    { id: "prenom", label: "Prénom*", type: "text", autoComplete: "given-name" },
  ],
  [
    { id: "mail", label: "E-mail*", type: "email", autoComplete: "email" },
    { id: "tel", label: "Téléphone*", type: "tel", autoComplete: "tel", placeholder: "+33 6 12 34 56 78" },
  ],
];

export default function ContactForm() {
  return (
    <form className="ctf__form" onSubmit={(e) => e.preventDefault()}>
      <div role="radiogroup" aria-label="Vous êtes" className="ctf__radios">
        <label className="ctf__radio">
          <input type="radio" name="profil" value="professionnel" defaultChecked />
          Professionnel
        </label>
        <label className="ctf__radio">
          <input type="radio" name="profil" value="particulier" />
          Particulier
        </label>
      </div>

      {fields.map((row, i) => (
        <div className="ctf__row" key={i}>
          {row.map((f) => (
            <div className="ctf__field" key={f.id}>
              <label htmlFor={f.id} className="ctf__label">{f.label}</label>
              <input id={f.id} name={f.id} type={f.type} autoComplete={f.autoComplete} placeholder={f.placeholder} required className="ctf__input" />
            </div>
          ))}
        </div>
      ))}

      <div>
        <label htmlFor="msg" className="ctf__label">Message*</label>
        <textarea
          id="msg"
          name="message"
          maxLength={350}
          required
          placeholder="Décrivez votre projet (350 caractères maximum)."
          className="ctf__input ctf__textarea"
        />
        <div className="ctf__note ctf__noteTop">Merci de ne pas transmettre d’informations sensibles via ce formulaire.</div>
      </div>

      {/* Emplacement de la vérification anti-robot (service à choisir). */}
      <div className="ctf__captcha">[Vérification anti-robot]</div>

      <div className="ctf__note">
        En envoyant ce formulaire, vous acceptez le traitement de vos données personnelles conformément à notre{" "}
        <Link href="/privacy">politique de confidentialité</Link>.
      </div>

      <button type="submit" className="buttonArrow ctf__submit">
        <span className="t">Envoyer</span>
        <span className="a" aria-hidden="true">
          {ArrowSvg}
          {ArrowSvg}
        </span>
      </button>
    </form>
  );
}
