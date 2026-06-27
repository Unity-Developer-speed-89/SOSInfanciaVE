import type { Case, Stats } from "@/types";

/** Casos registrados. Vacío hasta conectar el backend. */
// TODO: conectar a GET /api/cases
export const CASES: Case[] = [];

export function getCaseById(id: string): Case | undefined {
  return CASES.find((c) => c.id === id);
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
