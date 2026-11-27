"use client";

import { useEffect, useRef } from "react";
import ServiceBottom from "@/components/sections/ServiceBottom";
import { missions } from "@/data/missions";

// Première mission (vidéo en fond) : on y arrive directement, sans intro. Les missions suivantes se dévoilent
// par le bas par-dessus (ServiceStage, qui démarre 200vh avant la fin de ce conteneur) : 300vh = 100vh de
// lecture de la première mission, puis 100vh pendant lesquels la 2e la recouvre.
export default function ServicesAll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Vidéo lue seulement quand la section est à l'écran (pas de décodage inutile pendant le reste du scroll).
  useEffect(() => {
    const el = containerRef.current;
    const video = videoRef.current;
    if (!el || !video) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "50% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative" style={{ height: "300vh" }}>
      <div id="conseil" style={{ position: "absolute", top: 0 }} />
      <div data-navbar-theme="dark" className="sticky top-0 h-screen overflow-hidden bg-charcoal" style={{ zIndex: 35 }}>
        <video
          ref={videoRef}
          className="absolute inset-0 z-0 h-full w-full scale-110 object-cover"
          src="/videos/conseil-workplace-web.webm"
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 z-0" style={{ backgroundColor: "rgba(28, 26, 24, 0.2)", mixBlendMode: "soft-light" }} />
        <ServiceBottom title={`${missions[0].n}. ${missions[0].homeTitle}`} tags={missions[0].homeTags} description={missions[0].homeText} zClass="z-[5]" />
      </div>
    </div>
  );
}
