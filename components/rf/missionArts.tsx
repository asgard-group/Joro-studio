import type { ReactNode } from "react";
import { processArts } from "@/components/rf/ProcessSlider";
import { valueArts } from "@/components/rf/valueArts";

// Pictos des cartes des pages missions. Jeu retenu (déc. 2026), 8 pictos seulement :
// - carrousel « Notre processus » (processArts) : grille et parcours, triangles imbriqués ;
// - « Quatre façons de créer de la valeur » (valueArts, page À propos) : grille au point entouré, éventail,
//   strates sur un axe, orbites ;
// - orbites sur un axe et dôme (ci-dessous).
// Clé : « slug de la mission:intitulé de la carte ». Chaque page n'utilise un picto qu'une fois.
const execution = (
  <svg viewBox="0 0 300 300" aria-hidden="true">
    <path d="M150 30 V270" strokeDasharray="4 7" />
    {[70, 130, 190, 250].map((y) => (
      <ellipse key={y} cx="150" cy={y} rx="100" ry="18" />
    ))}
    <circle cx="250" cy="70" r="7" />
    <circle cx="80" cy="143" r="7" />
    <circle cx="200" cy="207" r="7" />
    <circle cx="150" cy="268" r="9" fill="currentColor" />
  </svg>
);

// Dôme : des ellipses qui se lèvent, d'une ligne plate jusqu'au cercle (remplace les carrés en spirale).
export const dome = (
  <svg viewBox="0 0 300 300" aria-hidden="true">
    {[
      [246, 4],
      [231, 19],
      [216, 34],
      [196, 54],
      [171, 79],
    ].map(([cy, ry]) => (
      <ellipse key={cy} cx="150" cy={cy} rx="105" ry={ry} />
    ))}
    <circle cx="150" cy="145" r="105" />
  </svg>
);

const art = {
  dome,
  parcours: processArts[2],
  triangles: processArts[3],
  grille: valueArts[0],
  eventail: valueArts[1],
  strates: valueArts[2],
  orbites: valueArts[3],
  axe: execution,
};

export const missionArts: Record<string, ReactNode> = {
  "conseil:Due diligence technique": art.grille,
  "conseil:Audit de l’existant": art.axe,
  "conseil:Faisabilité": art.eventail,
  "conseil:Stratégie workplace": art.triangles,
  "conseil:Pilotage de projet": art.dome,
  "conseil:Préparation à l’exploitation": art.orbites,

  "maitrise-oeuvre:Conception": art.dome,
  "maitrise-oeuvre:FF&E et mobilier": art.orbites,
  "maitrise-oeuvre:Consultation": art.grille,
  "maitrise-oeuvre:Exécution": art.axe,
  "maitrise-oeuvre:Réception": art.eventail,

  "contractant-general:Un seul contrat": art.triangles,
  "contractant-general:Engagement": art.grille,
  "contractant-general:Pilotage": art.orbites,
  "contractant-general:Livraison clés en main": art.strates,

  "mobilier:Conception": art.triangles,
  "mobilier:Budget": art.strates,
  "mobilier:Consultations": art.eventail,
  "mobilier:Exécution": art.axe,
};

// Carte « Livrables » de toutes les pages missions : la grille de points et son parcours.
export const livrablesArt = art.parcours;
