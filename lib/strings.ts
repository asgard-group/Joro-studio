/**
 * Chaînes textuelles centralisées du site.
 *
 * Toute string visible par l'utilisateur OU lue par un lecteur d'écran
 * (alt, aria-label, etc.) doit transiter par ce fichier.
 *
 * Cette structure prépare le terrain pour i18n :
 * - Le jour où l'on installe next-intl, on remplacera l'export par une fonction `t()`
 *   qui pioche dans des dictionnaires `messages/fr.json` / `messages/en.json`.
 * - Aucune chaîne hardcodée ne doit subsister dans les composants.
 */

export const headerStrings = {
  // Logo (centre du header)
  logoAlt: "JÖRO Studio — Conseil, Architecture & Travaux",
  logoAriaLabel: "JÖRO Studio — retour à l'accueil",

  // Inscription à gauche de la navbar desktop (≥1280px)
  tagline: "CONSEIL • ARCHITECTURE • TRAVAUX",

  // Bouton menu (droite, à côté du sélecteur de langue)
  menu: "Menu",

  // Bouton des navbars (ouvre le formulaire de contact)
  contactCta: "Contactez-nous",
  // Bouton de la navbar du hero
  contactNav: "Nous contacter",

  // Menu plein-écran
  menuOverlay: {
    closeAriaLabel: "Fermer le menu",
    navAriaLabel: "Menu principal",
    contactCta: "Nous contacter",
  },

  // Panneau de contact (formulaire plein écran, ouvert depuis le bouton Contact)
  contactPanel: {
    closeAriaLabel: "Fermer le formulaire de contact",
    dialogAriaLabel: "Formulaire de contact",
  },
} as const;

// Hero de la page d'accueil — texte d'accroche (à la place de l'ancien titre) et bouton.
export const homeHeroStrings = {
  // Les mots entre * sont affichés en light italic (cf. Hero.tsx).
  // Espaces insécables (\u00A0) : si « lieux » / « demain. » passe à la ligne, « des » / « de » le suivent.
  headingLines: ["Concevoir l\u2019expérience", "des\u00A0lieux de\u00A0*demain.*"],
  scroll: "Défiler",
} as const;

// Section "Notre studio" (À propos, bas du hero) — titre, paragraphe, label.
export const aboutStudioStrings = {
  title: "Notre studio",
  text: "Créé en 2022, Jöro Studio accompagne investisseurs, propriétaires et utilisateurs dans la transformation de leurs actifs immobiliers. Élégance, performance et respect de l\u2019environnement ne s\u2019opposent pas : chaque projet part des usages de ceux qui l\u2019occuperont.",
  imageAlt: "L\u2019équipe de JÖRO Studio",
  teamLink: "Découvrir l\u2019équipe",
  label: "À propos",
} as const;

// Section CTA (bas de la home) — 2 blocs : prise de rendez-vous et newsletter.
export const ctaStrings = {
  appointment: {
    titleLine1: "Parlons de",
    titleLine2: "votre actif",
    button: "Prendre rendez-vous",
  },
  newsletter: {
    titleLine1: "Tenez-vous au courant",
    titleLine2: "de nos derniers projets",
    emailLabel: "E-mail",
    emailPlaceholder: "E-mail",
    button: "Rejoindre",
  },
} as const;
