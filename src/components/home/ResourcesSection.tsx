import Link from "next/link";
import { BookOpen, MapPin, Phone, Shield } from "lucide-react";

const resources = [
  {
    icon: MapPin,
    color: "text-urgencia",
    bg: "bg-urgencia-light",
    title: "Centros de ayuda",
    desc: "Ubica los centros de atención más cercanos.",
    link: "Ver centros →",
    href: "/#recursos",
  },
  {
    icon: Shield,
    color: "text-esperanza",
    bg: "bg-esperanza-light",
    title: "Consejos de seguridad",
    desc: "Recomendaciones para proteger a los niños.",
    link: "Ver consejos →",
    href: "/#recursos",
  },
  {
    icon: BookOpen,
    color: "text-cielo",
    bg: "bg-cielo-light",
    title: "Guía para padres",
    desc: "Qué hacer si tu hijo se desaparece.",
    link: "Ver guía →",
    href: "/#recursos",
  },
  {
    icon: Phone,
    color: "text-alerta",
    bg: "bg-alerta-light",
    title: "Líneas de emergencia",
    desc: "Contactos importantes disponibles 24/7.",
    link: "Ver contactos →",
    href: "/#ayuda",
  },
];

export function ResourcesSection() {
  return (
    <section id="recursos" className="scroll-mt-header bg-arena py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-center text-[32px] font-bold text-text-primary">
          Recursos importantes
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {resources.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-border bg-surface p-5 shadow-card"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full ${item.bg}`}
              >
                <item.icon className={`h-6 w-6 ${item.color}`} aria-hidden />
              </div>
              <h3 className="font-semibold text-text-primary">{item.title}</h3>
              <p className="mt-2 text-sm text-text-secondary">{item.desc}</p>
              <Link
                href={item.href}
                className={`mt-4 inline-block text-sm font-semibold ${item.color}`}
              >
                {item.link}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
