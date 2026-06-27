"use client";

import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface WizardStep {
  title: string;
  subtitle: string;
  content: React.ReactNode;
}

interface StepWizardProps {
  steps: WizardStep[];
  currentStep: number;
  onPrevious: () => void;
  onNext: () => void;
  onSubmit: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
  nextLabel?: string;
  className?: string;
  canProceed?: boolean;
}

export function StepWizard({
  steps,
  currentStep,
  onPrevious,
  onNext,
  onSubmit,
  isSubmitting = false,
  submitLabel = "Enviar aviso",
  nextLabel = "Siguiente",
  className,
  canProceed = true,
}: StepWizardProps) {
  const isLast = currentStep === steps.length - 1;
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className={cn("space-y-6", className)}>
      <div>
        <div className="mb-2 flex items-center justify-between text-sm text-sombra">
          <span>
            Paso {currentStep + 1} de {steps.length}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-sombra/15"
          role="progressbar"
          aria-valuenow={currentStep + 1}
          aria-valuemin={1}
          aria-valuemax={steps.length}
        >
          <div
            className="h-full rounded-full bg-urgencia transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="accent-line-urgencia rounded-r-xl bg-white p-5 shadow-sm sm:p-8">
        <p className="text-sm font-medium text-urgencia">
          Paso {currentStep + 1} de {steps.length} — {steps[currentStep].subtitle}
        </p>
        <h2 className="font-display text-section mt-2 font-bold text-tierra">
          {steps[currentStep].title}
        </h2>
        <div className="mt-6">{steps[currentStep].content}</div>
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={onPrevious}
          disabled={currentStep === 0 || isSubmitting}
          className="btn-touch rounded-xl border border-sombra/30 bg-white px-6 text-base font-semibold text-tierra hover:bg-arena disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cielo"
        >
          Anterior
        </button>

        {isLast ? (
          <button
            type="button"
            onClick={onSubmit}
            disabled={isSubmitting || !canProceed}
            className="btn-touch inline-flex items-center justify-center gap-2 rounded-xl bg-urgencia px-8 text-base font-bold text-white hover:bg-urgencia/90 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-urgencia"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
                Enviando...
              </>
            ) : (
              submitLabel
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={onNext}
            disabled={!canProceed || isSubmitting}
            className="btn-touch rounded-xl bg-tierra px-8 text-base font-bold text-white hover:bg-tierra/90 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tierra"
          >
            {nextLabel}
          </button>
        )}
      </div>
    </div>
  );
}
