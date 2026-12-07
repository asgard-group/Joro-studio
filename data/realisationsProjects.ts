export interface RealisationProject {
  id: string;
  title: string;
  description?: string;
  /** Typologie d'actif (filtre). À compléter pour les projets ajoutés depuis la plaquette V5. */
  tagLeft?: string;
  tagRight?: string;
  /** Arrondissement (à compléter quand il est confirmé). */
  location?: string;
  /** Surface (à compléter quand elle est confirmée). */
  surface?: string;
  /** Mission Jöro Studio sur le projet (à compléter). */
  mission?: string;
  accentColor?: string;
  /** Photo ; sans photo, un bloc gris est affiché. */
  image?: string;
  /** Cadrage de la photo (object-position), ex. "50% 100%" pour caler sur le bas. */
  imagePosition?: string;
  /** Zoom de la photo (ex. 1.2), optionnel. */
  imageZoom?: number;
  /** Photos supplémentaires affichées dans la fiche projet (/realisations/[id]). */
  gallery?: string[];
}

export const realisationsProjects: RealisationProject[] = [
  {
    id: "joro-house",
    title: "Jöro House",
    surface: "750 m²",
    mission: "Contractant général",
    description:
      "Un ancien bâtiment devenu tiers-lieu, pensé comme un appartement parisien. Il vit à différents moments de la journée, pour des publics différents, avec une identité cohérente : 470 m² de bureaux (jusqu’à 35 postes), 200 m² d’événementiel (jusqu’à 70 personnes debout) et 80 m² de coffee shop (jusqu’à 40 personnes).",
    tagLeft: "Tiers-Lieux",
    tagRight: "Bureaux, Events & Coffee-Shop",
    location: "Paris 9",
    accentColor: "#96461F",
    image: "/images/realisations/joro-house-facade.webp",
    gallery: ["/images/joro-house.webp"], // façade (plaquette), déc. 2026 — avant : /images/joro-house.webp
  },
  {
    id: "tournelles",
    title: "Tournelles",
    description:
      "Au 52 rue des Tournelles, Joro Studio réinterprète un ancien volume industriel en un lieu événementiel contemporain. La verrière monumentale, les structures métalliques d'origine et les matériaux chaleureux composent un espace lumineux, épuré et entièrement modulable. Pensé pour accueillir conférences, lancements, expositions ou réceptions, le lieu offre une expérience à la fois élégante et polyvalente.",
    tagLeft: "Lieu Événementiel",
    tagRight: "Espace Modulable",
    location: "Paris 3",
    accentColor: "#A97F4F",
    image: "/images/tournelle.webp",
  },
  // 78 Taitbout (plaquette p. 14, « Hospitality ») : la description, les étiquettes et la photo étaient rangées sous
  // « 54 Taitbout » ; séparés en déc. 2026 d'après la plaquette. Surface et mission non indiquées dans la plaquette.
  {
    id: "taitbout",
    title: "78 Taitbout",
    description:
      "La surface, initialement aménagée en plateau de bureaux, a été transformée en quatre appartements : trois studios de 35 m² et un trois-pièces de 68 m². Des agencements sur-mesure optimisent chaque espace pour offrir des lieux de vie fonctionnels et confortables. Le mobilier, soigneusement sélectionné, reflète une démarche responsable et répond aux attentes d'une clientèle attentive à la qualité.",
    tagLeft: "Habitat",
    tagRight: "Appartements Meublés",
    location: "Paris 9",
    accentColor: "#7A7D54",
    image: "/images/taitbout.webp",
  },
  {
    id: "rougemont",
    title: "8 Rougemont",
    location: "Paris 9",
    surface: "109 m²",
    mission: "Contractant général",
    description:
      "Au 8 rue de Rougemont, Jöro Studio signe un espace de bureaux contemporain, lumineux et accueillant. L'aménagement associe transparence,",
    tagLeft: "Espaces de Travail",
    tagRight: "Bureaux",
    accentColor: "#C1A46F",
    image: "/images/rougemont.webp",
    imagePosition: "50% 100%", // cadrée en bas ; salon, remis en photo principale (déc. 2026)
    gallery: ["/images/realisations/8-rougemont.webp"], // open space (plaquette)
  },
  {
    id: "oberkampf-2",
    title: "104 Oberkampf",
    location: "Paris 11",
    surface: "150 m²",
    mission: "MOE",
    description:
      "Situé au coeur de la Cité du Figuier, ce projet a été pensé pour offrir un espace de travail flexible et convivial, tout en respectant les principes de durabilité. Les bureaux, conçus par Jöro Studio, allient matériaux bruts et design fonctionnel, créant un environnement à la fois moderne et inspirant. L'accent a été mis sur l'indépendance des espaces, tout en garantissant une atmosphère chaleureuse et collaborative.",
    tagLeft: "Espaces de Travail",
    tagRight: "Bureaux",
    accentColor: "#954F07",
    image: "/images/oberkampf.webp",
    // Photos de la fiche projet (déc. 2026), dans l'ordre des emplacements ; oberkampf-12.webp (sac en papier, version anglaise) non utilisée.
    gallery: ["/images/realisations/oberkampf/oberkampf-03.webp", "/images/realisations/oberkampf/oberkampf-02.webp", "/images/realisations/oberkampf/oberkampf-01.webp", "/images/realisations/oberkampf/oberkampf-04.webp", "/images/realisations/oberkampf/oberkampf-05.webp", "/images/realisations/oberkampf/oberkampf-06.webp", "/images/realisations/oberkampf/oberkampf-07.webp", "/images/realisations/oberkampf/oberkampf-08.webp", "/images/realisations/oberkampf/oberkampf-11.webp", "/images/realisations/oberkampf/oberkampf-10.webp", "/images/realisations/oberkampf/oberkampf-09.webp"],
  },
  // Projets de la plaquette V5 (p. 21 et 23) : surface et mission ; typologie à venir.
  // Photos (déc. 2026) : celles de la plaquette (dossier « Links »), en webp dans /images/realisations.
  // 71 Saint-Martin : visuel « Fabrique » (rendu 3D ?) repris de la plaquette. 30 Londres : façade « Vals sources Perles » (plaquette, déc. 2026).
  // 54 Taitbout (plaquette p. 21). Visuel : rendu 3D, crédit « 3D : Studio Vincent Eschalier » (à afficher si besoin).
  { id: "54-taitbout", title: "54 Taitbout", location: "Paris 9", surface: "1 427 m²", mission: "AMO, TCE & MOE – travaux preneurs", image: "/images/realisations/54-taitbout-facade.webp", imagePosition: "50% 30%", gallery: ["/images/realisations/54-taitbout/taitbout-01.webp", "/images/realisations/54-taitbout/taitbout-02.webp", "/images/realisations/54-taitbout/taitbout-03.webp", "/images/realisations/54-taitbout/taitbout-04.webp", "/images/realisations/54-taitbout/taitbout-05.webp", "/images/realisations/54-taitbout/taitbout-06.webp", "/images/realisations/54-taitbout/taitbout-07.webp", "/images/realisations/54-taitbout/taitbout-08.webp", "/images/realisations/54-taitbout/taitbout-09.webp", "/images/realisations/54-taitbout/taitbout-10.webp", "/images/realisations/54-taitbout/taitbout-11.webp"] } /* photos de la fiche projet (déc. 2026) ; avant : 54-taitbout.webp */, // façade (déc. 2026), cadrée vers le haut — avant : 54-taitbout.webp (cour)
  { id: "30-londres", title: "30 Londres", location: "Paris 9", surface: "1 100 m²", mission: "AMO", image: "/images/realisations/30-londres.webp" },
  { id: "71-saint-martin", title: "71 Saint-Martin", location: "Paris 10", surface: "1 988 m²", mission: "MOE", image: "/images/realisations/71-saint-martin.webp" },
  { id: "27-lucien-sampaix", title: "27 Lucien Sampaix", location: "Paris 10", surface: "1 580 m²", mission: "Contractant général", image: "/images/realisations/27-lucien-sampaix.webp" },
  { id: "8-percier", title: "8 Percier", location: "Paris 8", surface: "1 500 m²", mission: "Contractant général", image: "/images/realisations/8-percier.webp" },
  { id: "30-marceau", title: "30 Marceau", location: "Paris 8", surface: "277 m²", mission: "Contractant général", image: "/images/realisations/30-marceau.webp" },
  { id: "taster", title: "Taster", location: "Paris 9", surface: "500 m²", mission: "APS, APD, DCE & travaux", image: "/images/realisations/taster.webp" },
  { id: "25-mail", title: "25 Mail", location: "Paris 2", surface: "337 m²", mission: "Contractant général", image: "/images/realisations/25-mail.webp" },
  { id: "elzevir", title: "Elzevir", location: "Paris 10", surface: "210 m²", mission: "Contractant général", image: "/images/realisations/elzevir.webp" },
  { id: "162-haussmann", title: "162 Haussmann", location: "Paris 8", surface: "225 m²", mission: "MOE", image: "/images/realisations/162-haussmann.webp" },
  { id: "lempire", title: "Lempire", location: "Paris 8", surface: "300 m²", mission: "Contractant général", image: "/images/realisations/lempire.webp" },
];

// Usages (déc. 2026) : noms des filtres de l'accueil et de la page Réalisations ; le filtre reste basé sur tagLeft
// (libellé des fiches inchangé). Correspondance avec les typologies des fiches (tagLeft) — À FAIRE VALIDER. « Hôtellerie »
// retiré (aucun projet, déc. 2026).
export const usages: { label: string; tag?: string }[] = [
  { label: "Bureaux", tag: "Espaces de Travail" },
  { label: "Événementiel", tag: "Lieu Événementiel" },
  { label: "Résidentiel", tag: "Habitat" },
  { label: "Lieux hybrides", tag: "Tiers-Lieux" },
];
