// Comportements partagés repris du main.js de la référence.

/** Images `[data-imageanimate]` : la classe `in` (découpe + dézoom en CSS) est posée par lot, 150 ms d'écart. */
export function observeImageAnimate(root: ParentNode, selector = "[data-imageanimate]") {
  const io = new IntersectionObserver(
    (es, o) =>
      es.forEach((e, i) => {
        if (!e.isIntersecting) return;
        setTimeout(() => e.target.classList.add("in"), i * 150);
        o.unobserve(e.target);
      }),
    { threshold: 0 },
  );
  root.querySelectorAll(selector).forEach((el) => io.observe(el));
  return () => io.disconnect();
}

/** Petites cartes « collantes » (≥ 998 px) : calées à 15 % du bas de l'écran pendant que la grande image défile.
    Remis en déc. 2026 (page Réalisations) après avoir été retiré. */
export function makeSticky(root: ParentNode, wrapSel: string, itemSel: string) {
  const update = () =>
    root.querySelectorAll<HTMLElement>(wrapSel).forEach((w) => {
      const cs = Array.from(w.querySelectorAll<HTMLElement>(itemSel)).filter((c) => !c.hidden);
      cs.forEach((c) => (c.style.height = ""));
      if (!cs.length || window.innerWidth < 998) return w.style.removeProperty("--sticky-offset");
      const h = Math.min(...cs.map((c) => c.offsetHeight));
      cs.forEach((c) => (c.style.height = `${h}px`));
      w.style.setProperty("--sticky-offset", `${window.innerHeight - h - window.innerHeight * 0.15}px`);
    });
  update();
  window.addEventListener("resize", update);
  window.addEventListener("load", update);
  return {
    update,
    cleanup: () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("load", update);
    },
  };
}
