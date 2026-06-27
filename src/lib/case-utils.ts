import type { Case, CaseFilters } from "@/types";

export function filterCases(cases: Case[], filters: CaseFilters): Case[] {
  return cases.filter((c) => {
    if (filters.nombre && !c.nombre.toLowerCase().includes(filters.nombre.toLowerCase())) {
      return false;
    }
    if (filters.edad && String(c.edad) !== filters.edad) {
      return false;
    }
    if (filters.zona && !c.zona.toLowerCase().includes(filters.zona.toLowerCase())) {
      return false;
    }
    if (filters.estado && c.estado !== filters.estado) {
      return false;
    }
    if (filters.fecha) {
      const caseDate = c.fechaReporte.toISOString().split("T")[0];
      if (caseDate !== filters.fecha) return false;
    }
    return true;
  });
}

export function formatCaseDate(date: Date): string {
  return new Intl.DateTimeFormat("es-VE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function getStatusAccent(estado: Case["estado"]): "urgencia" | "esperanza" | "cielo" {
  switch (estado) {
    case "buscado":
      return "urgencia";
    case "encontrado":
      return "esperanza";
    case "reunificado":
      return "cielo";
  }
}
