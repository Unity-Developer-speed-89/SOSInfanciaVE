import Link from "next/link";
import { Megaphone, Search, Users } from "lucide-react";

const ACTIONS = [
  {
    icon: Megaphone,
    title: "Reportar un niño",
    desc: "Has visto a un niño solo o necesita ayuda.",
    cta: "Hacer reporte →",
    href: "/reportar-desaparecido",
    color: "text-red-alert",
    bg: "bg-red-light",
    hover: "hover:border-l-red-alert",
  },
  {
    icon: Search,
    title: "Buscar a un niño",
    desc: "¿Buscas a un niño desaparecido? Podemos ayudarte.",
    cta: "Buscar ahora →",
    href: "/buscar",
    color: "text-green-hope",
    bg: "bg-green-light",
    hover: "hover:border-l-green-hope",
  },
  {
    icon: Users,
    title: "Encontrar a su familia",
    desc: "¿Eres un niño y no encuentras a tus padres?",
    cta: "Pedir ayuda →",
    href: "/soy-un-nino",
    color: "text-blue-trust",
    bg: "bg-blue-light",
    hover: "hover:border-l-blue-trust",
  },
];

export function QuickActionsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <h2 className="text-center font-display text-3xl font-bold text-text-primary">
        ¿Qué necesitas hacer?
      </h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {ACTIONS.map((a) => (
          <Link
            key={a.title}
            href={a.href}
            className={`group rounded-xl border border-l-4 border-border-default bg-surface-card p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${a.hover}`}
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-full ${a.bg}`}
            >
              <a.icon className={`h-6 w-6 ${a.color}`} aria-hidden />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-text-primary">
              {a.title}
            </h3>
            <p className="mt-1 text-sm text-text-secondary">{a.desc}</p>
            <span className={`mt-3 inline-block text-sm font-semibold ${a.color}`}>
              {a.cta}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
