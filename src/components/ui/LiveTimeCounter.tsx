"use client";

import { useLiveTimeAgo } from "@/hooks/useLiveTimeAgo";
import { cn } from "@/lib/utils";

interface LiveTimeCounterProps {
  since: Date;
  prefix?: string;
  className?: string;
  urgent?: boolean;
}

export function LiveTimeCounter({
  since,
  prefix = "Desaparecido",
  className,
  urgent = false,
}: LiveTimeCounterProps) {
  const label = useLiveTimeAgo(since);

  return (
    <p
      className={cn(
        "text-xs font-semibold",
        urgent ? "text-red-alert" : "text-text-secondary",
        className
      )}
      aria-live="polite"
      aria-atomic="true"
    >
      {prefix} {label}
    </p>
  );
}
