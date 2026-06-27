"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { getCaseStats } from "@/lib/cases";

const slides = [
  {
    image: "/images/banner-1.png",
    alt: "Niño con foto de familia en campamento de ayuda",
    imageClass:
      "sm:object-[70%_48%] md:object-[right_45%] lg:object-[72%_center]",
    eyebrow: "PROTECCIÓN INFANTIL · VENEZUELA",
    headline1: "Ayudemos a que",
    headline2: "ningún niño esté solo",
    description:
      "Conectamos familias. Reporta, busca y comparte información para reunir niños con sus seres queridos.",
    ctaPrimary: "Reportar un niño",
    ctaPrimaryHref: "/reportar-desaparecido",
    ctaSecondary: "Buscar a un niño",
    ctaSecondaryHref: "/buscar",
  },
  {
    image: "/images/banner-2.png",
    alt: "Niña con osito en zona de emergencia",
    imageClass:
      "sm:object-[50%_28%] md:object-[center_32%] lg:object-[center_35%]",
    eyebrow: "EMERGENCIA TERREMOTO · VENEZUELA",
    headline1: "Cada niño merece",
    headline2: "volver a casa.",
    description:
      "Reporta un desaparecido. Avisa si encontraste a un niño solo. Juntos los reunimos con sus familias.",
    ctaPrimary: "Encontré un niño",
    ctaPrimaryHref: "/reportar-encontrado",
    ctaSecondary: "Buscar familia",
    ctaSecondaryHref: "/buscar",
  },
] as const;

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const goToSlide = (index: number) => {
    if (index === current) return;
    setCurrent(index);
  };

  useEffect(() => {
    setIsTransitioning(true);
    const timer = setTimeout(() => setIsTransitioning(false), 450);
    return () => clearTimeout(timer);
  }, [current]);

  useEffect(() => {
    if (isPaused) return;

    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 14000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused]);

  const slide = slides[current];
  const stats = getCaseStats();

  const statBlocks = [
    {
      value: stats.buscados,
      label: "Niños buscados",
      colorClass: "text-urgencia",
    },
    {
      value: stats.reunificados,
      label: "Reencuentros",
      colorClass: "text-alerta",
    },
    {
      value: stats.reportados,
      label: "Reportes verificados",
      colorClass: "text-esperanza-light",
    },
  ] as const;

  return (
    <section
      className="relative flex min-h-[min(92svh,760px)] items-center overflow-hidden sm:min-h-[560px] lg:min-h-[600px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carrusel"
      aria-label="Mensajes principales de SOS Infancia Venezuela"
    >
      {slides.map((item, index) => (
        <div
          key={item.image}
          className={cn(
            "absolute inset-0 bg-tierra transition-opacity duration-700 ease-in-out",
            index === current ? "opacity-100" : "opacity-0"
          )}
          aria-hidden={index !== current}
        >
          <Image
            src={item.image}
            alt={item.alt}
            fill
            priority={index === 0}
            className={cn(
              "object-contain object-center sm:object-cover",
              item.imageClass
            )}
            sizes="100vw"
            quality={90}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25 sm:from-black/75 sm:via-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
        </div>
      ))}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 pb-28 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p
            className="mb-4 text-xs font-semibold tracking-[0.25em] uppercase transition-all duration-500"
            style={{
              color: "#f5c09a",
              opacity: isTransitioning ? 0 : 1,
              transform: isTransitioning ? "translateY(8px)" : "translateY(0)",
            }}
          >
            {slide.eyebrow}
          </p>

          <h1
            className="font-display mb-6 transition-all duration-500 delay-75"
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.8rem)",
              lineHeight: 1.1,
              fontWeight: 900,
              opacity: isTransitioning ? 0 : 1,
              transform: isTransitioning ? "translateY(12px)" : "translateY(0)",
            }}
          >
            <span style={{ color: "white" }}>{slide.headline1}</span>
            <br />
            <span style={{ color: "#E8401C" }}>{slide.headline2}</span>
          </h1>

          <p
            className="mb-8 text-base leading-relaxed transition-all duration-500 delay-100 sm:text-lg"
            style={{
              color: "rgba(255,255,255,0.85)",
              opacity: isTransitioning ? 0 : 1,
              transform: isTransitioning ? "translateY(10px)" : "translateY(0)",
            }}
          >
            {slide.description}
          </p>

          <div
            className="flex flex-wrap gap-3 transition-all duration-500 delay-150"
            style={{
              opacity: isTransitioning ? 0 : 1,
              transform: isTransitioning ? "translateY(8px)" : "translateY(0)",
            }}
          >
            <Link
              href={slide.ctaPrimaryHref}
              className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
              style={{ background: "#C0392B" }}
            >
              <span aria-hidden>📋</span> {slide.ctaPrimary}
            </Link>
            <Link
              href={slide.ctaSecondaryHref}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-white/70 px-6 py-3 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10"
            >
              <span aria-hidden>🔍</span> {slide.ctaSecondary}
            </Link>
          </div>

          <div
            className="mt-8 flex flex-wrap gap-3 transition-all duration-500 delay-200"
            style={{
              opacity: isTransitioning ? 0 : 1,
              transform: isTransitioning ? "translateY(8px)" : "translateY(0)",
            }}
            aria-label="Estadísticas de la plataforma"
          >
            {statBlocks.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-white/15 bg-white/10 px-4 py-2 backdrop-blur-sm"
              >
                <p
                  className={cn(
                    "font-display text-2xl font-black sm:text-3xl",
                    stat.colorClass
                  )}
                >
                  {stat.value.toLocaleString("es-VE")}
                </p>
                <p className="text-xs text-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-20 left-1/2 z-20 flex -translate-x-1/2 gap-2 sm:bottom-6"
        role="tablist"
        aria-label="Slides del banner"
      >
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === current}
            onClick={() => goToSlide(i)}
            aria-label={`Ir al slide ${i + 1}`}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === current ? "28px" : "8px",
              height: "8px",
              background: i === current ? "#E8401C" : "rgba(255,255,255,0.5)",
            }}
          />
        ))}
      </div>

      <div className="absolute bottom-4 right-4 z-20 max-w-[calc(100%-2rem)] sm:bottom-6 sm:right-6 sm:max-w-none">
        <Link
          href="/soy-un-nino"
          className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-lg transition-all hover:scale-105"
          style={{
            background: "#F59E0B",
            color: "#1a0a06",
          }}
        >
          <span aria-hidden>👦</span>
          <span className="hidden sm:inline">Soy un niño y necesito ayuda</span>
          <span className="sm:hidden">Soy un niño</span>
        </Link>
      </div>
    </section>
  );
}
