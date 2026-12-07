// Actualités de la page d'accueil (section « Dernières actualités »).
// `href` interne (/actualites/<slug>) = page d'article (gabarit) ; `external` = lien externe (ex. LinkedIn), nouvel onglet.
export interface Actualite {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  href: string;
  external?: boolean;
  /** Vignette affichée au survol de la ligne (accueil). */
  image?: string;
}

export const LINKEDIN_URL = "https://www.linkedin.com/company/joro-studio";

// Dernières publications LinkedIn de JÖRO Studio (relevées le 02.12.2026 ; titres et premières phrases tirés des posts).
const li = (id: string) => `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`;

export const actualites: Actualite[] = [
  {
    slug: "taitbout",
    title: "AMO — 54 rue Taitbout, Paris 9",
    excerpt: "Restructuration de 1 450 m² de bureaux dans un immeuble bourgeois du XIXe siècle.",
    date: "28.10.26",
    href: li("7521162957519523840"),
    image: "/images/actualites/li-7521162957519523840.webp",
    external: true,
  },
  {
    slug: "opera",
    title: "5 avenue de l’Opéra, Paris 1er",
    excerpt: "Trois espaces de bureaux exploités par JÖRO en attendant la restructuration de l’immeuble.",
    date: "07.10.26",
    href: li("7513501609201410049"),
    image: "/images/actualites/li-7513501609201410049.webp",
    external: true,
  },
  {
    slug: "alexandrie",
    title: "Projet Alexandrie",
    excerpt: "1 300 m² de bureaux transformés en espaces de travail opérés et flexibles.",
    date: "20.07.26",
    href: li("7484876194891427841"),
    image: "/images/actualites/li-7484876194891427841.webp",
    external: true,
  },
  {
    slug: "saint-georges",
    title: "Projet Saint-Georges",
    excerpt: "Conception et transformation d’un espace au 1 rue Saint-Georges, Paris 9, pour Taster.",
    date: "17.07.26",
    href: li("7483864012481433600"),
    image: "/images/actualites/li-7483864012481433600.webp",
    external: true,
  },
  {
    slug: "clotilde-canon",
    title: "Arrivée de Clotilde Canon",
    excerpt: "Nous sommes heureux d’accueillir Clotilde Canon au sein de Jöro Studio.",
    date: "13.06.26",
    href: li("7471473237521170432"),
    image: "/images/actualites/li-7471473237521170432.webp",
    external: true,
  },
];
