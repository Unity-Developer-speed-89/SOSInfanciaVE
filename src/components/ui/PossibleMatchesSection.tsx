"use client";

import Link from "next/link";
import type { Case } from "@/types";
import { findPossibleMatches } from "@/lib/ai-simulated";
import { CASES } from "@/lib/cases";
import { CaseAvatar } from "@/components/ui/CaseAvatar";
import { Sparkles } from "lucide-react";

interface PossibleMatchesSectionProps {
  caso: Case;
}

/** IA simulada — sin API externa. */
export function PossibleMatchesSection({ caso }: PossibleMatchesSectionProps) {
  const matches = findPossibleMatches(caso, CASES);

  return (
    <section
      className="rounded-xl border border-border-default bg-surface-card p-4"
      aria-labelledby="matches-heading"
    >
      <h3
        id="matches-heading"
        className="flex items-center gap-2 font-semibold text-text-primary"
      >
        <Sparkles className="h-4 w-4 text-blue-mid" aria-hidden />
        Posibles coincidencias
      </h3>
      <p className="mt-1 text-xs text-text-muted">
        Análisis simulado por edad, zona y descripción. Sin APIs externas.
      </p>

      {matches.length === 0 ? (
        <p className="mt-4 rounded-lg bg-surface-alt p-4 text-center text-sm text-text-secondary">
          {CASES.length === 0
            ? "Cuando haya casos registrados, mostraremos coincidencias aquí."
            : "No encontramos coincidencias claras por ahora."}
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {matches.map(({ caso: m, score, reason }) => (
            <li
              key={m.id}
              className="flex items-center gap-3 rounded-lg border border-border-default p-3 transition-colors hover:border-blue-trust/30"
            >
              <CaseAvatar
                nombre={m.nombre}
                edad={m.descripcionFisica.edad}
                genero={m.descripcionFisica.genero}
                size={48}
              />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-text-primary">{m.nombre}</p>
                <p className="text-xs text-text-muted">
                  {score}% similitud · {reason}
                </p>
              </div>
              <Link
                href={`/caso/${m.id}`}
                className="text-xs font-semibold text-blue-mid hover:underline"
              >
                Ver →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
