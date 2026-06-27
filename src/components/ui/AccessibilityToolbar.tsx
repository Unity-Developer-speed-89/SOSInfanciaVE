"use client";

import { Contrast, Type } from "lucide-react";
import { useA11y } from "@/context/A11yContext";

const SIZE_LABELS = { normal: "A", large: "A+", xlarge: "A++" } as const;

export function AccessibilityToolbar() {
  const { highContrast, textSize, toggleHighContrast, cycleTextSize } =
    useA11y();

  return (
    <div
      className="fixed bottom-4 left-4 z-40 flex flex-col gap-2 sm:bottom-6 sm:left-6"
      role="toolbar"
      aria-label="Opciones de accesibilidad"
    >
      <button
        type="button"
        onClick={toggleHighContrast}
        aria-pressed={highContrast}
        aria-label="Alternar alto contraste"
        title="Alto contraste"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-border-default bg-surface-card shadow-md transition-colors hover:border-blue-trust"
      >
        <Contrast className="h-5 w-5" aria-hidden />
      </button>
      <button
        type="button"
        onClick={cycleTextSize}
        aria-label={`Tamaño de texto: ${textSize}`}
        title="Cambiar tamaño de texto"
        className="flex h-11 w-11 items-center justify-center rounded-full border border-border-default bg-surface-card text-sm font-bold shadow-md transition-colors hover:border-blue-trust"
      >
        <Type className="h-4 w-4 mr-0.5" aria-hidden />
        {SIZE_LABELS[textSize]}
      </button>
    </div>
  );
}
