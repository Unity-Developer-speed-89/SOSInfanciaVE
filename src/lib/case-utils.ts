import type { Case, CaseFilters } from "@/types";

export function filterCases(cases: Case[], filters: CaseFilters): Case[] {
  return cases.filter((c) => {
    if (
      filters.nombre &&
      !c.nombre.toLowerCase().includes(filters.nombre.toLowerCase())
    ) {
      return false;
    }
    if (filters.edad && String(c.descripcionFisica.edad) !== filters.edad) {
      return false;
    }
    if (
      filters.zona &&
      !c.zona.toLowerCase().includes(filters.zona.toLowerCase())
    ) {
      return false;
    }
    if (filters.estado && c.estado !== filters.estado) {
      return false;
    }
    if (filters.genero && c.descripcionFisica.genero !== filters.genero) {
      return false;
    }
    if (filters.fecha) {
      const caseDate = c.fechaReporte.toISOString().split("T")[0];
      if (caseDate !== filters.fecha) return false;
    }
    if (filters.tonoPiel?.length) {
      if (!filters.tonoPiel.includes(c.descripcionFisica.tonoPiel)) return false;
    }
    if (filters.cabelloColor?.length) {
      if (!filters.cabelloColor.includes(c.descripcionFisica.cabelloColor)) {
        return false;
      }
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

export function formatRelativeTime(date: Date): string {
  const diff = Date.now() - date.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "hace unos minutos";
  if (hours < 24) return `hace ${hours} h`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "hace 1 día";
  return `hace ${days} días`;
}

export function getStatusAccent(
  estado: Case["estado"]
): "red-alert" | "green-hope" | "blue-trust" {
  switch (estado) {
    case "buscado":
      return "red-alert";
    case "encontrado":
      return "green-hope";
    case "reunificado":
      return "blue-trust";
  }
}

const CABELLO_LABELS: Record<string, string> = {
  negro: "negro",
  castano: "castaño",
  rubio: "rubio",
  rojizo: "rojizo",
  canoso: "canoso",
  otro: "otro",
};

const LARGO_LABELS: Record<string, string> = {
  muy_corto: "muy corto",
  corto: "corto",
  mediano: "mediano",
  largo: "largo",
};

const ESTATURA_LABELS: Record<string, string> = {
  muy_pequeno: "muy pequeño",
  pequeno: "pequeño",
  mediano: "mediano",
  alto: "alto",
};

export function getDescriptionChips(caso: Case, max = 3): string[] {
  const d = caso.descripcionFisica;
  const chips = [
    `Pelo ${CABELLO_LABELS[d.cabelloColor]} ${LARGO_LABELS[d.cabelloLargo]}`,
    `Estatura ${ESTATURA_LABELS[d.estatura]}`,
    d.ropaSupColor ? `Ropa ${d.ropaSupColor}` : "",
  ].filter(Boolean);
  return chips.slice(0, max);
}

export const SKIN_TONES = ["#FDDBB4", "#EDB98A", "#D08B5B", "#AE5D29", "#694D3D"];
