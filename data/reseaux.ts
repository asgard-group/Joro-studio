// Réseaux sociaux de JÖRO Studio et publications affichées sur la page Actualités (cartes de la grille).
// Relevé le 02.12.2026 sur les pages publiques des comptes. Visuels (1re image de chaque publication, couverture des
// tableaux Pinterest) téléchargés le même jour dans /public/images/actualites/.

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/company/joro-studio/",
  instagram: "https://www.instagram.com/joro_studio/",
  pinterest: "https://fr.pinterest.com/joro_studio/",
};

export type Network = "instagram" | "linkedin" | "pinterest";

export interface SocialPost {
  network: Network;
  /** Date de publication (AAAA-MM-JJ) ; absente pour les tableaux Pinterest. */
  date?: string;
  /** Pinterest : nom du tableau. */
  board?: string;
  href: string;
  image?: string;
}

const ig = (type: "p" | "reel", code: string, date: string): SocialPost => ({ network: "instagram", date, href: `https://www.instagram.com/${type}/${code}/`, image: `/images/actualites/ig-${code}.webp` });
// Date LinkedIn : déduite de l’identifiant du post (horodatage intégré).
const li = (id: string, date: string): SocialPost => ({ network: "linkedin", date, href: `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`, image: `/images/actualites/li-${id}.webp` });
const pin = (slug: string, board: string): SocialPost => ({ network: "pinterest", board, href: `https://fr.pinterest.com/joro_studio/${slug}/`, image: `/images/actualites/pin-${slug}.webp` });

export const socialPosts: SocialPost[] = [
  ig("reel", "DgX6OnABJB3", "2026-11-30"),
  ig("p", "DgNmap7jUYC", "2026-11-26"),
  ig("p", "DgHQPEJjfhc", "2026-11-23"),
  ig("p", "DgFQjZLjSiL", "2026-11-23"),
  ig("p", "Df4Gxv5qg8m", "2026-11-18"),
  ig("p", "Dfr11LVCnr0", "2026-11-13"),
  li("7521162957519523840", "2026-10-28"),
  li("7513501609201410049", "2026-10-07"),
  li("7484876194891427841", "2026-07-20"),
  li("7483864012481433600", "2026-07-17"),
  li("7471473237521170432", "2026-06-13"),
  pin("tournelles", "Tournelles"),
  pin("22-montmorency", "22 Montmorency"),
  pin("30-marceau", "30 Marceau"),
  pin("1-saint-georges", "1 Saint-Georges"),
];
