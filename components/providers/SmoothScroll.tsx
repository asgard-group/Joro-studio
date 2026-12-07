"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis } from "@/lib/smooth";

// Défilement lissé (Lenis), cadencé par le ticker de GSAP et relié à ScrollTrigger, comme la référence.
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Au rechargement, on repart toujours du haut de la page (hero) et non de la position précédente.
    // Sans ancre dans l'URL uniquement : /#nos-missions garde son comportement.
    history.scrollRestoration = "manual";
    if (!window.location.hash) {
      window.scrollTo(0, 0);
      window.addEventListener("load", () => window.scrollTo(0, 0), { once: true });
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) gsap.globalTimeline.timeScale(50); // mouvement réduit : tout s'affiche quasi instantanément
    if (reduce) return;

    const lenis = new Lenis();
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    window.addEventListener("loader:done", refresh);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("load", refresh);
      window.removeEventListener("loader:done", refresh);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return <>{children}</>;
}
