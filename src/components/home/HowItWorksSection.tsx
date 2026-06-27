"use client";

import { useEffect, useRef, useState } from "react";
import {
  ClipboardEdit,
  HeartHandshake,
  Share2,
  ShieldCheck,
} from "lucide-react";

const STEPS = [
  {
    icon: ClipboardEdit,
    title: "Reportas",
    desc: "Llenas un formulario simple en menos de 30 segundos.",
    color: "text-blue-trust",
  },
  {
    icon: ShieldCheck,
    title: "Verificamos",
    desc: "Nuestro equipo confirma la información recibida.",
    color: "text-amber-warn",
  },
  {
    icon: Share2,
    title: "Difundimos",
    desc: "El caso llega a toda nuestra red de organizaciones aliadas.",
    color: "text-blue-mid",
  },
  {
    icon: HeartHandshake,
    title: "Reunimos",
    desc: "Trabajamos hasta que cada niño vuelva con su familia.",
    color: "text-green-hope",
  },
];

export function HowItWorksSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="como-funciona" className="bg-surface-alt py-16">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-center font-display text-3xl font-bold text-text-primary">
          ¿Cómo funciona?
        </h2>
        <div ref={ref} className="relative mt-12 grid gap-8 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden border-t-2 border-dashed border-blue-light md:block" />
          {STEPS.map((s, i) => (
            <div
              key={s.title}
              className="relative text-center"
              style={{
                opacity: visible ? undefined : 0,
                animationDelay: `${i * 150}ms`,
              }}
            >
              <div className={visible ? "animate-fade-in-up" : ""}>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-trust font-display text-lg font-bold text-white">
                  {i + 1}
                </div>
                <s.icon className={`mx-auto mt-3 h-6 w-6 ${s.color}`} aria-hidden />
                <h3 className="mt-2 text-lg font-semibold text-text-primary">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-text-secondary">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
