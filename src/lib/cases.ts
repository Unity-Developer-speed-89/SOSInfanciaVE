import type { Case } from "@/types";

/** Casos registrados. Vacío hasta conectar el backend. */
export const CASES: Case[] = [];

export function getCaseStats() {
  return {
    reportados: CASES.length,
    encontrados: CASES.filter((c) => c.estado === "encontrado").length,
    reunificados: CASES.filter((c) => c.estado === "reunificado").length,
    buscados: CASES.filter((c) => c.estado === "buscado").length,
  };
}
