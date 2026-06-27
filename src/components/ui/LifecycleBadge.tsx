import type { CaseLifecycle } from "@/types";
import { LIFECYCLE_CONFIG, getCaseLifecycle } from "@/lib/case-utils";
import type { Case } from "@/types";
import { cn } from "@/lib/utils";

interface LifecycleBadgeProps {
  ciclo?: CaseLifecycle;
  caso?: Case;
  className?: string;
}

export function LifecycleBadge({
  ciclo,
  caso,
  className,
}: LifecycleBadgeProps) {
  const level = ciclo ?? (caso ? getCaseLifecycle(caso) : "ACTIVE");
  const { label, className: cls } = LIFECYCLE_CONFIG[level];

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
