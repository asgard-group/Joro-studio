// Contenu : nouvelle plaquette Jöro Studio (décembre 2026), pages 7 à 11 : quatre métiers.
export interface Mission {
  slug: string;
  n: string;
  /** Titre complet (balise <title> de la page). */
  title: string;
  /** Phrase d'accroche de la plaquette (grand texte de la page, description SEO). */
  lead: string;
  /** Détail complet (page de la mission, « Nos missions »). */
  bullets: string[];
  /** Livrables (page de la mission). */
  deliverables: string[];
  /** Carte « Livrables » de la page : un seul paragraphe (résumé de deliverables). */
  deliverablesText: string;
  /** Page de la mission : petite ligne grise + titre des blocs « missions » et « livrables ». */
  detail: { missionsTagline: string; missionsTitle: string; deliverablesTagline: string; deliverablesTitle: string; intro: string };
  /** Titre court : carte de l'accueil, en-tête de page, menus, footer. */
  homeTitle: string;
  /** 3 mots-clés (carte de l'accueil, onglet de la page), séparés par « • ». */
  homeTags: string;
  /** Paragraphe de la page de la mission. */
  homeText: string;
  /** Page de la mission, intro : phrase du libellé gris et grande phrase (le `lead` reste la description SEO). */
  intro: { label: string; lead: string };
  /** Sigles (plaquette p. 7), petite ligne de l'en-tête de page. */
  sigles: string;
  /** Photo de la mission (carte de l'accueil, en-tête de page, menu, bandeau de fin). */
  image?: string;
}

// `intro` et `homeText` : textes longs réécrits à partir de la plaquette V5 (p. 4, 5, 7 à 11, 13, 15, 18), déc. 2026, à valider.
// `detail.intro` : paragraphe d’introduction des cartes défilantes (essai), réécrit à partir de la plaquette V5
// (p. 6 « mobilisables séparément ou en continuité », p. 7, 14, 18) et du site, déc. 2026, à valider.
// `detail` : petites lignes grises reprises de la plaquette V5 (p. 7, 9, 10, 13, 18, pieds de page p. 8 à 11) ;
// titres « Nos missions de … » / « Ce que nous vous remettons » proposés (déc. 2026), à valider.
// Listes « bullets » et « deliverables » : « Intitulé : Description » (intitulé en gras sur la page mission).
// ⚠️ Intitulés et descriptions PROPOSÉS (déc. 2026), réécrits à partir de la plaquette V5 (p. 7 à 11, 13, 15, 18, 19) :
// à faire valider. Mobilier : textes du site existant, la plaquette V5 n’a pas de page dédiée.
export const missions: Mission[] = [
  {
    slug: "conseil",
    detail: {
      missionsTagline: "Étudier avant de concevoir",
      missionsTitle: "Nos missions de conseil\net de pilotage",
      deliverablesTagline: "Du premier audit à la mise en exploitation",
      deliverablesTitle: "Ce que nous vous remettons",
      intro: "Du premier audit à la mise en exploitation, nous accompagnons investisseurs, propriétaires et utilisateurs là où se décide la valeur d’un actif. Nos missions sont mobilisables séparément ou en continuité, avec un interlocuteur unique et des livrables remis à chaque étape.",
    },
    image: "/images/missions-conseil.webp",
    n: "01",
    title: "Conseil & pilotage de projet",
    lead: "Intervenir en amont, là où se décide la valeur d’un actif, puis représenter le maître d’ouvrage et sécuriser chaque étape.",
    bullets: [
      "Due diligence technique : À l’acquisition ou à la cession, nous analysons l’actif là où se prennent les décisions qui engagent sa valeur.",
      "Audit de l’existant : Audit technique et réglementaire : état des lieux, structure, CVC, accessibilité et incendie.",
      "Faisabilité : Étude capacitaire, vues 3D et budget par ratios : des scénarios chiffrés, confrontés au business plan.",
      "Stratégie workplace : Diagnostic RSE, décret tertiaire et taxonomie européenne : la conformité de l’actif, dès l’amont.",
      "Pilotage de projet : Nous représentons le maître d’ouvrage : planning, budget, reporting et interfaces preneur / bailleur.",
      "Préparation à l’exploitation : État des lieux, inventaire et contrats de maintenance, pour préparer la mise en exploitation du lieu.",
    ],
    deliverables: [
      "En amont : Audit, faisabilité, scénarios chiffrés et programme.",
      "Pilotage : Reporting, aide à la décision et dossiers techniques.",
    ],
    deliverablesText: "Audit, faisabilité, scénarios chiffrés et programme en amont, puis reporting et dossiers techniques.",
    homeTitle: "Conseil & Pilotage",
    homeTags: "Audit • Faisabilité • Management de projet",
    homeText: "Due diligence technique à l’acquisition ou à la cession, audit technique et réglementaire de l’existant, faisabilité et scénarios d’usage chiffrés : nous étudions avant de concevoir, pour éclairer vos décisions et les confronter au business plan. Nous représentons ensuite le maître d’ouvrage : planning, budget, reporting et interfaces preneur / bailleur, jusqu’à la préparation à l’exploitation. Un actif se valorise quand ses dimensions financière, technique et opérationnelle sont pensées ensemble : c’est le sens de notre accompagnement, au sein du groupe ASGARD.",
    intro: {
      label: "Éclairer les décisions qui engagent la valeur d’un actif",
      lead: "Intervenir en amont, là où se prennent les décisions qui engagent la valeur d’un actif, puis représenter le maître d’ouvrage et sécuriser chaque étape, du premier audit à la mise en exploitation.",
    },
    sigles: "Audit · TDD · Faisabilité · AMO · Management de projet",
  },
  {
    slug: "maitrise-oeuvre",
    detail: {
      missionsTagline: "Architecture intérieure · Design · Direction de travaux",
      missionsTitle: "Nos missions de maîtrise d’œuvre",
      deliverablesTagline: "Tenir ce qui a été promis",
      deliverablesTitle: "Ce que nous vous remettons",
      intro: "De l’esquisse à la réception, nous concevons des lieux pensés pour être exploités, puis tenons ce qui a été promis sur le chantier. Nos missions sont mobilisables séparément ou en continuité, avec un directeur de projet identifié et des livrables remis à chaque étape.",
    },
    image: "/images/missions-conception.webp",
    n: "02",
    title: "Maîtrise d’œuvre conception & exécution",
    lead: "Donner une identité aux lieux, traduire les usages en espaces, puis tenir ce qui a été promis : délais, budget, qualité.",
    bullets: [
      "Conception : Programmation, space planning, esquisse, APS et APD : nous traduisons les usages en espaces.",
      "FF&E et mobilier : Mobilier made in France ou Europe, réemploi et sur-mesure, avec des artisans locaux.",
      "Consultation : Achats à livre ouvert et suivi budgétaire, pour une maîtrise totale du budget.",
      "Exécution : Direction de l’exécution des travaux et OPC, avec un directeur de projet identifié et un suivi chaque semaine.",
      "Réception : Réception, levée des réserves et garantie de parfait achèvement : tenir délais, budget et qualité.",
    ],
    deliverables: [
      "Conception : Dossiers APS et APD.",
      "Consultation : DCE et achats à livre ouvert.",
      "Réception : DOE remis en fin de chantier.",
    ],
    deliverablesText: "Dossiers APS et APD, DCE pour des achats à livre ouvert, puis DOE remis en fin de chantier.",
    homeTitle: "Maîtrise D’œuvre",
    homeTags: "Architecture intérieure • Direction de travaux • Réception",
    homeText: "De la programmation et du space planning à l’esquisse, l’APS et l’APD, chaque décision de conception part de ceux qui vivront les lieux. Nous consultons les entreprises et gérons les achats à livre ouvert, avec une maîtrise totale du budget. Sur le chantier, un directeur de projet identifié assure la direction de l’exécution des travaux et l’OPC, avec un suivi chaque semaine ; aucun travail supplémentaire n’est engagé sans validation écrite. Nous menons le projet jusqu’à la réception, la levée des réserves et la garantie de parfait achèvement.",
    intro: {
      label: "Des lieux pensés pour ceux qui les vivront",
      lead: "Donner une identité aux lieux et traduire les usages en espaces, puis tenir ce qui a été promis : délais, budget, qualité. Les décisions prises en amont sont celles que nous savons tenir sur le chantier, puis dans l’exploitation.",
    },
    sigles: "ESQ · APS · APD · FF&E · DET · AOR",
  },
  {
    slug: "contractant-general",
    detail: {
      missionsTagline: "Un contrat unique, prix et délais engagés",
      missionsTitle: "Nos missions de contractant général",
      deliverablesTagline: "Un interlocuteur unique",
      deliverablesTitle: "Ce que nous vous remettons",
      intro: "Un seul contrat, un seul interlocuteur : conception, travaux et FF&E sont réunis, avec des prix et des délais engagés. Voici ce que recouvre notre mission de contractant général, et ce que nous vous remettons jusqu’à la livraison clés en main.",
    },
    image: "/images/missions-contractant.webp",
    n: "03",
    title: "Contractant général",
    lead: "Un interlocuteur unique, de la conception à la livraison clés en main.",
    bullets: [
      "Un seul contrat : Conception et réalisation réunies dans un contrat unique, de la conception jusqu’au FF&E.",
      "Engagement : Prix et délais engagés, sur le budget, le planning et le niveau de prestation.",
      "Pilotage : Entreprises et achats, mobilier et équipements compris. Aucun avenant sans validation écrite du client.",
      "Livraison clés en main : Réception et levée des réserves, avec un interlocuteur unique jusqu’à l’exploitation.",
    ],
    deliverables: [
      "Engagements : Budget, programme et planning.",
      "Livraison : Clé en main, mobilier compris.",
    ],
    deliverablesText: "Un budget, un programme et un planning engagés, pour un projet livré clé en main, mobilier compris.",
    homeTitle: "Contractant Général",
    homeTags: "Conception • Travaux • Livraison",
    homeText: "Conception et réalisation sont réunies dans un seul contrat, avec un engagement sur le budget, le planning et le niveau de prestation. Nous pilotons les entreprises et les achats, mobilier et équipements compris, avec un directeur de projet identifié et un suivi chaque semaine. Aucun avenant n’est engagé sans validation écrite du client. De la première esquisse à la livraison clés en main, la continuité est notre différence : les décisions prises en amont sont celles que nous savons tenir sur le chantier, puis dans l’exploitation.",
    intro: {
      label: "Un seul contrat, de la conception à la livraison",
      lead: "Un interlocuteur unique et un contrat unique, prix et délais engagés, de la conception jusqu’au FF&E : nous pilotons les entreprises et les achats jusqu’à la livraison clés en main.",
    },
    sigles: "Conception · Travaux · FF&E · Livraison",
  },
  {
    slug: "mobilier",
    detail: {
      missionsTagline: "Conception · Budget · Installation",
      missionsTitle: "Nos missions mobilier et FF&E",
      deliverablesTagline: "Le savoir-faire artisanal",
      deliverablesTitle: "Ce que nous vous remettons",
      intro: "Intégré dès l’amont, le mobilier est arbitré globalement : esthétique, usages, budget, délais, RSE. Une mission flexible, de quelques jours à la mission complète, de la prescription à l’installation.",
    },
    image: "/images/missions-mobilier.webp",
    n: "04",
    title: "Mobilier et FF&E",
    lead: "Prolonger le concept architectural par le mobilier, de la sélection à l’installation, avec la même exigence que le reste du projet.",
    bullets: [
      "Conception : Recherche, storytelling, faisabilité et prescription mobilier, dans la continuité du concept architectural.",
      "Budget : Offre à coûts optimisés, budget et monitoring à chaque phase du projet.",
      "Consultations : Consultation des fournisseurs, analyse des offres et achats à livre ouvert.",
      "Exécution : Coordination, suivi des commandes et de l’installation, puis service après-vente.",
    ],
    deliverables: [
      "Conception : Cahier de prescription.",
      "Budget : Budget FF&E suivi à chaque phase.",
      "Consultations : Analyse des offres fournisseurs.",
      "Exécution : Planning de livraison et d’installation.",
    ],
    deliverablesText: "Cahier de prescription, budget FF&E suivi, analyse des offres, planning de livraison et d’installation.",
    homeTitle: "Mobilier & FF&E",
    homeTags: "Conception • Budget • Installation",
    homeText: "De la recherche et du storytelling à la prescription, nous concevons le mobilier dans la continuité du projet architectural. Nous construisons une offre à coûts optimisés et suivons le budget à chaque phase, consultons les fournisseurs, analysons les offres et gérons les achats à livre ouvert. Mobilier made in France ou Europe, réemploi, sur-mesure, artisans locaux : chaque choix est arbitré entre esthétique, usages, budget, délais et RSE. Une mission flexible, de quelques jours à la mission complète, jusqu’à la coordination de l’installation et au SAV.",
    intro: {
      label: "Le mobilier, dans la continuité du projet",
      lead: "Prolonger le concept architectural par le mobilier, de la sélection à l’installation, avec la même exigence que le reste du projet. Intégré dès l’amont, le mobilier est arbitré globalement.",
    },
    sigles: "Prescription · Budget · Achats · Installation",
  },
];

// Couleurs des missions (fond / texte), dans l'ordre du tableau : cartes de l'accueil et en-têtes des pages missions.
export const missionColors = [
  { bg: "#66371B", fg: "#FAF6ED" }, // brun — Conseil & Pilotage
  { bg: "#96461F", fg: "#FAF6ED" }, // rouille — Maîtrise D’œuvre
  { bg: "#C1A46F", fg: "#1C1A18" }, // ocre — Contractant Général
  { bg: "#7A7D54", fg: "#FAF6ED" }, // olive — Mobilier & FF&E
];

// Méthode « De l'audit à la mise en exploitation » (plaquette V5, p. 13) : carrousel « Notre processus » des pages missions.
// « \n » dans deliverable = retour à la ligne voulu (sous-titre sur 2 lignes dans les cartes).
export const processPhases = [
  { n: "01", label: "Phase 1", title: "Audit technique", text: "État des lieux, structure, CVC, accessibilité, incendie.", deliverable: "Rapport\nd’audit" },
  { n: "02", label: "Phase 2", title: "Programme", text: "Besoins, usages, effectifs, typologies d’espaces.", deliverable: "Programme\nfonctionnel" },
  { n: "03", label: "Phase 3", title: "Faisabilité", text: "Plans, vues 3D, étude capacitaire, budget travaux par ratios.", deliverable: "Dossier de\nfaisabilité" },
  { n: "04", label: "Phase 4", title: "Réalisation", text: "Conception, travaux, réception, exploitation.", deliverable: "Dossier des ouvrages\nexécutés" },
];

// « Quatre façons de créer de la valeur » (plaquette V5, p. 15, « Méthode et usages : investisseurs et
// propriétaires »), textes repris tels quels. Page À propos.
export const valueWays = [
  { title: "Décider", text: "Due diligence, audit, scénarios d’usage chiffrés, confrontés au business plan." },
  { title: "Transformer", text: "Conception, travaux et FF&E, en maîtrise d’œuvre ou en contractant général." },
  { title: "Attendre", text: "Occupation temporaire pour les actifs en attente de travaux ou d’autorisations." },
  { title: "Déléguer", text: "Contrat de management : vous gardez l’actif, JÖRO le transforme et l’exploite." },
];
