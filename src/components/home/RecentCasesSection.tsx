import Link from "next/link";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatCaseDate } from "@/lib/case-utils";
import type { Case } from "@/types";
import { cn } from "@/lib/utils";

function AvatarPlaceholder() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 text-border" aria-hidden>
      <circle cx="32" cy="22" r="12" fill="currentColor" />
      <path d="M10 58c4-14 14-20 22-20s18 6 22 20" fill="currentColor" />
    </svg>
  );
}

function RecentCaseCard({ caso }: { caso: Case }) {
  const isBuscando = caso.estado === "buscado";

  return (
    <article
      className={cn(
        "rounded-xl border border-border bg-surface p-4 shadow-card transition hover:shadow-md-token hover:border-t-2",
        isBuscando ? "hover:border-t-urgencia" : "hover:border-t-esperanza"
      )}
    >
      <StatusBadge status={caso.estado === "buscado" ? "buscado" : caso.estado} />
      <div className="mt-3 flex gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-alt">
          <AvatarPlaceholder />
        </div>
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold text-text-primary">
            {caso.nombre}, {caso.edad} años
          </h3>
          <p className="mt-1 text-[13px] text-text-secondary">{caso.zona}</p>
          <p className="mt-2 text-xs text-text-muted">
            {formatCaseDate(caso.fechaReporte)}
          </p>
        </div>
      </div>
    </article>
  );
}

interface RecentCasesSectionProps {
  cases: Case[];
}

export function RecentCasesSection({ cases }: RecentCasesSectionProps) {
  const recent = [...cases]
    .sort((a, b) => b.fechaReporte.getTime() - a.fechaReporte.getTime())
    .slice(0, 4);

  return (
    <section className="bg-surface-alt py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-[32px] font-bold text-text-primary">
            Casos recientes
          </h2>
          {recent.length > 0 && (
            <Link
              href="/buscar"
              className="text-sm font-semibold text-cielo hover:text-cielo/80"
            >
              Ver todos los casos →
            </Link>
          )}
        </div>

        {recent.length === 0 ? (
          <div className="rounded-xl border border-border bg-surface px-6 py-12 text-center shadow-card">
            <p className="font-display text-lg font-bold text-text-primary">
              Aún no hay avisos registrados
            </p>
            <p className="mx-auto mt-2 max-w-md text-base text-text-secondary">
              Cuando alguien haga un reporte, aparecerá aquí y en la búsqueda.
            </p>
            <Link
              href="/reportar-desaparecido"
              className="btn-primary btn-touch mt-6 inline-flex"
            >
              Hacer el primer aviso
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recent.map((caso) => (
              <RecentCaseCard key={caso.id} caso={caso} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
