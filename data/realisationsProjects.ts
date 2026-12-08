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
  /** Cadrage (object-position) d'une photo de la galerie, par chemin de photo, ex. { "/images/…webp": "50% 100%" }. */
  galleryPositions?: Record<string, string>;
  /** Masque la galerie de la fiche projet (projet sans photos pour l'instant) : sinon 11 blocs gris. */
  hideGallery?: boolean;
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
    image: "/images/realisations/joro-house/joro-house-02.webp", // couverture changée (8 déc. 2026, proposée par Claude) ; avant : /images/realisations/joro-house-facade.webp
    // Photos fournies le 7 déc. 2026, placées selon le format des emplacements (verticales en 2e et 5e position) ;
    // joro-house-11.webp (chaises face à l’écran, verticale) non utilisée. Avant : ["/images/joro-house.webp"].
    gallery: ["/images/realisations/joro-house/joro-house-02.webp", "/images/realisations/joro-house/joro-house-06.webp", "/images/realisations/joro-house/joro-house-01.webp", "/images/realisations/joro-house/joro-house-03.webp", "/images/realisations/joro-house/joro-house-04.webp", "/images/realisations/joro-house/joro-house-10.webp", "/images/realisations/joro-house/joro-house-08.webp", "/images/realisations/joro-house/joro-house-07.webp", "/images/realisations/joro-house/joro-house-09.webp", "/images/realisations/joro-house/joro-house-05.webp", "/images/realisations/joro-house/joro-house-12.webp"],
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
    image: "/images/realisations/tournelles/tournelles-06.webp", // couverture changée (8 déc. 2026) ; avant : /images/tournelle.webp
    // Photos de la fiche projet (déc. 2026), dans l'ordre fourni par l'utilisatrice (11 photos, 11 emplacements), 03 et 04 inversées, 09 et 11 inversées, 05 et 10 inversées.
    gallery: ["/images/realisations/tournelles/tournelles-01.webp", "/images/realisations/tournelles/tournelles-02.webp", "/images/realisations/tournelles/tournelles-04.webp", "/images/realisations/tournelles/tournelles-03.webp", "/images/realisations/tournelles/tournelles-10.webp", "/images/realisations/tournelles/tournelles-06.webp", "/images/realisations/tournelles/tournelles-07.webp", "/images/realisations/tournelles/tournelles-08.webp", "/images/realisations/tournelles/tournelles-11.webp", "/images/realisations/tournelles/tournelles-05.webp", "/images/realisations/tournelles/tournelles-09.webp"],
    galleryPositions: { "/images/realisations/tournelles/tournelles-11.webp": "50% 100%" }, // cadrée en bas (déc. 2026)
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
    image: "/images/realisations/78-taitbout/78-taitbout-04.webp", // couverture changée (8 déc. 2026) ; avant : /images/taitbout.webp
    // Photos de la fiche projet (déc. 2026), dans l'ordre fourni par l'utilisatrice : 10 photos pour 11 emplacements, la 01 est répétée ; 07 et 08 inversées ; 04 (séjour) placée en haut de page, 01 (salle de bain) aux emplacements 4 et 11 ; 03 (miroir) et 10 (cuisine) inversées.
    gallery: ["/images/realisations/78-taitbout/78-taitbout-04.webp", "/images/realisations/78-taitbout/78-taitbout-02.webp", "/images/realisations/78-taitbout/78-taitbout-10.webp", "/images/realisations/78-taitbout/78-taitbout-01.webp", "/images/realisations/78-taitbout/78-taitbout-05.webp", "/images/realisations/78-taitbout/78-taitbout-06.webp", "/images/realisations/78-taitbout/78-taitbout-08.webp", "/images/realisations/78-taitbout/78-taitbout-07.webp", "/images/realisations/78-taitbout/78-taitbout-09.webp", "/images/realisations/78-taitbout/78-taitbout-03.webp", "/images/realisations/78-taitbout/78-taitbout-01.webp"],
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
    imagePosition: "50% 100%", // cadrée en bas ; salon, photo principale (remise le 8 déc. 2026 après essai de rougemont-06 et -07)
    // Photos de la fiche projet (déc. 2026), dans l'ordre fourni par l'utilisatrice ; remplacent 8-rougemont.webp (open space,
    // plaquette, fichier gardé). La page n'a que 11 emplacements : rougemont-12 et rougemont-13 sont gardés mais non affichés.
    gallery: ["/images/realisations/rougemont/rougemont-01.webp", "/images/realisations/rougemont/rougemont-02.webp", "/images/realisations/rougemont/rougemont-03.webp", "/images/realisations/rougemont/rougemont-04.webp", "/images/realisations/rougemont/rougemont-05.webp", "/images/realisations/rougemont/rougemont-06.webp", "/images/realisations/rougemont/rougemont-07.webp", "/images/realisations/rougemont/rougemont-08.webp", "/images/realisations/rougemont/rougemont-09.webp", "/images/realisations/rougemont/rougemont-10.webp", "/images/realisations/rougemont/rougemont-11.webp"],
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
    image: "/images/realisations/oberkampf/oberkampf-06.webp", // couverture changée (8 déc. 2026) ; avant : /images/oberkampf.webp
    // Photos de la fiche projet (déc. 2026), dans l'ordre des emplacements ; oberkampf-12.webp (sac en papier, version anglaise) à la place de oberkampf-03 (salle de réunion), déc. 2026.
    gallery: ["/images/realisations/oberkampf/oberkampf-12.webp", "/images/realisations/oberkampf/oberkampf-cour.webp", "/images/realisations/oberkampf/oberkampf-bureaux.webp", "/images/realisations/oberkampf/oberkampf-04.webp", "/images/realisations/oberkampf/oberkampf-05.webp", "/images/realisations/oberkampf/oberkampf-06.webp", "/images/realisations/oberkampf/oberkampf-07.webp", "/images/realisations/oberkampf/oberkampf-08.webp", "/images/realisations/oberkampf/oberkampf-11.webp", "/images/realisations/oberkampf/oberkampf-10.webp", "/images/realisations/oberkampf/oberkampf-rue.webp"],
  },
  // Projets de la plaquette V5 (p. 21 et 23) : surface et mission ; typologie à venir.
  // Photos (déc. 2026) : celles de la plaquette (dossier « Links »), en webp dans /images/realisations.
  // 71 Saint-Martin : visuel « Fabrique » (rendu 3D ?) repris de la plaquette. 30 Londres : façade « Vals sources Perles » (plaquette, déc. 2026).
  // 54 Taitbout (plaquette p. 21). Visuel : rendu 3D, crédit « 3D : Studio Vincent Eschalier » (à afficher si besoin).
  { id: "54-taitbout", title: "54 Taitbout", location: "Paris 9", surface: "1 427 m²", mission: "AMO, TCE & MOE – travaux preneurs", image: "/images/realisations/54-taitbout-facade.webp", imagePosition: "50% 30%" /* façade remise le 8 déc. 2026 après essai de taitbout-05 (cour) et taitbout-04 (escalier) */, gallery: ["/images/realisations/54-taitbout/taitbout-01.webp", "/images/realisations/54-taitbout/taitbout-02.webp", "/images/realisations/54-taitbout/taitbout-03.webp", "/images/realisations/54-taitbout/taitbout-04.webp", "/images/realisations/54-taitbout/taitbout-05.webp", "/images/realisations/54-taitbout/taitbout-06.webp", "/images/realisations/54-taitbout/taitbout-07.webp", "/images/realisations/54-taitbout/taitbout-08.webp", "/images/realisations/54-taitbout/taitbout-09.webp", "/images/realisations/54-taitbout/taitbout-10.webp", "/images/realisations/54-taitbout/taitbout-11.webp"] } /* photos de la fiche projet (déc. 2026) ; avant : 54-taitbout.webp */, // façade (déc. 2026), cadrée vers le haut — avant : 54-taitbout.webp (cour)
  { id: "taster", title: "Taster", location: "Paris 9", surface: "500 m²", mission: "APS, APD, DCE & travaux", image: "/images/realisations/taster/taster-06.webp" /* couverture changée (8 déc. 2026) ; avant : taster.webp */, gallery: ["/images/realisations/taster/taster-01.webp", "/images/realisations/taster/taster-02.webp", "/images/realisations/taster/taster-01.webp", "/images/realisations/taster/taster-05.webp", "/images/realisations/taster/taster-04.webp", "/images/realisations/taster/taster-06.webp", "/images/realisations/taster/taster-07.webp", "/images/realisations/taster/taster-08.webp", "/images/realisations/taster/taster-09.webp", "/images/realisations/taster/taster-03.webp", "/images/realisations/taster/taster-11.webp"] /* photos de la fiche projet (déc. 2026), ordre fourni par l'utilisatrice, 04 et 05 inversées ; taster-03 (salle de réunion) mis aussi à la place de taster-10 (vue fenêtre et table), à la demande, taster-10 gardé mais non affiché ; dans le bandeau 3, taster-01 (fauteuils) à la place de taster-03 */ },
  { id: "71-saint-martin", title: "71 Saint-Martin", location: "Paris 10", surface: "1 988 m²", mission: "MOE", image: "/images/realisations/71-saint-martin.webp", gallery: ["/images/realisations/71-saint-martin/71-saint-martin-01.webp", "/images/realisations/71-saint-martin/71-saint-martin-02.webp", "/images/realisations/71-saint-martin/71-saint-martin-03.webp", "/images/realisations/71-saint-martin/71-saint-martin-04.webp", "/images/realisations/71-saint-martin/71-saint-martin-05.webp", "/images/realisations/71-saint-martin/71-saint-martin-06.webp", "/images/realisations/71-saint-martin/71-saint-martin-07.webp", "/images/realisations/71-saint-martin/71-saint-martin-08.webp", "/images/realisations/71-saint-martin/71-saint-martin-09.webp", "/images/realisations/71-saint-martin/71-saint-martin-10.webp", "/images/realisations/71-saint-martin/71-saint-martin-11.webp"] /* photos de la fiche projet (déc. 2026), ordre fourni par l'utilisatrice ; 71-saint-martin-12 (échafaudages de la cour, vue de face) gardé mais non affiché (11 emplacements) */ },
  { id: "27-lucien-sampaix", title: "27 Lucien Sampaix", location: "Paris 10", surface: "1 580 m²", mission: "Contractant général", image: "/images/realisations/27-lucien-sampaix.webp", gallery: ["/images/realisations/27-lucien-sampaix/27-lucien-sampaix-01.webp", "/images/realisations/27-lucien-sampaix/27-lucien-sampaix-02.webp", "/images/realisations/27-lucien-sampaix/27-lucien-sampaix-03.webp", "/images/realisations/27-lucien-sampaix/27-lucien-sampaix-04.webp", "/images/realisations/27-lucien-sampaix/27-lucien-sampaix-05.webp", "/images/realisations/27-lucien-sampaix/27-lucien-sampaix-06.webp", "/images/realisations/27-lucien-sampaix/27-lucien-sampaix-09.webp", "/images/realisations/27-lucien-sampaix/27-lucien-sampaix-07.webp", "/images/realisations/27-lucien-sampaix/27-lucien-sampaix-08.webp", "/images/realisations/27-lucien-sampaix/27-lucien-sampaix-10.webp", "/images/realisations/27-lucien-sampaix/27-lucien-sampaix-11.webp"] /* photos de la fiche projet (déc. 2026), ordre fourni par l'utilisatrice ; 27-lucien-sampaix-12 (chaise orange) gardé mais non affiché (11 emplacements) ; 07 et 09 inversées, puis 07 et 08 inversées */ },
  {
    id: "8-percier",
    title: "8 Percier",
    location: "Paris 8",
    surface: "1 500 m²",
    mission: "Contractant général",
    image: "/images/realisations/8-percier.webp",
    // Photos de la fiche projet (déc. 2026), dans l'ordre fourni par l'utilisatrice (11 photos, 11 emplacements), 05 et 06 inversées.
    gallery: ["/images/realisations/8-percier/8-percier-01.webp", "/images/realisations/8-percier/8-percier-02.webp", "/images/realisations/8-percier/8-percier-03.webp", "/images/realisations/8-percier/8-percier-04.webp", "/images/realisations/8-percier/8-percier-06.webp", "/images/realisations/8-percier/8-percier-05.webp", "/images/realisations/8-percier/8-percier-07.webp", "/images/realisations/8-percier/8-percier-08.webp", "/images/realisations/8-percier/8-percier-09.webp", "/images/realisations/8-percier/8-percier-10.webp", "/images/realisations/8-percier/8-percier-11.webp"],
  },
  {
    id: "30-marceau",
    title: "30 Marceau",
    location: "Paris 8",
    surface: "277 m²",
    mission: "Contractant général",
    image: "/images/realisations/30-marceau.webp",
    // Photos de la fiche projet (déc. 2026), dans l'ordre fourni par l'utilisatrice. La page n'a que 11 emplacements :
    // 30-marceau-12 (table d'appoint et canapé vus de dessus) à la place de 30-marceau-11 (fauteuil de bureau et bureau), gardé mais non affiché.
    gallery: ["/images/realisations/30-marceau/30-marceau-01.webp", "/images/realisations/30-marceau/30-marceau-02.webp", "/images/realisations/30-marceau/30-marceau-03.webp", "/images/realisations/30-marceau/30-marceau-04.webp", "/images/realisations/30-marceau/30-marceau-05.webp", "/images/realisations/30-marceau/30-marceau-06.webp", "/images/realisations/30-marceau/30-marceau-07.webp", "/images/realisations/30-marceau/30-marceau-08.webp", "/images/realisations/30-marceau/30-marceau-09.webp", "/images/realisations/30-marceau/30-marceau-10.webp", "/images/realisations/30-marceau/30-marceau-12.webp"],
  },
  { id: "30-londres", title: "30 Londres", location: "Paris 9", surface: "1 100 m²", mission: "AMO", image: "/images/realisations/30-londres.webp", hideGallery: true /* pas encore de photos (déc. 2026) */ },
  {
    id: "25-mail",
    title: "25 Mail",
    location: "Paris 2",
    surface: "337 m²",
    mission: "Contractant général",
    image: "/images/realisations/25-mail.webp",
    // Photos de la fiche projet (déc. 2026), dans l'ordre fourni par l'utilisatrice. La page n'a que 11 emplacements :
    // 25-mail-12 (salle de réunion orange) à la place de 25-mail-06 (gros plan table et ordinateur), gardé mais non affiché.
    gallery: ["/images/realisations/25-mail/25-mail-01.webp", "/images/realisations/25-mail/25-mail-02.webp", "/images/realisations/25-mail/25-mail-03.webp", "/images/realisations/25-mail/25-mail-04.webp", "/images/realisations/25-mail/25-mail-05.webp", "/images/realisations/25-mail/25-mail-12.webp", "/images/realisations/25-mail/25-mail-08.webp", "/images/realisations/25-mail/25-mail-07.webp", "/images/realisations/25-mail/25-mail-09.webp", "/images/realisations/25-mail/25-mail-10.webp", "/images/realisations/25-mail/25-mail-11.webp"],
  },
  {
    id: "elzevir",
    title: "Elzevir",
    location: "Paris 10",
    surface: "210 m²",
    mission: "Contractant général",
    image: "/images/realisations/elzevir.webp",
    // Photos de la fiche projet (déc. 2026), dans l'ordre fourni par l'utilisatrice. La page n'a que 11 emplacements :
    // elzevir-12.webp (toilettes) est gardé mais non affiché.
    gallery: ["/images/realisations/elzevir/elzevir-01.webp", "/images/realisations/elzevir/elzevir-02.webp", "/images/realisations/elzevir/elzevir-03.webp", "/images/realisations/elzevir/elzevir-04.webp", "/images/realisations/elzevir/elzevir-05.webp", "/images/realisations/elzevir/elzevir-06.webp", "/images/realisations/elzevir/elzevir-07.webp", "/images/realisations/elzevir/elzevir-08.webp", "/images/realisations/elzevir/elzevir-09.webp", "/images/realisations/elzevir/elzevir-10.webp", "/images/realisations/elzevir/elzevir-11.webp"],
  },
  {
    id: "162-haussmann",
    title: "162 Haussmann",
    location: "Paris 8",
    surface: "225 m²",
    mission: "MOE",
    image: "/images/realisations/162-haussmann.webp",
    // Photos de la fiche projet (déc. 2026), dans l'ordre fourni par l'utilisatrice. La page n'a que 11 emplacements :
    // 162-haussmann-12.webp (détail chaise et table) est gardé mais non affiché.
    gallery: ["/images/realisations/162-haussmann/162-haussmann-01.webp", "/images/realisations/162-haussmann/162-haussmann-02.webp", "/images/realisations/162-haussmann/162-haussmann-03.webp", "/images/realisations/162-haussmann/162-haussmann-04.webp", "/images/realisations/162-haussmann/162-haussmann-05.webp", "/images/realisations/162-haussmann/162-haussmann-06.webp", "/images/realisations/162-haussmann/162-haussmann-07.webp", "/images/realisations/162-haussmann/162-haussmann-08.webp", "/images/realisations/162-haussmann/162-haussmann-09.webp", "/images/realisations/162-haussmann/162-haussmann-10.webp", "/images/realisations/162-haussmann/162-haussmann-11.webp"],
  },
  {
    id: "lempire",
    title: "Lempire",
    location: "Paris 8",
    surface: "300 m²",
    mission: "Contractant général",
    image: "/images/realisations/lempire.webp",
    // Photos de la fiche projet (déc. 2026), dans l'ordre fourni par l'utilisatrice. lempire-12 (vue sur les toits) à la place de lempire-11 (lemlist), fichier gardé.
    gallery: ["/images/realisations/lempire/lempire-01.webp", "/images/realisations/lempire/lempire-02.webp", "/images/realisations/lempire/lempire-03.webp", "/images/realisations/lempire/lempire-04.webp", "/images/realisations/lempire/lempire-05.webp", "/images/realisations/lempire/lempire-06.webp", "/images/realisations/lempire/lempire-07.webp", "/images/realisations/lempire/lempire-08.webp", "/images/realisations/lempire/lempire-09.webp", "/images/realisations/lempire/lempire-10.webp", "/images/realisations/lempire/lempire-12.webp"],
  },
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
