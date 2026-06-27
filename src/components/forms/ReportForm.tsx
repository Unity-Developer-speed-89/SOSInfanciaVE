"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { DisappearedReportForm, CaseGender } from "@/types";
import { StepWizard } from "@/components/ui/StepWizard";
import { clearFormProgress, loadFormProgress, saveFormProgress } from "@/lib/form-storage";
import { cn } from "@/lib/utils";
import { Upload, X } from "lucide-react";

const CasesMap = dynamic(
  () => import("@/components/map/CasesMap").then((m) => m.CasesMap),
  { ssr: false, loading: () => <div className="h-48 animate-pulse rounded-xl bg-sombra/10" /> }
);

const STORAGE_KEY = "sos-reportar-desaparecido";

const EMPTY: DisappearedReportForm = {
  nombreMenor: "",
  edad: "",
  sexo: "",
  zona: "",
  descripcion: "",
  ropa: "",
  nombreReportante: "",
  relacion: "",
  telefono: "",
};

const GENDER_OPTIONS: { value: CaseGender; label: string }[] = [
  { value: "niño", label: "Niño" },
  { value: "niña", label: "Niña" },
  { value: "no_especificado", label: "No estoy seguro/a" },
];

function GenderButtons({
  value,
  onChange,
}: {
  value: CaseGender | "";
  onChange: (v: CaseGender) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      {GENDER_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={cn(
            "btn-touch min-w-[7rem] flex-1 rounded-xl border-2 px-4 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cielo",
            value === opt.value
              ? "border-urgencia bg-urgencia/10 text-urgencia"
              : "border-sombra/30 bg-white text-tierra hover:border-sombra/50"
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-sm text-urgencia" role="alert">{message}</p>;
}

export function ReportForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<DisappearedReportForm>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = loadFormProgress<DisappearedReportForm>(STORAGE_KEY);
    if (saved) setForm(saved);
  }, []);

  useEffect(() => {
    saveFormProgress(STORAGE_KEY, form);
  }, [form]);

  const update = (patch: Partial<DisappearedReportForm>) => {
    setForm((f) => ({ ...f, ...patch }));
    setErrors({});
  };

  const validateStep = (s: number): boolean => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!form.nombreMenor.trim()) e.nombreMenor = "Falta el nombre del menor";
      if (!form.edad.trim()) e.edad = "Indica la edad del menor";
      if (!form.sexo) e.sexo = "Selecciona el sexo";
      if (!form.zona.trim()) e.zona = "Indica la última zona donde fue visto";
    }
    if (s === 1) {
      if (!form.descripcion.trim()) e.descripcion = "Describe cómo es el menor";
    }
    if (s === 2) {
      if (!form.nombreReportante.trim()) e.nombreReportante = "Falta tu nombre";
      if (!form.relacion.trim()) e.relacion = "Indica tu relación con el menor";
      if (!form.telefono.trim()) e.telefono = "Necesitamos un teléfono para contactarte";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) setStep((s) => s + 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(2)) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    clearFormProgress(STORAGE_KEY);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="accent-line-esperanza rounded-r-xl bg-white p-8 text-center shadow-sm">
        <p className="text-4xl mb-4" aria-hidden>💚</p>
        <h2 className="font-display text-section font-bold text-tierra">
          Aviso recibido
        </h2>
        <p className="mt-3 text-base text-sombra">
          Tu solicitud fue registrada. Un equipo revisará la información y te
          contactará al número que indicaste. No pierdas la esperanza.
        </p>
      </div>
    );
  }

  const steps = [
    {
      title: "¿A quién buscas?",
      subtitle: "Primero lo más importante",
      content: (
        <div className="space-y-5">
          <div>
            <label htmlFor="nombre-menor" className="mb-1.5 block text-sm font-medium text-tierra">
              Nombre completo del menor
            </label>
            <input
              id="nombre-menor"
              value={form.nombreMenor}
              onChange={(e) => update({ nombreMenor: e.target.value })}
              className="btn-touch w-full rounded-xl border border-sombra/30 px-4 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
            <FieldError message={errors.nombreMenor} />
          </div>

          <div>
            <label htmlFor="edad-menor" className="mb-1.5 block text-sm font-medium text-tierra">
              Edad
            </label>
            <input
              id="edad-menor"
              type="number"
              min={0}
              max={18}
              value={form.edad}
              onChange={(e) => update({ edad: e.target.value })}
              className="btn-touch w-full rounded-xl border border-sombra/30 px-4 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
            <FieldError message={errors.edad} />
          </div>

          <div>
            <span className="mb-2 block text-sm font-medium text-tierra">Sexo</span>
            <GenderButtons value={form.sexo} onChange={(sexo) => update({ sexo })} />
            <FieldError message={errors.sexo} />
          </div>

          <div>
            <label htmlFor="zona-vista" className="mb-1.5 block text-sm font-medium text-tierra">
              Última zona donde fue visto
            </label>
            <input
              id="zona-vista"
              value={form.zona}
              onChange={(e) => update({ zona: e.target.value })}
              placeholder="Ej: Caracas - Petare, cerca del mercado"
              className="btn-touch w-full rounded-xl border border-sombra/30 px-4 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
            <FieldError message={errors.zona} />
          </div>

          <div>
            <p className="mb-2 text-sm text-sombra">
              Toca el mapa para marcar el punto aproximado (opcional)
            </p>
            <CasesMap
              cases={[]}
              interactive
              height="200px"
              selectedLat={form.lat}
              selectedLng={form.lng}
              onLocationSelect={(lat, lng) => update({ lat, lng })}
            />
          </div>
        </div>
      ),
    },
    {
      title: "Cuéntanos más",
      subtitle: "Cualquier detalle ayuda",
      content: (
        <div className="space-y-5">
          <div>
            <label htmlFor="descripcion" className="mb-1.5 block text-sm font-medium text-tierra">
              Descripción física
            </label>
            <textarea
              id="descripcion"
              rows={4}
              value={form.descripcion}
              onChange={(e) => update({ descripcion: e.target.value })}
              className="w-full rounded-xl border border-sombra/30 px-4 py-3 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
            <FieldError message={errors.descripcion} />
          </div>

          <div>
            <label htmlFor="ropa" className="mb-1.5 block text-sm font-medium text-tierra">
              Ropa que llevaba puesta
            </label>
            <input
              id="ropa"
              value={form.ropa}
              onChange={(e) => update({ ropa: e.target.value })}
              className="btn-touch w-full rounded-xl border border-sombra/30 px-4 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
          </div>

          <div>
            <label htmlFor="foto" className="mb-1.5 block text-sm font-medium text-tierra">
              Foto del menor (opcional)
            </label>
            <div className="flex flex-wrap items-center gap-4">
              {form.fotoPreview ? (
                <div className="relative h-24 w-24 overflow-hidden rounded-xl border border-sombra/30">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={form.fotoPreview} alt="Vista previa" className="h-full w-full object-cover" />
                  <button
                    type="button"
                    onClick={() => update({ fotoPreview: undefined })}
                    className="absolute right-1 top-1 rounded-full bg-tierra/80 p-0.5 text-white"
                    aria-label="Quitar foto"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <label className="btn-touch inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-dashed border-sombra/40 bg-arena px-5 text-base font-medium text-tierra hover:border-cielo">
                  <Upload className="h-5 w-5" aria-hidden />
                  Subir foto
                  <input
                    id="foto"
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) update({ fotoPreview: URL.createObjectURL(file) });
                    }}
                  />
                </label>
              )}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "¿Cómo te contactamos?",
      subtitle: "Para darte noticias",
      content: (
        <div className="space-y-5">
          <div>
            <label htmlFor="nombre-reportante" className="mb-1.5 block text-sm font-medium text-tierra">
              Tu nombre
            </label>
            <input
              id="nombre-reportante"
              value={form.nombreReportante}
              onChange={(e) => update({ nombreReportante: e.target.value })}
              className="btn-touch w-full rounded-xl border border-sombra/30 px-4 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
            <FieldError message={errors.nombreReportante} />
          </div>

          <div>
            <label htmlFor="relacion" className="mb-1.5 block text-sm font-medium text-tierra">
              Tu relación con el menor
            </label>
            <input
              id="relacion"
              value={form.relacion}
              onChange={(e) => update({ relacion: e.target.value })}
              placeholder="Ej: madre, padre, tío/a, vecino/a"
              className="btn-touch w-full rounded-xl border border-sombra/30 px-4 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
            <FieldError message={errors.relacion} />
          </div>

          <div>
            <label htmlFor="telefono" className="mb-1.5 block text-sm font-medium text-tierra">
              Teléfono o WhatsApp
            </label>
            <input
              id="telefono"
              type="tel"
              value={form.telefono}
              onChange={(e) => update({ telefono: e.target.value })}
              className="btn-touch w-full rounded-xl border border-sombra/30 px-4 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
            <FieldError message={errors.telefono} />
          </div>

          <p className="rounded-lg bg-arena p-3 text-sm text-sombra">
            Al enviar este aviso, autorizas que tu información sea usada
            únicamente para ayudar a encontrar al menor.
          </p>
        </div>
      ),
    },
  ];

  return (
    <StepWizard
      steps={steps}
      currentStep={step}
      onPrevious={() => setStep((s) => Math.max(0, s - 1))}
      onNext={handleNext}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      submitLabel="Enviar aviso"
    />
  );
}
