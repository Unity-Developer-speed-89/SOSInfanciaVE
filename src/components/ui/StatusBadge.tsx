import { cn } from "@/lib/utils";

export type DisplayStatus = "buscando" | "encontrado" | "reunificado" | "buscado";

const config: Record<
  DisplayStatus,
  { label: string; className: string }
> = {
  buscando: {
    label: "👤 Buscando",
    className: "bg-urgencia-light text-urgencia",
  },
  buscado: {
    label: "👤 Buscando",
    className: "bg-urgencia-light text-urgencia",
  },
  encontrado: {
    label: "✓ Encontrado",
    className: "bg-esperanza-light text-esperanza",
  },
  reunificado: {
    label: "🏠 Reunificado",
    className: "bg-cielo-light text-cielo",
  },
};

interface StatusBadgeProps {
  status: DisplayStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { label, className: statusClass } = config[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        statusClass,
        className
      )}
    >
      {label}
    </span>
  );
}
