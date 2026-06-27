import type { Case, CasePriority } from "@/types";

const ORDER: Record<CasePriority, number> = {
  CRITICAL: 0,
  HIGH: 1,
  MEDIUM: 2,
};

export const PRIORITY_CONFIG: Record<
  CasePriority,
  { label: string; className: string; dot: string }
> = {
  CRITICAL: {
    label: "🔴 Crítico",
    className: "bg-red-light text-red-alert border-red-alert/30",
    dot: "#DC2626",
  },
  HIGH: {
    label: "🟠 Alto",
    className: "bg-amber-light text-amber-warn border-amber-warn/30",
    dot: "#D97706",
  },
  MEDIUM: {
    label: "🟡 Medio",
    className: "bg-yellow-100 text-yellow-700 border-yellow-400/30",
    dot: "#EAB308",
  },
};

/** Prioridad por defecto según antigüedad del reporte (sin datos ficticios). */
export function inferPriority(caso: Case): CasePriority {
  if (caso.prioridad) return caso.prioridad;
  const hours =
    (Date.now() - caso.fechaReporte.getTime()) / (1000 * 60 * 60);
  if (hours < 6) return "CRITICAL";
  if (hours < 48) return "HIGH";
  return "MEDIUM";
}

export function sortCasesByPriority(cases: Case[]): Case[] {
  return [...cases].sort((a, b) => {
    const pa = ORDER[inferPriority(a)];
    const pb = ORDER[inferPriority(b)];
    if (pa !== pb) return pa - pb;
    return b.fechaReporte.getTime() - a.fechaReporte.getTime();
  });
}
