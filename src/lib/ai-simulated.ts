import type { Case, PhysicalDescription } from "@/types";

/**
 * IA simulada: genera descripción legible a partir de inputs del formulario.
 * Sin APIs externas — lista para reemplazar por endpoint real.
 */
export function generateDescriptionFromInputs(
  desc: Partial<PhysicalDescription>
): string {
  const parts: string[] = [];
  if (desc.edad != null) parts.push(`niño/a de ${desc.edad} años`);
  if (desc.genero && desc.genero !== "no_especificado") {
    parts.push(desc.genero === "niño" ? "niño" : "niña");
  }
  if (desc.ropaSupColor) parts.push(`camisa o parte superior ${desc.ropaSupColor}`);
  if (desc.cabelloColor) parts.push(`cabello ${desc.cabelloColor}`);
  if (desc.senasParticulares) parts.push(`señas: ${desc.senasParticulares}`);

  if (parts.length === 0) {
    return "Completa más datos para generar una descripción útil.";
  }
  return `Posible identificación: ${parts.join(", ")}.`;
}

/**
 * IA simulada: coincidencias por similitud de edad, zona y ropa.
 * Retorna vacío si no hay casos en el sistema.
 */
export function findPossibleMatches(
  target: Case,
  pool: Case[],
  limit = 3
): Array<{ caso: Case; score: number; reason: string }> {
  return pool
    .filter((c) => c.id !== target.id && c.estado === "buscado")
    .map((c) => {
      let score = 0;
      const reasons: string[] = [];

      const ageDiff = Math.abs(
        c.descripcionFisica.edad - target.descripcionFisica.edad
      );
      if (ageDiff <= 1) {
        score += 40;
        reasons.push("edad similar");
      } else if (ageDiff <= 3) {
        score += 20;
      }

      if (
        c.zona.toLowerCase().includes(target.zona.toLowerCase().split(",")[0]) ||
        target.zona.toLowerCase().includes(c.zona.toLowerCase().split(",")[0])
      ) {
        score += 30;
        reasons.push("misma zona");
      }

      if (
        c.descripcionFisica.ropaSupColor &&
        c.descripcionFisica.ropaSupColor ===
          target.descripcionFisica.ropaSupColor
      ) {
        score += 20;
        reasons.push("ropa similar");
      }

      if (c.descripcionFisica.cabelloColor === target.descripcionFisica.cabelloColor) {
        score += 10;
        reasons.push("mismo color de cabello");
      }

      return {
        caso: c,
        score,
        reason: reasons.length ? reasons.join(", ") : "perfil parecido",
      };
    })
    .filter((m) => m.score >= 30)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
