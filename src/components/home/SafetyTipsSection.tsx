"use client";

import { useState } from "react";
import { AlertTriangle, ChevronDown, Heart, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const TIPS = [
  {
    icon: UserCheck,
    color: "text-green-hope",
    title: "Si encuentras a un niño solo",
    items: [
      "Mantén la calma y acércate con tranquilidad",
      "Pregunta su nombre y si está bien",
      "No lo muevas del lugar sin necesidad",
      "Repórtalo inmediatamente en esta plataforma",
      "Contacta a las autoridades locales",
    ],
  },
  {
    icon: AlertTriangle,
    color: "text-amber-warn",
    title: "Cómo actuar en emergencia",
    items: [
      "Mantén a los niños cerca siempre",
      "Ten una foto reciente guardada en tu teléfono",
      "Enséñales un número de contacto de memoria",
      "Si te separas, quédate en el último lugar conocido",
      "Acude al punto de reunificación más cercano",
    ],
  },
  {
    icon: Heart,
    color: "text-red-alert",
    title: "Para padres que buscan",
    items: [
      "Reporta inmediatamente aquí y en las autoridades",
      "Comparte el caso en redes sociales",
      "Describe la ropa que llevaba puesta",
      "Da señas físicas específicas",
      "Coordina con Cruz Roja y Protección Civil",
    ],
  },
];

export function SafetyTipsSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <h2 className="text-center font-display text-3xl font-bold text-text-primary">
        Consejos de seguridad
      </h2>
      <div className="mt-8 space-y-3">
        {TIPS.map((tip, i) => {
          const isOpen = open === i;
          return (
            <div
              key={tip.title}
              className="overflow-hidden rounded-xl border border-border-default bg-surface-card"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between p-4 text-left"
                aria-expanded={isOpen}
              >
                <span className="flex items-center gap-3 font-semibold text-text-primary">
                  <tip.icon className={`h-5 w-5 ${tip.color}`} aria-hidden />
                  {tip.title}
                </span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 text-text-muted transition-transform",
                    isOpen && "rotate-180"
                  )}
                  aria-hidden
                />
              </button>
              <div
                className="grid transition-all duration-300"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <ul className="list-inside list-disc space-y-1.5 px-4 pb-4 text-sm text-text-secondary">
                    {tip.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
