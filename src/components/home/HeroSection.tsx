"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const slides = [
  {
    image: "/images/banner-1.png",
    eyebrow: "PROTECCIÓN INFANTIL · VENEZUELA",
    headline1: "Ayudemos a que",
    headline2: "ningún niño esté solo",
    description:
      "Conectamos familias. Reporta, busca y comparte información para reunir niños con sus seres queridos.",
    ctaPrimary: { label: "Reportar un niño", href: "/reportar-desaparecido" },
    ctaSecondary: { label: "Buscar a un niño", href: "/buscar" },
  },
  {
    image: "/images/banner-2.png",
    eyebrow: "EMERGENCIA TERREMOTO · VENEZUELA",
    headline1: "Cada niño merece",
    headline2: "volver a casa.",
    description:
      "Reporta un desaparecido. Avisa si encontraste a un niño solo. Juntos los reunimos con su familia.",
    ctaPrimary: { label: "Encontré un niño", href: "/reportar-encontrado" },
    ctaSecondary: { label: "Buscar familia", href: "/buscar" },
  },
];

const STATS = [
  { label: "Niños buscados", color: "text-red-alert" },
  { label: "Reencuentros", color: "text-amber-warn" },
  { label: "Verificados", color: "text-green-hope" },
];

export function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (pausedRef.current) return;
      goToSlide((current + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current]);

  const goToSlide = (index: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent(index);
      setIsTransitioning(false);
    }, 400);
  };

  const slide = slides[current];

  return (
    <section
      className="relative min-h-[520px] overflow-hidden lg:min-h-[600px]"
      onMouseEnter={() => (pausedRef.current = true)}
      onMouseLeave={() => (pausedRef.current = false)}
      aria-roledescription="carrusel"
    >
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ opacity: isTransitioning ? 0 : 1 }}
      >
        <Image
          src={slide.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/80 via-[#1E3A8A]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20">
        <div
          className="max-w-2xl transition-all duration-500"
          style={{
            opacity: isTransitioning ? 0 : 1,
            transform: isTransitioning ? "translateY(16px)" : "translateY(0)",
          }}
        >
          <p className="text-xs font-semibold tracking-widest text-[#DBEAFE]">
            {slide.eyebrow}
          </p>
          <h1
            className="mt-3 font-display font-black text-white"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)", lineHeight: 1.05 }}
          >
            {slide.headline1}
            <br />
            <span className="text-red-alert">{slide.headline2}</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/80">
            {slide.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={slide.ctaPrimary.href} className="btn-primary">
              {slide.ctaPrimary.label}
            </Link>
            <Link
              href={slide.ctaSecondary.href}
              className="inline-flex items-center justify-center rounded-2xl border-2 border-white px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
            >
              {slide.ctaSecondary.label}
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm"
              >
                <p className={`text-2xl font-bold ${s.color}`}>—</p>
                <p className="text-xs text-white/80">{s.label}</p>
                <p className="text-[10px] text-white/50">se actualizará en vivo</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goToSlide(i)}
            aria-label={`Ir a la diapositiva ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === current ? "w-7 bg-red-alert" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>

      <div className="absolute bottom-6 right-6 z-20">
        <Link
          href="/soy-un-nino"
          role="button"
          className="inline-flex items-center gap-1 rounded-xl bg-amber-warn px-4 py-2.5 font-semibold text-text-primary shadow-[var(--shadow-lg)] transition-transform hover:scale-105"
        >
          👦 Soy un niño y necesito ayuda
        </Link>
      </div>
    </section>
  );
}
