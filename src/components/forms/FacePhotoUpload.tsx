"use client";

// PROTECCIÓN INFANTIL: Solo se permite foto del rostro.
// Flujo de 4 pantallas con validación técnica y confirmación explícita.
// La foto NUNCA aparece en listados públicos.
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Phase = "instructions" | "selecting" | "preview" | "confirmed";

const MAX_BYTES = 5 * 1024 * 1024;
const MIN_DIM = 200;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

interface FacePhotoUploadProps {
  onPhotoAccepted: (file: File) => void;
  onPhotoRejected: (reason: string) => void;
}

export function FacePhotoUpload({
  onPhotoAccepted,
  onPhotoRejected,
}: FacePhotoUploadProps) {
  const [phase, setPhase] = useState<Phase>("instructions");
  const [countdown, setCountdown] = useState(3);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [ratioWarning, setRatioWarning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (phase !== "instructions") return;
    setCountdown(3);
    const timer = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(timer);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === "selecting") {
      fileInputRef.current?.click();
    }
  }, [phase]);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const reject = (reason: string) => {
    onPhotoRejected(reason);
    setPhase("instructions");
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) {
      setPhase("instructions");
      return;
    }

    if (f.size > MAX_BYTES) {
      reject("La foto es muy pesada. Máximo 5MB permitido.");
      return;
    }
    if (!ALLOWED.includes(f.type)) {
      reject("Solo se permiten fotos en JPG, PNG o WebP.");
      return;
    }

    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      if (img.width < MIN_DIM || img.height < MIN_DIM) {
        URL.revokeObjectURL(url);
        reject("La foto es muy pequeña o poco clara.");
        return;
      }
      const ratio = img.width / img.height;
      setRatioWarning(ratio < 0.5 || ratio > 2.0);
      setFile(f);
      setPreviewUrl(url);
      setConfirmed(false);
      setPhase("preview");
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject("No pudimos leer la imagen. Intenta con otra.");
    };
    img.src = url;
  };

  if (phase === "instructions") {
    return (
      <div className="space-y-2">
        <p className="text-sm font-semibold text-text-primary">
          📸 Foto del rostro (opcional)
        </p>

        <div className="rounded-lg border-l-4 border-green-hope bg-green-light p-3">
          <p className="text-sm font-semibold text-green-hope">
            ✅ Solo debes subir:
          </p>
          <ul className="mt-1 list-inside list-disc text-[13px] text-text-secondary">
            <li>La cara del niño o niña</li>
            <li>Foto clara y reconocible</li>
            <li>Imagen reciente si tienes</li>
          </ul>
        </div>

        <div className="rounded-lg border-l-4 border-red-alert bg-red-light p-3">
          <p className="text-sm font-semibold text-red-alert">❌ NO subas fotos de:</p>
          <ul className="mt-1 list-inside list-disc text-[13px] text-text-secondary">
            <li>Heridas, golpes o lesiones</li>
            <li>Cuerpo completo</li>
            <li>Situaciones de emergencia</li>
            <li>Imágenes perturbadoras</li>
          </ul>
        </div>

        <div className="rounded-lg border-l-4 border-blue-trust bg-blue-soft p-3">
          <p className="text-[13px] text-text-secondary">
            🔒 La foto solo será visible para coordinadores verificados. No se
            publicará abiertamente.
          </p>
        </div>

        <button
          type="button"
          disabled={countdown > 0}
          onClick={() => setPhase("selecting")}
          className={cn(
            "btn-primary w-full transition-opacity",
            countdown > 0 && "cursor-not-allowed opacity-50"
          )}
        >
          {countdown > 0
            ? `Entendido, subir foto — espera ${countdown}...`
            : "Entendido, subir foto"}
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          capture="user"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    );
  }

  if (phase === "selecting") {
    return (
      <div className="rounded-lg bg-surface-alt p-4 text-center text-sm text-text-secondary">
        Esperando que selecciones una foto…
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          capture="user"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    );
  }

  if (phase === "preview" && previewUrl) {
    return (
      <div className="space-y-3">
        <p className="text-sm font-semibold text-text-primary">
          Vista previa de la foto
        </p>

        {ratioWarning && (
          <div className="rounded-lg border-l-4 border-amber-warn bg-amber-light p-3 text-[13px] text-amber-warn">
            ⚠️ Esta foto parece ser de cuerpo completo. Por favor sube solo el
            rostro del niño.
          </div>
        )}

        <div className="mx-auto h-[200px] w-[200px] overflow-hidden rounded-lg border border-border-default">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt="Vista previa del rostro"
            className="h-full w-full object-cover object-center"
          />
        </div>

        <p className="text-center text-[13px] text-green-hope">
          ✅ Solo se procesará el área del rostro
        </p>

        <label className="flex items-start gap-2 text-[13px] text-text-secondary">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-0.5"
          />
          Confirmo que esta foto muestra solo el rostro del niño o niña, sin
          heridas ni imágenes perturbadoras visibles.
        </label>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPhase("instructions")}
            className="btn-secondary flex-1"
          >
            Cambiar foto
          </button>
          <button
            type="button"
            disabled={!confirmed}
            onClick={() => {
              if (file) onPhotoAccepted(file);
              setPhase("confirmed");
            }}
            className="btn-primary flex-1 disabled:opacity-50"
          >
            Usar esta foto →
          </button>
        </div>
      </div>
    );
  }

  if (phase === "confirmed" && previewUrl) {
    return (
      <div className="space-y-3 rounded-lg border border-green-hope/30 bg-green-light/40 p-4">
        <div className="flex items-center gap-3">
          <div className="h-[60px] w-[60px] overflow-hidden rounded-lg border border-border-default">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="Foto agregada"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <p className="text-sm font-semibold text-green-hope">✅ Foto agregada</p>
        </div>

        <p className="text-[13px] text-text-secondary">
          🔒 Esta foto está protegida. Solo la verán coordinadores verificados.
          No aparecerá en búsquedas públicas abiertas. Puedes solicitar su
          eliminación en cualquier momento.
        </p>

        <button
          type="button"
          onClick={() => setPhase("instructions")}
          className="btn-secondary w-full"
        >
          Cambiar foto
        </button>
      </div>
    );
  }

  return null;
}
