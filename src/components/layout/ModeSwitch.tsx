"use client";

import { useMode } from "@/context/ModeContext";
import { cn } from "@/lib/utils";

export function ModeSwitch({ className }: { className?: string }) {
  const { mode, setMode } = useMode();

  return (
    <div
      className={cn(
        "inline-flex rounded-full border border-border-default bg-surface-alt p-0.5 text-xs font-medium",
        className
      )}
      role="group"
      aria-label="Cambiar modo de uso"
    >
      <button
        type="button"
        onClick={() => setMode("adult")}
        className={cn(
          "rounded-full px-3 py-1.5 transition-colors",
          mode === "adult"
            ? "bg-blue-soft text-blue-trust"
            : "text-text-secondary"
        )}
      >
        🧍 Soy adulto buscando
      </button>
      <button
        type="button"
        onClick={() => setMode("child")}
        className={cn(
          "rounded-full px-3 py-1.5 transition-colors",
          mode === "child"
            ? "bg-amber-light text-amber-warn"
            : "text-text-secondary"
        )}
      >
        👶 Soy niño / necesito ayuda
      </button>
    </div>
  );
}
