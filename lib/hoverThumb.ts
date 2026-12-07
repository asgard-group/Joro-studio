import { gsap } from "@/lib/gsap";

// Vignette au survol des listes (référence « homepage ») : posée à 40 % de la largeur, elle suit le curseur à la
// verticale ; chaque ligne (.nw__item[data-image]) survolée fait glisser une nouvelle image par-dessus la précédente.
// Utilisée par « Dernières actualités » (News.tsx) et « Notre processus » (ProcessList.tsx). Renvoie le nettoyage.
export function initHoverThumb(section: HTMLElement | null, box: HTMLDivElement | null): (() => void) | undefined {
  const list = section?.querySelector<HTMLElement>(".nw__list");
  if (!section || !box || !list) return;
  // Souris uniquement (pointer: fine ajouté en déc. 2026 : pas de vignette sur écran tactile, même hybride).
  if (!window.matchMedia("(min-width: 991px) and (hover: hover) and (pointer: fine)").matches) return;
  const listeners: [EventTarget, string, EventListener][] = [];
  const on = (t: EventTarget, type: string, fn: EventListener) => {
    t.addEventListener(type, fn);
    listeners.push([t, type, fn]);
  };
  // Préchargement des vignettes pour qu'elles s'affichent dès le premier survol.
  list.querySelectorAll<HTMLElement>("[data-image]").forEach((r) => {
    const img = new Image();
    img.src = r.dataset.image!;
  });
  const ctx = gsap.context(() => {
    box.innerHTML = "";
    gsap.set(box, { yPercent: -50 });
    const yTo = gsap.quickTo(box, "y", { duration: 0.5, ease: "power4" });
    on(list, "mouseenter", () => {
      box.classList.add("on");
      gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: 0.2 });
    });
    on(list, "mouseleave", () =>
      gsap.to(box, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          box.classList.remove("on");
          box.innerHTML = "";
        },
      }),
    );
    on(list, "mousemove", (e) => yTo((e as MouseEvent).clientY - section.getBoundingClientRect().top + box.offsetHeight / 1.75));
    list.querySelectorAll(".nw__item").forEach((row) =>
      on(row, "mouseenter", () => {
        const d = document.createElement("div");
        const im = document.createElement("span");
        im.className = "nw__hoverImg";
        const src = (row as HTMLElement).dataset.image;
        if (src) im.style.backgroundImage = `url("${src}")`;
        d.appendChild(im);
        box.appendChild(d);
        gsap.to([d, im], { y: 0, yPercent: 0, duration: 0.6, ease: "expo.inOut" });
        if (box.children.length > 20) box.children[0].remove();
      }),
    );
  }, section);
  return () => {
    listeners.forEach(([t, type, fn]) => t.removeEventListener(type, fn));
    ctx.revert();
  };
}
