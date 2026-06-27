import Link from "next/link";
import { MapPin, User } from "lucide-react";
import type { Case } from "@/types";
import { formatCaseDate, getStatusAccent } from "@/lib/case-utils";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/utils";

function PhotoPlaceholder({ nombre }: { nombre: string }) {
  const initial = nombre === "Sin identificar" ? "?" : nombre.charAt(0).toUpperCase();

  return (
    <div
      className="flex h-full w-full items-center justify-center bg-sombra/15"
      aria-hidden
    >
      <svg viewBox="0 0 80 80" className="h-16 w-16 text-sombra/40">
        <circle cx="40" cy="28" r="14" fill="currentColor" />
        <ellipse cx="40" cy="62" rx="22" ry="16" fill="currentColor" />
        {initial !== "?" && (
          <text
            x="40"
            y="32"
            textAnchor="middle"
            className="fill-tierra text-[10px] font-bold"
            fontSize="14"
          >
            {initial}
          </text>
        )}
      </svg>
    </div>
  );
}

interface CaseCardProps {
  caso: Case;
  className?: string;
  href?: string;
}

export function CaseCard({ caso, className, href }: CaseCardProps) {
  const accent = getStatusAccent(caso.estado);
  const accentClass =
    accent === "urgencia"
      ? "accent-line-urgencia"
      : accent === "esperanza"
        ? "accent-line-esperanza"
        : "accent-line-cielo";

  const content = (
    <article
      className={cn(
        "group flex overflow-hidden rounded-xl border border-sombra/20 bg-white shadow-sm transition-shadow hover:shadow-md",
        accentClass,
        className
      )}
    >
      <div className="h-28 w-24 shrink-0 overflow-hidden sm:h-32 sm:w-28">
        {caso.fotoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={caso.fotoUrl}
            alt={`Foto de ${caso.nombre}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <PhotoPlaceholder nombre={caso.nombre} />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between p-3 sm:p-4">
        <div>
          <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
            <h3 className="font-display text-base font-bold text-tierra sm:text-lg">
              {caso.nombre}
            </h3>
            <StatusBadge status={caso.estado} />
          </div>

          <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-sombra">
            <span className="inline-flex items-center gap-1">
              <User className="h-3.5 w-3.5" aria-hidden />
              {caso.edad} años · {caso.sexo}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {caso.zona}
            </span>
          </div>
        </div>

        <p className="mt-2 text-xs text-sombra/80">
          Número de caso: <span className="font-medium">{caso.id}</span>
          {" · "}
          {formatCaseDate(caso.fechaReporte)}
        </p>
      </div>
    </article>
  );

  if (href) {
    return (
      <Link href={href} className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cielo rounded-xl">
        {content}
      </Link>
    );
  }

  return content;
}
