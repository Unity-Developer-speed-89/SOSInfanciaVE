"use client";

import { useEffect, useState } from "react";
import { Heart, Loader2 } from "lucide-react";
import type { ChildHelpForm } from "@/types";
import { clearFormProgress, loadFormProgress, saveFormProgress } from "@/lib/form-storage";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "sos-soy-un-nino";

const EMPTY: ChildHelpForm = { nombre: "", edad: "", ubicacion: "" };

const AGE_BUTTONS = ["3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"];

export function ChildForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<ChildHelpForm>(EMPTY);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = loadFormProgress<ChildHelpForm>(STORAGE_KEY);
    if (saved) setForm(saved);
  }, []);

  useEffect(() => {
    saveFormProgress(STORAGE_KEY, form);
  }, [form]);

  const canNext =
    (step === 0 && form.nombre.trim()) ||
    (step === 1 && form.edad) ||
    step === 2;

  const handleSubmit = async () => {
    if (!form.ubicacion.trim()) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    clearFormProgress(STORAGE_KEY);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
        <p className="text-6xl mb-6 animate-bounce-soft" aria-hidden>🤗</p>
        <h2 className="font-display text-3xl font-bold text-tierra">
          ¡Ya pediste ayuda!
        </h2>
        <p className="mt-4 text-xl text-sombra leading-relaxed">
          Alguien va a venir a ayudarte pronto.
          <br />
          Quédate donde estás si puedes.
        </p>
      </div>
    );
  }

  const steps = [
    {
      icon: "👋",
      title: "¿Cómo te llamas?",
      content: (
        <input
          type="text"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          autoFocus
          className="btn-touch w-full rounded-2xl border-2 border-naranja-nino/40 bg-white px-6 text-2xl text-tierra focus:border-naranja-nino focus:outline-none focus:ring-4 focus:ring-naranja-nino/20"
          aria-label="Tu nombre"
        />
      ),
    },
    {
      icon: "🎂",
      title: "¿Cuántos años tienes?",
      content: (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {AGE_BUTTONS.map((age) => (
            <button
              key={age}
              type="button"
              onClick={() => setForm({ ...form, edad: age })}
              className={cn(
                "btn-touch rounded-2xl border-2 text-2xl font-bold transition-transform hover:scale-105",
                form.edad === age
                  ? "border-naranja-nino bg-naranja-nino text-white"
                  : "border-sombra/30 bg-white text-tierra"
              )}
            >
              {age}
            </button>
          ))}
        </div>
      ),
    },
    {
      icon: "📍",
      title: "¿Dónde estás ahora?",
      content: (
        <textarea
          value={form.ubicacion}
          onChange={(e) => setForm({ ...form, ubicacion: e.target.value })}
          rows={3}
          placeholder="Ej: En una plaza, cerca de un árbol grande"
          className="w-full rounded-2xl border-2 border-naranja-nino/40 bg-white px-6 py-4 text-xl text-tierra placeholder:text-sombra/50 focus:border-naranja-nino focus:outline-none focus:ring-4 focus:ring-naranja-nino/20"
          aria-label="Dónde estás"
        />
      ),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-center gap-2">
        {steps.map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-3 rounded-full transition-all",
              i === step ? "w-10 bg-naranja-nino" : "w-3 bg-sombra/25",
              i < step && "bg-esperanza"
            )}
            aria-hidden
          />
        ))}
      </div>

      <div className="rounded-3xl bg-white p-6 sm:p-10 shadow-lg text-center">
        <p className="text-6xl mb-6 animate-bounce-soft" aria-hidden>
          {steps[step].icon}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-tierra mb-8">
          {steps[step].title}
        </h2>
        <div className="text-left">{steps[step].content}</div>
      </div>

      <div className="flex flex-col gap-4">
        {step < 2 ? (
          <button
            type="button"
            disabled={!canNext}
            onClick={() => setStep((s) => s + 1)}
            className="btn-touch w-full rounded-2xl bg-tierra py-4 text-xl font-bold text-white disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tierra"
          >
            Siguiente →
          </button>
        ) : (
          <button
            type="button"
            disabled={!form.ubicacion.trim() || isSubmitting}
            onClick={handleSubmit}
            className="btn-touch inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-urgencia py-5 text-2xl font-bold text-white hover:bg-urgencia/90 disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-urgencia"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-7 w-7 animate-spin" aria-hidden />
                Enviando...
              </>
            ) : (
              <>
                <Heart className="h-7 w-7" aria-hidden />
                Pedir ayuda
              </>
            )}
          </button>
        )}

        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="btn-touch text-lg text-sombra underline"
          >
            ← Volver
          </button>
        )}
      </div>
    </div>
  );
}
