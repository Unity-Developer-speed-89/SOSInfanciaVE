import type { CaseStatus } from "@/types";
import { cn } from "@/lib/utils";

const CONFIG: Record<CaseStatus, { label: string; className: string }> = {
  buscado: { label: "🔴 Buscado", className: "bg-red-light text-red-alert" },
  encontrado: {
    label: "🟢 Encontrado",
    className: "bg-green-light text-green-hope",
  },
  reunificado: {
    label: "🏠 Reunificado",
    className: "bg-blue-light text-blue-trust",
  },
};

interface StatusBadgeProps {
  status: CaseStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { label, className: cls } = CONFIG[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold",
        cls,
        className
      )}
    >
      {label}
    </span>
  );
}
