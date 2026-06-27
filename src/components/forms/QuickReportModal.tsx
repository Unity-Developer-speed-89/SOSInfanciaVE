"use client";

// TODO: conectar a endpoint POST /api/cases
import { useEffect, useState } from "react";
import {
  ChevronDown,
  Loader2,
  MapPin,
  X,
} from "lucide-react";
import type {
  PhysicalDescription,
  QuickReportType,
  Reporter,
} from "@/types";
import { FacePhotoUpload } from "@/components/forms/FacePhotoUpload";
import { ChildDescriptionForm } from "@/components/forms/ChildDescriptionForm";
import { Toast, type ToastType } from "@/components/ui/Toast";
import { useReportDraft } from "@/hooks/useReportDraft";
import { maskZone } from "@/lib/zone-utils";
import { cn } from "@/lib/utils";

type Status = "form" | "loading" | "success" | "error";

const RELACIONES = ["Padre/Madre", "Familiar", "Vecino", "Autoridad", "Otro"];

function formatPhoneVE(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 4) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 4)}-${digits.slice(4)}`;
  return `${digits.slice(0, 4)}-${digits.slice(4, 7)}-${digits.slice(7)}`;
}

interface QuickReportModalProps {
  type: QuickReportType;
  onClose: () => void;
  prefillZona?: string;
  relatedCaseName?: string;
}

export function QuickReportModal({
  type,
  onClose,
  prefillZona,
  relatedCaseName,
}: QuickReportModalProps) {
  const { loadDraft, saveDraft, clearDraft } = useReportDraft();
  const [step, setStep] = useState(1);
  const [reportType, setReportType] = useState<QuickReportType>(type);
  const [status, setStatus] = useState<Status>("form");
  const [toast, setToast] = useState<{ msg: string; type: ToastType } | null>(
    null
  );
  const [draftRestored, setDraftRestored] = useState(false);

  const [photoExpanded, setPhotoExpanded] = useState(false);
  const [, setPhoto] = useState<File | null>(null);
  const [, setDesc] = useState<Partial<PhysicalDescription>>({});

  const [location, setLocation] = useState(prefillZona ?? "");
  const [geoOk, setGeoOk] = useState(false);
  const [eventAt] = useState(() => new Date().toISOString());

  const [reporter, setReporter] = useState<Reporter>({
    nombre: "",
    telefono: "",
    relacion: "",
  });
  const [extra, setExtra] = useState(
    relatedCaseName ? `Información sobre caso de ${relatedCaseName}` : ""
  );
  const [accepted, setAccepted] = useState(false);

  // Restaurar borrador guardado automáticamente
  useEffect(() => {
    const draft = loadDraft();
    if (!draft) return;
    setStep(draft.step);
    setReportType(draft.reportType);
    setLocation(draft.location || prefillZona || "");
    setGeoOk(draft.geoOk);
    setReporter(draft.reporter);
    setExtra(draft.extra);
    setDraftRestored(true);
  }, [loadDraft, prefillZona]);

  // Guardado automático en localStorage
  useEffect(() => {
    if (status !== "form") return;
    saveDraft({
      step,
      reportType,
      location,
      geoOk,
      reporter,
      extra,
      eventAt,
      savedAt: new Date().toISOString(),
    });
  }, [step, reportType, location, geoOk, reporter, extra, eventAt, status, saveDraft]);

  const accent = reportType === "encontrado" ? "green-hope" : "red-alert";

  const showToast = (msg: string, t: ToastType) => setToast({ msg, type: t });

  const getLocation = () => {
    if (!navigator.geolocation) {
      showToast("Tu dispositivo no permite geolocalización.", "error");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        setGeoOk(true);
        setLocation(maskZone("Ubicación aproximada obtenida"));
      },
      () => showToast("No pudimos obtener tu ubicación. Escríbela abajo.", "error")
    );
  };

  const handleSubmit = async () => {
    if (!reporter.nombre || !reporter.telefono || !accepted) {
      showToast("Completa los campos requeridos.", "error");
      return;
    }
    setStatus("loading");
    // TODO: conectar a POST /api/cases
    await new Promise((r) => setTimeout(r, 1500));
    clearDraft();
    setStatus("success");
    showToast("¡Gracias! Tu ayuda puede reunir a una familia.", "success");
  };

  const canNext =
    (step === 1 && reportType) ||
    step === 2 ||
    (step === 3 && (geoOk || location.trim())) ||
    step === 4;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-surface-card shadow-[var(--shadow-lg)] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-border-default p-4">
          <div className="flex items-center gap-2">
            {step > 1 && status === "form" && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="text-sm text-text-secondary hover:text-text-primary"
              >
                ← Atrás
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-lg p-1 text-text-secondary hover:bg-surface-alt"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        {status === "form" && (
          <div className="border-b border-border-default px-4 pb-3">
            <div className="flex items-center gap-1.5">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={cn(
                    "h-1.5 flex-1 rounded-full transition-colors",
                    s <= step ? "bg-blue-trust" : "bg-border-strong"
                  )}
                />
              ))}
            </div>
            <p className="mt-2 text-center text-xs text-text-muted">
              Paso {step} de 4 · ⏱ ~30 segundos
              {draftRestored && " · Borrador recuperado"}
            </p>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4">
          {status === "loading" && (
            <div className="flex flex-col items-center gap-3 py-12 text-text-secondary">
              <Loader2 className="h-8 w-8 animate-spin text-blue-trust" aria-hidden />
              Estamos enviando tu ayuda...
            </div>
          )}

          {status === "success" && (
            <div className="flex flex-col items-center gap-3 py-8 text-center">
              <div className="animate-scale-in text-6xl">✅</div>
              <h3 className="text-xl font-semibold text-text-primary">
                ¡Gracias por ayudar!
              </h3>
              <p className="text-sm text-text-secondary">
                Recibimos tu reporte. Cuando conectemos la base de datos,
                tendrás un número de caso para compartir.
              </p>
              <a
                href="https://wa.me/?text=⚠️ Ayuda a encontrar a un niño. SOS Infancia VE."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 w-full rounded-lg bg-green-hope py-3 font-semibold text-white"
              >
                Compartir este caso
              </a>
              <button
                type="button"
                onClick={onClose}
                className="btn-secondary w-full"
              >
                Cerrar
              </button>
            </div>
          )}

          {status === "error" && (
            <div className="flex flex-col items-center gap-3 py-8 text-center">
              <div className="text-6xl">❌</div>
              <h3 className="text-xl font-semibold text-text-primary">
                Ocurrió un error al enviar el reporte.
              </h3>
              <p className="text-sm text-text-secondary">
                Verifica tu conexión e intenta de nuevo.
              </p>
              <button
                type="button"
                onClick={() => setStatus("form")}
                className="btn-primary w-full"
              >
                Intentar de nuevo
              </button>
            </div>
          )}

          {status === "form" && step === 1 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-text-primary">
                ¿Qué pasó?
              </h3>
              <button
                type="button"
                onClick={() => {
                  setReportType("desaparecido");
                  setStep(2);
                }}
                className={cn(
                  "flex h-20 w-full items-center justify-center rounded-xl border-2 text-lg font-semibold transition-colors",
                  reportType === "desaparecido"
                    ? "border-red-alert bg-red-light text-red-alert"
                    : "border-border-default text-text-primary"
                )}
              >
                🔴 Perdí / busco a un niño
              </button>
              <button
                type="button"
                onClick={() => {
                  setReportType("encontrado");
                  setStep(2);
                }}
                className={cn(
                  "flex h-20 w-full items-center justify-center rounded-xl border-2 text-lg font-semibold transition-colors",
                  reportType === "encontrado"
                    ? "border-green-hope bg-green-light text-green-hope"
                    : "border-border-default text-text-primary"
                )}
              >
                🟢 Encontré a un niño
              </button>
            </div>
          )}

          {status === "form" && step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-text-primary">
                Ayúdanos a identificarlo
              </h3>

              <div className="rounded-r-lg border-l-4 border-blue-trust bg-blue-soft p-3 text-sm text-text-secondary">
                ℹ️ No publicamos fotos de menores para proteger su privacidad y
                dignidad.
              </div>

              <div className="rounded-lg border border-border-default">
                <button
                  type="button"
                  onClick={() => setPhotoExpanded((v) => !v)}
                  className="flex w-full items-center justify-between p-3 text-sm font-medium text-text-primary"
                >
                  📸 Agregar foto del rostro (opcional)
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      photoExpanded && "rotate-180"
                    )}
                    aria-hidden
                  />
                </button>
                {photoExpanded ? (
                  <div className="border-t border-border-default p-3">
                    <FacePhotoUpload
                      onPhotoAccepted={(f) => setPhoto(f)}
                      onPhotoRejected={(r) => showToast(r, "error")}
                    />
                  </div>
                ) : (
                  <div className="border-t border-border-default bg-green-light/40 p-3 text-[13px] text-green-hope">
                    ✅ La descripción es igual de útil que una foto.
                  </div>
                )}
              </div>

              <ChildDescriptionForm compact onChange={(d) => setDesc(d)} />
            </div>
          )}

          {status === "form" && step === 3 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-text-primary">
                ¿Dónde fue?
              </h3>
              <p className="text-xs text-text-muted">
                Fecha y hora del evento:{" "}
                {new Date(eventAt).toLocaleString("es-VE")}
              </p>
              <button
                type="button"
                onClick={getLocation}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-border-strong py-3 font-semibold text-text-primary"
              >
                <MapPin className="h-4 w-4" aria-hidden /> Usar mi ubicación actual
              </button>
              {geoOk && (
                <p className="text-sm font-medium text-green-hope">
                  📍 Ubicación obtenida ✓
                </p>
              )}
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(maskZone(e.target.value))}
                placeholder="Ej: Petare, Caracas"
                className="w-full rounded-lg border border-border-default bg-white px-3 py-2 text-sm"
              />
              <p className="text-[11px] text-text-muted">
                Solo se mostrará el sector, no tu dirección exacta.
              </p>
            </div>
          )}

          {status === "form" && step === 4 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-text-primary">
                Tus datos de contacto
              </h3>
              <input
                type="text"
                value={reporter.nombre}
                onChange={(e) =>
                  setReporter({ ...reporter, nombre: e.target.value })
                }
                placeholder="Nombre completo"
                className="w-full rounded-lg border border-border-default bg-white px-3 py-2 text-sm"
              />
              <input
                type="tel"
                value={reporter.telefono}
                onChange={(e) =>
                  setReporter({
                    ...reporter,
                    telefono: formatPhoneVE(e.target.value),
                  })
                }
                placeholder="04XX-XXX-XXXX"
                className="w-full rounded-lg border border-border-default bg-white px-3 py-2 text-sm"
              />
              <div className="flex flex-wrap gap-2">
                {RELACIONES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setReporter({ ...reporter, relacion: r })}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-sm transition-colors",
                      reporter.relacion === r
                        ? "border-blue-trust bg-blue-trust text-white"
                        : "border-border-strong text-text-secondary"
                    )}
                  >
                    {r}
                  </button>
                ))}
              </div>
              <textarea
                maxLength={200}
                rows={2}
                value={extra}
                onChange={(e) => setExtra(e.target.value)}
                placeholder="Ej: Niño de 6 años, camisa azul, pelo negro..."
                className="w-full rounded-lg border border-border-default bg-white px-3 py-2 text-sm"
              />
              <label className="flex items-start gap-2 text-[13px] text-text-secondary">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="mt-0.5"
                />
                Acepto que esta información sea compartida para ayudar.
              </label>
            </div>
          )}
        </div>

        {status === "form" && (
          <div className="border-t border-border-default p-4">
            {step < 4 ? (
              <button
                type="button"
                disabled={!canNext}
                onClick={() => setStep((s) => s + 1)}
                className="btn-primary w-full disabled:opacity-50"
                style={{ background: `var(--${accent})` }}
              >
                Continuar →
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="btn-primary w-full"
                style={{ background: `var(--${accent})` }}
              >
                Ayudar a encontrar
              </button>
            )}
          </div>
        )}
      </div>

      {toast && (
        <Toast
          message={toast.msg}
          type={toast.type}
          onDismiss={() => setToast(null)}
        />
      )}
    </div>
  );
}
