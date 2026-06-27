import Link from "next/link";
import type { Case } from "@/types";
import { CaseCard } from "@/components/ui/CaseCard";
import { CaseCardSkeleton } from "@/components/ui/CaseCardSkeleton";

interface RecentCasesSectionProps {
  cases: Case[];
}

// TODO: fetch desde /api/cases?limit=4&sort=recent
export function RecentCasesSection({ cases }: RecentCasesSectionProps) {
  const recent = cases.slice(0, 4);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl font-bold text-text-primary">
          Casos recientes
        </h2>
        <Link
          href="/buscar"
          className="text-sm font-semibold text-blue-mid hover:underline"
        >
          Ver todos →
        </Link>
      </div>

      {recent.length === 0 ? (
        <div className="mt-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <CaseCardSkeleton key={i} />
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-text-muted">
            Los casos aparecerán aquí cuando sean reportados.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {recent.map((c) => (
            <CaseCard key={c.id} caso={c} />
          ))}
        </div>
      )}
    </section>
  );
}
