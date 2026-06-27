import type { CaseStatus } from "@/types";
import { AlertCircle, CheckCircle2, HeartHandshake } from "lucide-react";
import { cn } from "@/lib/utils";

const config: Record<
  CaseStatus,
  { label: string; icon: typeof AlertCircle; className: string }
> = {
  buscado: {
    label: "BUSCADO",
    icon: AlertCircle,
    className: "bg-urgencia/10 text-urgencia border-urgencia/30",
  },
  encontrado: {
    label: "ENCONTRADO",
    icon: CheckCircle2,
    className: "bg-esperanza/10 text-esperanza border-esperanza/30",
  },
  reunificado: {
    label: "REUNIFICADO",
    icon: HeartHandshake,
    className: "bg-cielo/10 text-cielo border-cielo/30",
  },
};

interface StatusBadgeProps {
  estado: CaseStatus;
  className?: string;
}

export function StatusBadge({ estado, className }: StatusBadgeProps) {
  const { label, icon: Icon, className: statusClass } = config[estado];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold uppercase tracking-wide",
        statusClass,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {label}
    </span>
  );
}
