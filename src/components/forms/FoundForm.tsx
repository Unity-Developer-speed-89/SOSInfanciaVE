"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { CaseGender, FoundReportForm, HealthStatus } from "@/types";
import { StepWizard } from "@/components/ui/StepWizard";
import { clearFormProgress, loadFormProgress, saveFormProgress } from "@/lib/form-storage";
import { cn } from "@/lib/utils";
import { Upload, X } from "lucide-react";

const CasesMap = dynamic(
  () => import("@/components/map/CasesMap").then((m) => m.CasesMap),
  { ssr: false, loading: () => <div className="h-48 animate-pulse rounded-xl bg-sombra/10" /> }
);

const STORAGE_KEY = "sos-reportar-encontrado";

const EMPTY: FoundReportForm = {
  edadAprox: "",
  sexo: "",
  descripcion: "",
  salud: "",
  zona: "",
  nombreReportante: "",
  telefono: "",
  estaContigo: "",
};

const GENDER_OPTIONS: { value: CaseGender; label: string }[] = [
  { value: "niño", label: "Niño" },
  { value: "niña", label: "Niña" },
  { value: "no_especificado", label: "No estoy seguro/a" },
];

const HEALTH_OPTIONS: { value: HealthStatus; label: string; desc: string }[] = [
  { value: "bien", label: "Bien", desc: "Sin heridas visibles" },
  { value: "herido_leve", label: "Herido leve", desc: "Raspones o golpes menores" },
  { value: "atencion_urgente", label: "Atención urgente", desc: "Necesita médico ya" },
];

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-sm text-urgencia" role="alert">{message}</p>;
}

export function FoundForm() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FoundReportForm>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = loadFormProgress<FoundReportForm>(STORAGE_KEY);
    if (saved) setForm(saved);
  }, []);

  useEffect(() => {
    saveFormProgress(STORAGE_KEY, form);
  }, [form]);

  const update = (patch: Partial<FoundReportForm>) => {
    setForm((f) => ({ ...f, ...patch }));
    setErrors({});
  };

  const validateStep = (s: number): boolean => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!form.edadAprox.trim()) e.edadAprox = "Indica la edad aproximada";
      if (!form.sexo) e.sexo = "Selecciona el sexo";
      if (!form.descripcion.trim()) e.descripcion = "Describe al niño o niña";
      if (!form.salud) e.salud = "Indica su estado de salud";
    }
    if (s === 1) {
      if (!form.zona.trim()) e.zona = "Indica dónde fue hallado";
      if (!form.nombreReportante.trim()) e.nombreReportante = "Falta tu nombre";
      if (!form.telefono.trim()) e.telefono = "Necesitamos un teléfono";
      if (!form.estaContigo) e.estaContigo = "Indica si está contigo ahora";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateStep(1)) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    clearFormProgress(STORAGE_KEY);
    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="accent-line-esperanza rounded-r-xl bg-white p-8 text-center shadow-sm">
        <p className="text-4xl mb-4" aria-hidden>🙏</p>
        <h2 className="font-display text-section font-bold text-tierra">
          Gracias por avisar
        </h2>
        <p className="mt-3 text-base text-sombra">
          Tu aviso puede reunir a una familia. Un equipo se pondrá en contacto
          contigo pronto.
        </p>
      </div>
    );
  }

  const steps = [
    {
      title: "¿Qué sabes del niño?",
      subtitle: "Cada detalle cuenta",
      content: (
        <div className="space-y-5">
          <div>
            <label htmlFor="edad-aprox" className="mb-1.5 block text-sm font-medium text-tierra">
              Edad aproximada
            </label>
            <input
              id="edad-aprox"
              type="number"
              min={0}
              max={18}
              value={form.edadAprox}
              onChange={(e) => update({ edadAprox: e.target.value })}
              className="btn-touch w-full rounded-xl border border-sombra/30 px-4 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
            <FieldError message={errors.edadAprox} />
          </div>

          <div>
            <span className="mb-2 block text-sm font-medium text-tierra">Sexo</span>
            <div className="flex flex-wrap gap-3">
              {GENDER_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update({ sexo: opt.value })}
                  className={cn(
                    "btn-touch min-w-[7rem] flex-1 rounded-xl border-2 px-4 text-base font-semibold",
                    form.sexo === opt.value
                      ? "border-esperanza bg-esperanza/10 text-esperanza"
                      : "border-sombra/30 bg-white text-tierra"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <FieldError message={errors.sexo} />
          </div>

          <div>
            <label htmlFor="desc-encontrado" className="mb-1.5 block text-sm font-medium text-tierra">
              Descripción física
            </label>
            <textarea
              id="desc-encontrado"
              rows={3}
              value={form.descripcion}
              onChange={(e) => update({ descripcion: e.target.value })}
              className="w-full rounded-xl border border-sombra/30 px-4 py-3 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
            <FieldError message={errors.descripcion} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-tierra">
              Estado de salud
            </label>
            <div className="space-y-2">
              {HEALTH_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update({ salud: opt.value })}
                  className={cn(
                    "btn-touch w-full rounded-xl border-2 px-4 py-3 text-left",
                    form.salud === opt.value
                      ? "border-esperanza bg-esperanza/10"
                      : "border-sombra/30 bg-white"
                  )}
                >
                  <span className="block font-semibold text-tierra">{opt.label}</span>
                  <span className="text-sm text-sombra">{opt.desc}</span>
                </button>
              ))}
            </div>
            <FieldError message={errors.salud} />
          </div>

          <div>
            <label htmlFor="foto-encontrado" className="mb-1.5 block text-sm font-medium text-tierra">
              Foto (opcional)
            </label>
            {form.fotoPreview ? (
              <div className="relative inline-block h-24 w-24 overflow-hidden rounded-xl">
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
              <label className="btn-touch inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-dashed border-sombra/40 bg-arena px-5 font-medium">
                <Upload className="h-5 w-5" aria-hidden />
                Subir foto
                <input
                  id="foto-encontrado"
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
      ),
    },
    {
      title: "¿Dónde y cómo contactarte?",
      subtitle: "Para coordinar ayuda",
      content: (
        <div className="space-y-5">
          <div>
            <label htmlFor="zona-hallado" className="mb-1.5 block text-sm font-medium text-tierra">
              Zona o dirección donde fue hallado
            </label>
            <input
              id="zona-hallado"
              value={form.zona}
              onChange={(e) => update({ zona: e.target.value })}
              className="btn-touch w-full rounded-xl border border-sombra/30 px-4 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
            <FieldError message={errors.zona} />
          </div>

          <div>
            <p className="mb-2 text-sm text-sombra">Marca el punto en el mapa</p>
            <CasesMap
              cases={[]}
              interactive
              height="200px"
              selectedLat={form.lat}
              selectedLng={form.lng}
              onLocationSelect={(lat, lng) => update({ lat, lng })}
            />
          </div>

          <div>
            <label htmlFor="nombre-hallador" className="mb-1.5 block text-sm font-medium text-tierra">
              Tu nombre
            </label>
            <input
              id="nombre-hallador"
              value={form.nombreReportante}
              onChange={(e) => update({ nombreReportante: e.target.value })}
              className="btn-touch w-full rounded-xl border border-sombra/30 px-4 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
            <FieldError message={errors.nombreReportante} />
          </div>

          <div>
            <label htmlFor="tel-hallador" className="mb-1.5 block text-sm font-medium text-tierra">
              Teléfono o WhatsApp
            </label>
            <input
              id="tel-hallador"
              type="tel"
              value={form.telefono}
              onChange={(e) => update({ telefono: e.target.value })}
              className="btn-touch w-full rounded-xl border border-sombra/30 px-4 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
            <FieldError message={errors.telefono} />
          </div>

          <div>
            <span className="mb-2 block text-sm font-medium text-tierra">
              ¿Está contigo ahora?
            </span>
            <div className="flex gap-3">
              {(["si", "no"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => update({ estaContigo: v })}
                  className={cn(
                    "btn-touch flex-1 rounded-xl border-2 text-base font-semibold",
                    form.estaContigo === v
                      ? "border-esperanza bg-esperanza/10 text-esperanza"
                      : "border-sombra/30 bg-white text-tierra"
                  )}
                >
                  {v === "si" ? "Sí" : "No"}
                </button>
              ))}
            </div>
            <FieldError message={errors.estaContigo} />
          </div>
        </div>
      ),
    },
  ];

  return (
    <StepWizard
      steps={steps}
      currentStep={step}
      onPrevious={() => setStep((s) => Math.max(0, s - 1))}
      onNext={() => {
        if (validateStep(step)) setStep((s) => s + 1);
      }}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      submitLabel="Enviar aviso"
    />
  );
}
