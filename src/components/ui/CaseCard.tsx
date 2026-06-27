// SEGURIDAD: Nunca muestra foto real. Solo CaseAvatar.
import Link from "next/link";
import { Clock, MapPin, Share2 } from "lucide-react";
import type { Case } from "@/types";
import { CaseAvatar } from "@/components/ui/CaseAvatar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { LifecycleBadge } from "@/components/ui/LifecycleBadge";
import { LiveTimeCounter } from "@/components/ui/LiveTimeCounter";
import { FlagReportButton } from "@/components/ui/FlagReportButton";
import {
  getDescriptionChips,
  getMissingSinceDate,
  getReporterStatus,
  maskZone,
  SKIN_TONES,
} from "@/lib/case-utils";
import { inferPriority } from "@/lib/priority-utils";

interface CaseCardProps {
  caso: Case;
}

export function CaseCard({ caso }: CaseCardProps) {
  const chips = getDescriptionChips(caso);
  const skin = SKIN_TONES[caso.descripcionFisica.tonoPiel - 1];
  const priority = inferPriority(caso);
  const borderAccent =
    priority === "CRITICAL"
      ? "border-l-red-alert"
      : priority === "HIGH"
        ? "border-l-amber-warn"
        : "border-l-yellow-400";

  return (
    <article
      className={`group flex flex-col rounded-xl border border-l-4 border-border-default bg-surface-card p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-trust/30 hover:shadow-md ${borderAccent}`}
    >
      <div className="relative flex gap-3">
        <CaseAvatar
          nombre={caso.nombre}
          edad={caso.descripcionFisica.edad}
          genero={caso.descripcionFisica.genero}
          size={80}
        />
        <div className="absolute right-0 top-0 flex flex-col items-end gap-1">
          <PriorityBadge prioridad={priority} />
          <StatusBadge status={caso.estado} />
          <VerificationBadge status={getReporterStatus(caso)} />
        </div>
      </div>

      <div className="mt-3 flex-1">
        <h3 className="text-base font-semibold text-text-primary">
          {caso.nombre}, {caso.descripcionFisica.edad} años
        </h3>

        {caso.estado === "buscado" && (
          <LiveTimeCounter
            since={getMissingSinceDate(caso)}
            urgent={priority === "CRITICAL"}
            className="mt-1"
          />
        )}

        <div className="mt-2 flex flex-wrap items-center gap-1.5">
          <LifecycleBadge caso={caso} />
          <span
            className="h-3 w-3 rounded-full border border-border-default"
            style={{ background: skin }}
            aria-hidden
          />
          {chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full bg-surface-alt px-2 py-0.5 text-[11px] text-text-secondary"
            >
              {chip}
            </span>
          ))}
        </div>

        <p className="mt-2 flex items-center gap-1 text-sm text-text-secondary">
          <MapPin className="h-3.5 w-3.5" aria-hidden /> {maskZone(caso.zona)}
        </p>
        <p className="mt-1 flex items-center gap-1 text-xs text-text-muted">
          <Clock className="h-3 w-3" aria-hidden /> Reportado por{" "}
          {caso.reportadoPor}
        </p>
      </div>

      <div className="mt-3 space-y-2 border-t border-border-default pt-3">
        <div className="flex items-center justify-between">
          <Link
            href={`/caso/${caso.id}`}
            className="text-sm font-medium text-blue-mid hover:underline"
          >
            Ver perfil completo →
          </Link>
          <button
            type="button"
            aria-label="Compartir caso"
            className="rounded-lg p-1.5 text-text-muted transition-colors hover:bg-surface-alt hover:text-blue-mid"
          >
            <Share2 className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <FlagReportButton
          caseId={caso.id}
          initialCount={caso.reportesFalsos ?? 0}
        />
      </div>
    </article>
  );
}
