/**
 * SEGURIDAD: Nunca exponer direcciones exactas en UI pública.
 * Solo sector/ciudad aproximada.
 */
export function maskZone(zona: string): string {
  const trimmed = zona.trim();
  if (!trimmed) return "Ubicación no indicada";

  // Quita números de calle, apto, coordenadas largas
  const masked = trimmed
    .replace(/\b(calle|av\.?|avenida|carrera|edif\.?|apto\.?|nº|#)\s*[\w\d-]+/gi, "")
    .replace(/\d{4,}/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();

  if (masked.length < 3) {
    const parts = trimmed.split(/[,·]/).map((p) => p.trim()).filter(Boolean);
    return parts[parts.length - 1] ?? "Sector aproximado";
  }

  const parts = masked.split(/[,·]/).map((p) => p.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[parts.length - 2]}, ${parts[parts.length - 1]}`;
  }
  return parts[0];
}
