"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Hero d'après la maquette « Freight » : une seule vue plein écran, photo en fond sous un voile sombre,
// titre en bas à gauche, révélé ligne par ligne.

interface HeroProps {
  /** Lignes du titre (h1) : chaque ligne se révèle l'une après l'autre. */
  headingLines: readonly string[];
  image?: string;
  video?: string;
  scrollHint?: string;
}

const ARROW = "M11 4 6.9 8H4.5L8 4.8H0V3.2h8L4.5 0h2.4z";

export default function Hero({ headingLines, image, video, scrollHint }: HeroProps) {
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  // La vidéo peut être prête avant l'hydratation (l'événement canplay est alors déjà passé).
  useEffect(() => {
    if (videoRef.current && videoRef.current.readyState >= 3) setVideoReady(true);
  }, []);

  useEffect(() => {
    // Double rAF : laisse le navigateur peindre l'état initial (lignes masquées) avant la transition.
    let a = 0;
    let b = 0;
    const start = () => {
      a = requestAnimationFrame(() => {
        b = requestAnimationFrame(() => setReady(true));
      });
    };
    // Loader d'entrée actif : l'intro du hero attend la fin du loader (cf. Loader.tsx).
    const loaderActive = document.documentElement.classList.contains("loader-active");
    if (loaderActive) window.addEventListener("loader:done", start, { once: true });
    else start();
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
      window.removeEventListener("loader:done", start);
    };
  }, []);

  return (
    <section
      data-navbar-theme="dark"
      className={`relative h-[100svh] min-h-[620px] overflow-hidden bg-[#111] text-cream${ready ? " hero-ready" : ""}`}
    >
      <div className="absolute inset-0" aria-hidden="true">
        {/* Photo en repli : visible tant que la vidéo n'est pas prête (ou si la lecture automatique est bloquée). */}
        {image && <Image src={image} alt="" fill priority className="object-cover object-left min-[835px]:object-[100%_60%]" sizes="100vw" />}
        {video && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onCanPlay={() => setVideoReady(true)}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ opacity: videoReady ? 1 : 0, transition: "opacity 0.8s ease" }}
          >
            <source src={video} type={video.endsWith(".webm") ? "video/webm" : "video/mp4"} />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,14,12,0.25)] via-[rgba(10,14,12,0.2)] to-[rgba(10,14,12,0.7)]" />
      </div>

      <div className="hero-container relative z-10 flex h-full w-full items-end" style={{ paddingBottom: "32px" }}>
        <h1 className="hero-heading" aria-label={headingLines.join(" ").replace(/\*/g, "")}>
          {headingLines.map((line) => (
            <span key={line} className="hero-line" aria-hidden="true">
              <span className="hero-line-inner">
                {line.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}
              </span>
            </span>
          ))}
        </h1>
        {scrollHint && (
          <span
            className="hero-scroll-hint absolute bottom-[32px] right-[16px] min-[835px]:right-[32px] max-[700px]:hidden"
            style={{ opacity: ready && !scrolled ? 1 : 0, transitionDelay: ready && !scrolled ? "0.9s" : "0s" }}
            aria-hidden="true"
          >
            {scrollHint}
            <span className="hero-mouse">
              <svg viewBox="0 0 11 8" aria-hidden="true">
                <path fill="currentColor" d={ARROW} />
              </svg>
            </span>
          </span>
        )}
      </div>
    </section>
  );
}
