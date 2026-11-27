// Contenu : plaquette Jöro Studio V2, pages 6 à 10.
export interface Mission {
  slug: string;
  n: string;
  title: string;
  tags: string[];
  lead: string;
  /** 3 puces affichées sur l'accueil. */
  homeBullets: string[];
  /** Détail complet (page de la mission). */
  bullets: string[];
  deliverables: string;
  option?: string;
  /** Accueil : titre affiché (en capitales), tags et texte de la bande « mission ». */
  homeTitle: string;
  homeTags: string;
  homeText: string;
}

export const missions: Mission[] = [
  {
    slug: "conseil",
    n: "01",
    title: "Conseil et stratégie immobilière",
    tags: ["Audit", "Faisabilité", "Stratégie immobilière"],
    lead: "Intervenir en amont, là où se prennent les décisions qui engagent la valeur d’un actif.",
    homeBullets: [
      "Due diligence technique à l’acquisition ou à la cession",
      "Audit technique et réglementaire de l’existant",
      "Faisabilité et scénarios d’usage chiffrés",
    ],
    bullets: [
      "Due diligence technique à l’acquisition ou à la cession",
      "Audit technique et réglementaire de l’existant",
      "Faisabilité et scénarios d’usage chiffrés",
      "Stratégie workplace, diagnostic RSE et décret tertiaire",
    ],
    deliverables: "Rapport d’audit, note de faisabilité, scénarios chiffrés, programme.",
    homeTitle: "Conseil",
    homeTags: "Audit • Faisabilité • Stratégie immobilière",
    homeText: "Nous intervenons en amont pour valoriser vos actifs : audits techniques, due diligence, faisabilité et conseil stratégique. Nous vous remettons des livrables chiffrés et opérationnels pour sécuriser vos décisions.",
  },
  {
    slug: "conception",
    n: "02",
    title: "Conception",
    tags: ["Architecture d’intérieur", "Design", "FF&E"],
    lead: "Donner une identité aux lieux et traduire les usages en espaces.",
    homeBullets: [
      "Programmation, space planning, esquisse, APS, APD",
      "Identité des lieux, parcours usagers",
      "FF&E et mobilier : made in France ou Europe, réemploi, sur-mesure",
    ],
    bullets: [
      "Programmation, space planning, esquisse, APS, APD",
      "Identité des lieux, parcours usagers",
      "FF&E et mobilier : made in France ou Europe, réemploi, sur-mesure",
      "Consultation des entreprises, achats à livre ouvert",
    ],
    deliverables: "Dossiers APS et APD, dossier de consultation des entreprises.",
    homeTitle: "MOE Conception",
    homeTags: "Architecture intérieure • Design • FF&E",
    homeText: "Donner une identité aux lieux, traduire les usages en espaces. Nos missions couvrent l’ensemble de la conception : space planning, programmation, esquisse, APS et APD, ainsi que le sourcing FF&E et mobilier.",
  },
  {
    slug: "execution",
    n: "03",
    title: "Exécution des travaux",
    tags: ["Direction de travaux", "Coordination", "Réception"],
    lead: "Tenir ce qui a été promis : délais, budget, qualité.",
    homeBullets: [
      "Direction de l’exécution des travaux, OPC",
      "Aucun avenant sans validation écrite du client",
      "Réception, levée des réserves, garantie de parfait achèvement",
    ],
    bullets: [
      "Direction de l’exécution des travaux, OPC",
      "Aucun avenant sans validation écrite du client",
      "Réception, levée des réserves, garantie de parfait achèvement",
      "Option Design & Build : prix et délais engagés, jusqu’au FF&E",
    ],
    deliverables: "Dossier des ouvrages exécutés.",
    option: "Option clé en main : Design & Build, prix et délais engagés, jusqu’au FF&E.",
    homeTitle: "MOE Exécution",
    homeTags: "Direction de travaux • Coordination • Réception",
    homeText: "Tenir ce qui a été promis : délais, budget, qualité. De la direction des travaux (OPC) sans avenant sans accord écrit jusqu’à la réception, levée des réserves, garantie de parfait achèvement et remise",
  },
  {
    slug: "pilotage",
    n: "04",
    title: "Pilotage de projet",
    tags: ["Management de projet", "Mise en exploitation"],
    lead: "Représenter le maître d’ouvrage et sécuriser chaque étape.",
    homeBullets: [
      "Planning, budget, interfaces preneur et bailleur",
      "Reporting et aide à la décision",
      "Assistance à maîtrise d’ouvrage (AMO)",
    ],
    bullets: [
      "Planning, budget, interfaces preneur et bailleur",
      "Reporting et aide à la décision",
      "Préparation à l’exploitation : état des lieux, inventaire, contrats de maintenance",
      "Assistance à maîtrise d’ouvrage (AMO)",
    ],
    deliverables: "Reporting de projet, dossiers techniques remis au propriétaire.",
    homeTitle: "Pilotage de projet",
    homeTags: "AMO • Management de projet • Mise en exploitation",
    homeText: "Représenter le maître d’ouvrage et sécuriser chaque étape. En AMO, nous pilotons planning, budget, interfaces preneur/bailleur et aide à la décision, de la jusqu’à la préparation à l’exploitation.",
  },
];
