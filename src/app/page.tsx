import Link from "next/link";
import { Search, UserSearch, UserPlus } from "lucide-react";
import { CaseCard } from "@/components/ui/CaseCard";
import { StatsCounter } from "@/components/home/StatsCounter";
import { HomeMapSection } from "@/components/home/HomeMapSection";
import { CASES, getCaseStats } from "@/lib/cases";

const stats = getCaseStats();
const recentCases = [...CASES]
  .sort((a, b) => b.fechaReporte.getTime() - a.fechaReporte.getTime())
  .slice(0, 6);

const quickActions = [
  {
    href: "/reportar-desaparecido",
    icon: "🔴",
    title: "Perdí a un niño",
    desc: "Avisa si buscas a un menor desaparecido tras el terremoto.",
    accent: "accent-line-urgencia",
    cta: "Hacer aviso",
  },
  {
    href: "/reportar-encontrado",
    icon: "🟢",
    title: "Encontré a un niño",
    desc: "Reporta si hallaste a un menor que necesita volver con su familia.",
    accent: "accent-line-esperanza",
    cta: "Avisar hallazgo",
  },
  {
    href: "/buscar",
    icon: "🔍",
    title: "Buscar a alguien",
    desc: "Revisa los casos reportados y filtra por nombre, edad o zona.",
    accent: "accent-line-cielo",
    cta: "Ir a buscar",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-tierra text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(192,57,43,0.25),_transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-urgencia">
              Emergencia humanitaria · Venezuela
            </p>
            <h1 className="font-display text-hero font-black leading-tight">
              ¿Buscas a alguien?
              <br />
              <span className="text-white/90">¿Te encontraste un niño?</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/75">
              Cada aviso puede reunir a una familia. Reporta, busca y comparte.
              Estamos contigo.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/reportar-desaparecido"
                className="btn-touch inline-flex items-center justify-center gap-2 rounded-xl bg-urgencia px-8 text-base font-bold text-white hover:bg-urgencia/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <UserSearch className="h-5 w-5" aria-hidden />
                Perdí a un niño
              </Link>
              <Link
                href="/reportar-encontrado"
                className="btn-touch inline-flex items-center justify-center gap-2 rounded-xl bg-esperanza px-8 text-base font-bold text-white hover:bg-esperanza/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <UserPlus className="h-5 w-5" aria-hidden />
                Encontré a un niño
              </Link>
            </div>

            <StatsCounter
              reportados={stats.reportados}
              encontrados={stats.encontrados}
              reunificados={stats.reunificados}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="font-display text-section mb-8 font-bold text-tierra">
          ¿Qué necesitas hacer?
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className={`group rounded-2xl border border-sombra/15 bg-white p-6 shadow-sm transition-shadow hover:shadow-md ${action.accent} pl-5`}
            >
              <span className="text-3xl" aria-hidden>
                {action.icon}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-tierra group-hover:text-urgencia">
                {action.title}
              </h3>
              <p className="mt-2 text-base text-sombra">{action.desc}</p>
              <span className="mt-4 inline-block text-sm font-bold text-cielo">
                {action.cta} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-section font-bold text-tierra">
                Casos recientes
              </h2>
              <p className="mt-1 text-sombra">
                Últimos avisos registrados en la plataforma
              </p>
            </div>
            {recentCases.length > 0 && (
              <Link
                href="/buscar"
                className="inline-flex items-center gap-2 font-semibold text-cielo hover:text-cielo/80"
              >
                <Search className="h-4 w-4" aria-hidden />
                Ver todos
              </Link>
            )}
          </div>

          {recentCases.length === 0 ? (
            <div className="accent-line-cielo rounded-xl border border-sombra/15 bg-arena px-6 py-12 text-center">
              <p className="font-display text-lg font-bold text-tierra">
                Aún no hay avisos registrados
              </p>
              <p className="mx-auto mt-2 max-w-md text-base text-sombra">
                Cuando alguien haga un reporte, aparecerá aquí y en la búsqueda.
              </p>
              <Link
                href="/reportar-desaparecido"
                className="btn-touch mt-6 inline-flex items-center justify-center rounded-xl bg-urgencia px-6 font-bold text-white hover:bg-urgencia/90"
              >
                Hacer el primer aviso
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recentCases.map((caso) => (
                <CaseCard key={caso.id} caso={caso} href="/buscar" />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="accent-line-urgencia rounded-2xl bg-gradient-to-br from-arena to-white p-8 sm:p-12">
          <div className="max-w-2xl">
            <p className="text-4xl mb-4" aria-hidden>
              👦
            </p>
            <h2 className="font-display text-section font-bold text-tierra">
              ¿Eres un niño y no encuentras a tu familia?
            </h2>
            <p className="mt-4 text-lg text-sombra">
              No tengas miedo. Toca el botón y pide ayuda. Alguien va a
              escucharte.
            </p>
            <Link
              href="/soy-un-nino"
              className="btn-touch mt-6 inline-flex items-center justify-center rounded-2xl bg-naranja-nino px-8 text-lg font-bold text-white hover:bg-naranja-nino/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-naranja-nino"
            >
              Pedir ayuda ahora
            </Link>
          </div>
        </div>
      </section>

      <HomeMapSection cases={CASES} />
    </>
  );
}
