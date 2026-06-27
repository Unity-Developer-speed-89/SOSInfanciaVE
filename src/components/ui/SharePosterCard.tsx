"use client";

import type { Case } from "@/types";
import { CaseAvatar } from "@/components/ui/CaseAvatar";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { maskZone } from "@/lib/zone-utils";
import { getDescriptionChips } from "@/lib/case-utils";
import { Share2 } from "lucide-react";

interface SharePosterCardProps {
  caso: Case;
}

/** Tarjeta visual tipo cartel — lista para compartir (sin foto real). */
export function SharePosterCard({ caso }: SharePosterCardProps) {
  const chips = getDescriptionChips(caso, 2);
  const shareText = encodeURIComponent(
    `⚠️ Ayuda a encontrar a ${caso.nombre}, ${caso.descripcionFisica.edad} años. Última vez visto en ${maskZone(caso.zona)}. SOS Infancia VE.`
  );

  return (
    <div
      className="overflow-hidden rounded-2xl border-2 border-red-alert/20 bg-gradient-to-br from-red-light via-surface-card to-blue-soft p-5 shadow-md"
      role="region"
      aria-label="Cartel para compartir"
    >
      <div className="flex items-start gap-4">
        <CaseAvatar
          nombre={caso.nombre}
          edad={caso.descripcionFisica.edad}
          genero={caso.descripcionFisica.genero}
          size={72}
        />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-red-alert">
            Se busca
          </p>
          <h3 className="font-display text-xl font-bold text-text-primary">
            {caso.nombre}
          </h3>
          <p className="text-sm text-text-secondary">
            {caso.descripcionFisica.edad} años · {maskZone(caso.zona)}
          </p>
          <div className="mt-2">
            <PriorityBadge caso={caso} />
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1">
        {chips.map((c) => (
          <span
            key={c}
            className="rounded-full bg-white/80 px-2 py-0.5 text-[11px] text-text-secondary"
          >
            {c}
          </span>
        ))}
      </div>

      <p className="mt-3 text-center text-xs font-semibold text-blue-trust">
        SOS Infancia Venezuela
      </p>

      <div className="mt-3 flex gap-2">
        <a
          href={`https://wa.me/?text=${shareText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary flex-1 text-sm"
        >
          Compartir por WhatsApp
        </a>
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText(decodeURIComponent(shareText))}
          className="btn-secondary px-3"
          aria-label="Copiar texto del cartel"
        >
          <Share2 className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
