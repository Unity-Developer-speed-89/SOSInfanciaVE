import type { CasePriority } from "@/types";
import { PRIORITY_CONFIG, inferPriority } from "@/lib/priority-utils";
import type { Case } from "@/types";
import { cn } from "@/lib/utils";

interface PriorityBadgeProps {
  prioridad?: CasePriority;
  caso?: Case;
  className?: string;
}

export function PriorityBadge({
  prioridad,
  caso,
  className,
}: PriorityBadgeProps) {
  const level = prioridad ?? (caso ? inferPriority(caso) : "MEDIUM");
  const { label, className: cls } = PRIORITY_CONFIG[level];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold",
        cls,
        className
      )}
    >
      {label}
    </span>
  );
}
