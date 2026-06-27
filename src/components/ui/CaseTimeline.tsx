import type { CaseTimelineEvent } from "@/types";
import { formatCaseDate } from "@/lib/case-utils";
import { cn } from "@/lib/utils";

const ICONS: Record<CaseTimelineEvent["type"], string> = {
  reported: "📋",
  last_seen: "📍",
  update: "🔄",
  resolved: "✅",
};

interface CaseTimelineProps {
  events: CaseTimelineEvent[];
  className?: string;
}

export function CaseTimeline({ events, className }: CaseTimelineProps) {
  const sorted = [...events].sort(
    (a, b) => a.fecha.getTime() - b.fecha.getTime()
  );

  return (
    <ol
      className={cn("relative space-y-0", className)}
      aria-label="Línea de tiempo del caso"
    >
      {sorted.map((ev, i) => (
        <li key={ev.id} className="relative flex gap-4 pb-6 last:pb-0">
          {i < sorted.length - 1 && (
            <span
              className="absolute left-[15px] top-8 h-[calc(100%-8px)] w-0.5 bg-border-default"
              aria-hidden
            />
          )}
          <span
            className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-soft text-sm"
            aria-hidden
          >
            {ICONS[ev.type]}
          </span>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="font-semibold text-text-primary">{ev.label}</p>
            <time
              dateTime={ev.fecha.toISOString()}
              className="text-xs text-text-muted"
            >
              {formatCaseDate(ev.fecha)}
            </time>
            {ev.nota && (
              <p className="mt-1 text-sm text-text-secondary">{ev.nota}</p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
