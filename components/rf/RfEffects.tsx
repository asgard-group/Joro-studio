"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { scrollToY } from "@/lib/smooth";
import { makeSticky, observeImageAnimate } from "@/lib/reveal";

// Comportements des pages intérieures, portés du main.js de la référence (GSAP + ScrollTrigger) :
// apparitions des images, en-têtes (entrée + parallaxe), bouton « descendre »,
// collections (entrée en cascade, filtres avec sortie puis entrée), carrousel à glisser et bulle « Glisser ».
export default function RfEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".rf");
    if (!root) return;
    const $ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = root) => r.querySelector<T>(s);
    const $$ = <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = root) => Array.from(r.querySelectorAll<T>(s));
    const cleanups: (() => void)[] = [];
    const on = (t: EventTarget, type: string, fn: EventListener, opt?: AddEventListenerOptions) => {
      t.addEventListener(type, fn, opt);
      cleanups.push(() => t.removeEventListener(type, fn, opt));
    };

    cleanups.push(observeImageAnimate(root));
    // Petites cartes des compositions de projets : collantes pendant que la grande défile (remis en déc. 2026).
    const sticky = makeSticky(root, ".blockProjects__small", ".imageCard");
    cleanups.push(sticky.cleanup);

    const ctx = gsap.context(() => {
      // En-tête des pages missions : le titre se défloute, puis le sous-titre, le label, les volets et le bouton.
      const hm = $(".headerMarkets");
      if (hm) {
        const title = $(".headerMarkets__title");
        const sub = $(".headerMarkets__subtitle");
        const label = $(".headerMarkets__label");
        const items = $$(".subPages li", hm);
        const b = $(".headerMarkets__button");
        gsap.set(title, { filter: "blur(10px)", opacity: 0, y: 10 });
        gsap.set(b, { y: 5 });
        if (items.length) gsap.set(items, { opacity: 0, y: 5 });
        const tl = gsap.timeline();
        tl.to(title, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, delay: 0.5 })
          .to(sub, { opacity: 1, y: 0, duration: 0.3 }, "-=0.4")
          .to(label, { opacity: 1, y: 0, duration: 0.3 }, "-=0.4");
        if (items.length) tl.to(items, { opacity: 1, y: 0, duration: 0.2, stagger: 0.1 }, "-=0.2");
        tl.to(b, { opacity: 1, y: 0, duration: 0.3 }, "-=0.4");
        // Au défilement : l'image remonte de 10 % et son voile sombre se dissipe.
        gsap
          .timeline({ scrollTrigger: { trigger: document.body, start: "top top", end: () => "+=" + window.innerHeight * 1.2, scrub: true } })
          .to(".headerMarkets__image .ph", { yPercent: -10, ease: "none", duration: 1 })
          .to(".headerMarkets__overlay", { opacity: 0, duration: 0.5 }, "<");
      }
      const hp = $(".headerPortfolio");
      if (hp) {
        gsap
          .timeline({ scrollTrigger: { trigger: hp, start: "top top", end: "bottom top", scrub: true } })
          .to(".headerPortfolio__image .ph", { yPercent: -10, ease: "none", duration: 1 });
      }
      // Fiche projet (modèle « projet-2.html ») : l'image dézoome lentement, titre et accroche se défloutent, parallaxe au défilement.
      const hj = $(".headerProject");
      if (hj) {
        const img = $(".headerProject__image", hj);
        const blur = $$(".headerProject__title h1, .headerProject__excerpt", hj);
        const fade = $$(".headerProject__back, .headerProject__location, .headerProject__market", hj);
        gsap.set(blur, { filter: "blur(10px)", opacity: 0, y: 10 });
        gsap.set(img, { scale: 1.15 });
        gsap.set(fade, { opacity: 0 });
        gsap
          .timeline({ delay: 0.3 })
          .to(img, { scale: 1, duration: 5, ease: "power2.out" })
          .to(blur, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.8, stagger: 0.1 }, 0.4)
          .to(fade, { opacity: 1, duration: 0.5, stagger: 0.1 }, 0.8);
        gsap.timeline({ scrollTrigger: { trigger: hj, start: "top top", end: "bottom top", scrub: true } }).to(img, { yPercent: -10, ease: "none", duration: 1 });
      }

      // Collections : entrée des cartes, filtres (sortie, puis entrée en cascade).
      $$("[data-filter-scope]").forEach((scope) => {
        const buttons = $$("[data-filter]", scope);
        const items = $$("[data-cat]", scope);
        const animated = scope.classList.contains("collection") || scope.classList.contains("team");
        const visible = () => items.filter((c) => !c.hidden);
        const enter = () =>
          gsap.fromTo(visible(), { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.03, overwrite: true, onComplete: () => ScrollTrigger.refresh() });
        // Page Réalisations (.collection--static, déc. 2026) : pas d'apparition au scroll ; les filtres gardent leur transition.
        if (animated && !scope.classList.contains("collection--static")) ScrollTrigger.create({ trigger: scope, start: "top 90%", once: true, onEnter: enter });
        buttons.forEach((f) =>
          on(f, "click", () => {
            const hasAll = buttons.some((b) => b.dataset.filter === "all");
            let key = f.dataset.filter ?? "all";
            if (!hasAll && f.getAttribute("aria-pressed") === "true") key = "all";
            buttons.forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.filter === key)));
            const apply = () => {
              items.forEach((c) => (c.hidden = key !== "all" && !(c.dataset.cat ?? "").split(" ").includes(key)));
            };
            if (!animated) {
              apply();
              sticky.update();
              ScrollTrigger.refresh();
              return;
            }
            gsap.to(visible(), {
              y: 10,
              opacity: 0,
              duration: 0.25,
              stagger: 0.02,
              overwrite: true,
              onComplete: () => {
                apply();
                sticky.update();
                enter();
              },
            });
          }),
        );
        // Arrivée depuis les filtres de l'accueil (/realisations?filtre=…, déc. 2026) : page déjà filtrée.
        const wanted = new URLSearchParams(window.location.search).get("filtre");
        if (wanted) buttons.find((b) => b.dataset.filter === wanted)?.click();
      });

      // « Notre processus » (référence « site 4 ») : ≥ 992 px, la section s'épingle et les cartes défilent à
      // l'horizontale (distance × 1,5) ; la liste des phases s'efface dès le départ, le grand titre à 20 % du parcours.
      $$(".processSlider").forEach((sec) => {
        const track = $(".processSlider__track", sec);
        const pnav = $(".processSlider__nav", sec);
        const list = $(".processSlider__listWrapper", sec);
        const title = $(".processSlider__title", sec);
        if (!track || !pnav || !list || !title) return;
        const mm = gsap.matchMedia();
        mm.add("(min-width: 992px)", () => {
          let a = -1;
          let b = -1;
          gsap
            .timeline({
              scrollTrigger: {
                trigger: pnav,
                pin: sec,
                pinSpacing: true,
                anticipatePin: 1,
                scrub: 1,
                invalidateOnRefresh: true,
                start: () => "top " + Math.max(window.innerHeight - pnav.offsetHeight - 100, 5) + "px",
                end: () => "+=" + (track.scrollWidth - pnav.offsetWidth) * 1.5,
                onUpdate: (st) => {
                  const l = st.progress <= 0 ? 1 : 0;
                  const t = st.progress < 0.2 ? 1 : 0;
                  if (l !== a) {
                    list.style.opacity = String(l);
                    a = l;
                  }
                  if (t !== b) {
                    title.style.opacity = String(t);
                    b = t;
                  }
                },
              },
            })
            .to(track, { x: () => -(track.scrollWidth - pnav.offsetWidth), ease: "none", duration: 2 });
          return () => gsap.set([track, list, title], { clearProps: "all" });
        });
        cleanups.push(() => mm.revert());
        $$(".processSlider__buttons button", sec).forEach((bt) =>
          on(bt, "click", () => {
            const card = $(".cardItem", sec);
            pnav.scrollBy({ left: ((card?.offsetWidth ?? 300) + 10) * Number(bt.dataset.dir), behavior: "smooth" });
          }),
        );
      });

      // Carrousel : glisser ; la piste rattrape la position en 1 s (power3.out).
      $$(".imageSlider").forEach((slider) => {
        const track = $(".imageSlider__track", slider);
        if (!track) return;
        const slides = $$(".imageSlider__slide", track);
        let x = 0;
        let sx = 0;
        let start = 0;
        let down = false;
        const min = () => {
          const l = slides[slides.length - 1];
          return Math.min(0, track.offsetWidth - (l.offsetLeft + l.offsetWidth));
        };
        const go = (v: number) => {
          x = gsap.utils.clamp(min(), 0, v);
          gsap.to(track, { x, duration: 1, ease: "power3.out", overwrite: true });
        };
        on(track, "pointerdown", (e) => {
          const ev = e as PointerEvent;
          down = true;
          sx = ev.clientX;
          start = x;
          track.classList.add("drag");
          track.setPointerCapture(ev.pointerId);
        });
        on(track, "pointermove", (e) => {
          if (down) go(start + (e as PointerEvent).clientX - sx);
        });
        const up = () => {
          if (!down) return;
          down = false;
          track.classList.remove("drag");
          // Sous 1024 px : arrêt sur la diapositive la plus proche.
          if (window.innerWidth < 1024) {
            const near = slides.reduce((a, s) => (Math.abs(-s.offsetLeft - x) < Math.abs(-a.offsetLeft - x) ? s : a), slides[0]);
            go(-near.offsetLeft);
          }
        };
        on(track, "pointerup", up);
        on(track, "pointercancel", up);
        on(track, "dragstart", (e) => e.preventDefault());
        on(window, "resize", () => go(x));
      });
    }, root);

    // Bouton « descendre » : jusqu'à la fin de l'en-tête.
    $$("[data-scrollto]").forEach((b) =>
      on(b, "click", () => {
        const h = b.closest<HTMLElement>("[data-header]");
        if (h) scrollToY(h.getBoundingClientRect().top + window.scrollY + h.offsetHeight);
      }),
    );

    // Bulle « Glisser » qui suit la souris au-dessus du carrousel.
    const hosts = $$("[data-showblob]");
    // Bulle qui suit le curseur : souris uniquement (pointer: fine ajouté en déc. 2026).
    if (hosts.length && window.innerWidth >= 992 && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const bubble = document.createElement("div");
      bubble.className = "blob";
      root.appendChild(bubble);
      let mx = 0;
      let my = 0;
      let bx = 0;
      let by = 0;
      let active = false;
      let scrollT: ReturnType<typeof setTimeout> | undefined;
      on(window, "pointermove", (e) => {
        mx = (e as PointerEvent).clientX;
        my = (e as PointerEvent).clientY;
      }, { passive: true });
      const tick = () => {
        if (!active) return;
        bx += (mx - bx) * 0.12;
        by += (my - by) * 0.12;
        bubble.style.left = `${bx}px`;
        bubble.style.top = `${by}px`;
      };
      gsap.ticker.add(tick);
      hosts.forEach((h) => {
        on(h, "mouseenter", (e) => {
          active = true;
          bx = (e as MouseEvent).clientX;
          by = (e as MouseEvent).clientY;
          bubble.textContent = h.dataset.showblob ?? "";
          gsap.fromTo(bubble, { scale: 0 }, { scale: 1, duration: 0.3, ease: "power2.out", overwrite: true });
        });
        on(h, "mouseleave", () =>
          gsap.to(bubble, {
            scale: 0,
            duration: 0.3,
            ease: "power2.out",
            overwrite: true,
            onComplete: () => {
              active = false;
            },
          }),
        );
      });
      // La bulle se rétracte pendant le défilement.
      on(window, "scroll", () => {
        if (!active) return;
        gsap.to(bubble, { scale: 0.4, duration: 0.2, overwrite: true });
        clearTimeout(scrollT);
        scrollT = setTimeout(() => {
          if (active) gsap.to(bubble, { scale: 1, duration: 0.3, ease: "power2.out", overwrite: true });
        }, 250);
      }, { passive: true });
      cleanups.push(() => {
        gsap.ticker.remove(tick);
        clearTimeout(scrollT);
        bubble.parentNode?.removeChild(bubble);
      });
    }

    return () => {
      ctx.revert();
      cleanups.forEach((c) => c());
    };
  }, []);

  return null;
}
