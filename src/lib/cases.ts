import type { Case, Stats } from "@/types";
import { sortCasesByPriority } from "@/lib/priority-utils";

/** Casos registrados. Vacío hasta conectar el backend. */
// TODO: conectar a GET /api/cases
export const CASES: Case[] = [];

export function getSortedCases(): Case[] {
  return sortCasesByPriority(CASES);
}

export function getCaseById(id: string): Case | undefined {
  return CASES.find((c) => c.id === id);
}

export interface DashboardStats extends Stats {
  totalCasos: number | null;
  enInvestigacion: number | null;
  criticos: number | null;
}

export function getDashboardStats(): DashboardStats {
  if (CASES.length === 0) {
    return {
      totalCasos: null,
      niosBuscados: null,
      reencuentros: null,
      casosActivos: null,
      enInvestigacion: null,
      criticos: null,
      tiempoPromedio: null,
    };
  }

  return {
    totalCasos: CASES.length,
    niosBuscados: CASES.filter((c) => c.estado === "buscado").length,
    reencuentros: CASES.filter((c) => c.estado === "reunificado").length,
    casosActivos: CASES.filter((c) => c.estado === "buscado").length,
    enInvestigacion: CASES.filter(
      (c) => c.cicloVida === "UNDER_INVESTIGATION"
    ).length,
    criticos: CASES.filter((c) => c.prioridad === "CRITICAL").length,
    tiempoPromedio: null,
  };
}

export function getCaseStats(): Stats {
  if (CASES.length === 0) {
    return {
      niosBuscados: null,
      reencuentros: null,
      casosActivos: null,
      tiempoPromedio: null,
    };
  }

  return {
    niosBuscados: CASES.filter((c) => c.estado === "buscado").length,
    reencuentros: CASES.filter((c) => c.estado === "reunificado").length,
    casosActivos: CASES.length,
    tiempoPromedio: null,
  };
}
