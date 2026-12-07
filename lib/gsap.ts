import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// GSAP + ScrollTrigger, enregistrés une seule fois côté navigateur.
if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export const DESKTOP = "(min-width: 768px) and (pointer: fine)";
export const MOBILE = "(max-width: 767px), (pointer: coarse) and (hover: none)";

export { gsap, ScrollTrigger };
