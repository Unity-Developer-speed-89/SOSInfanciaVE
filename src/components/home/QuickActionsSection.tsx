import Link from "next/link";
import { Megaphone, Search, Users } from "lucide-react";

const actions = [
  {
    href: "/reportar-desaparecido",
    icon: Megaphone,
    iconColor: "text-urgencia",
    iconBg: "bg-urgencia-light",
    borderHover: "hover:border-l-urgencia",
    title: "Reportar un niño",
    desc: "Has visto a un niño solo o necesita ayuda.",
    link: "Hacer reporte →",
    linkColor: "text-urgencia",
  },
  {
    href: "/buscar",
    icon: Search,
    iconColor: "text-esperanza",
    iconBg: "bg-esperanza-light",
    borderHover: "hover:border-l-esperanza",
    title: "Buscar a un niño",
    desc: "¿Buscas a un niño desaparecido? Podemos ayudarte.",
    link: "Buscar ahora →",
    linkColor: "text-esperanza",
  },
  {
    href: "/soy-un-nino",
    icon: Users,
    iconColor: "text-cielo",
    iconBg: "bg-cielo-light",
    borderHover: "hover:border-l-cielo",
    title: "Encontrar a su familia",
    desc: "¿Eres un niño y no encuentras a tus padres?",
    link: "Pedir ayuda →",
    linkColor: "text-cielo",
  },
];

export function QuickActionsSection() {
  return (
    <section className="bg-surface py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-center text-[32px] font-bold text-text-primary">
          ¿Qué necesitas hacer?
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className={`group rounded-xl border border-border bg-surface p-6 shadow-card transition hover:shadow-md-token border-l-[3px] border-l-transparent ${action.borderHover}`}
            >
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full ${action.iconBg}`}
              >
                <action.icon className={`h-7 w-7 ${action.iconColor}`} aria-hidden />
              </div>
              <h3 className="text-lg font-semibold text-text-primary">{action.title}</h3>
              <p className="mt-2 text-sm text-text-secondary">{action.desc}</p>
              <span className={`mt-4 inline-block text-sm font-semibold ${action.linkColor}`}>
                {action.link}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
