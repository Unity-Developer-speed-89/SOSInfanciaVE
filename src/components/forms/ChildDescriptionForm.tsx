"use client";

// PROTECCIÓN INFANTIL: Sistema de identificación sin fotos.
import { useState } from "react";
import { Sparkles } from "lucide-react";
import type {
  CabelloColor,
  CabelloLargo,
  CaseGender,
  Complexion,
  Estatura,
  HablaNivel,
  PhysicalDescription,
} from "@/types";
import { EMPTY_PHYSICAL } from "@/types";
import { SKIN_TONES } from "@/lib/case-utils";
import { generateDescriptionFromInputs } from "@/lib/ai-simulated";
import { cn } from "@/lib/utils";

const COLORS = [
  { label: "Rojo", value: "#DC2626" },
  { label: "Azul", value: "#2563EB" },
  { label: "Verde", value: "#16A34A" },
  { label: "Amarillo", value: "#EAB308" },
  { label: "Negro", value: "#111827" },
  { label: "Blanco", value: "#F9FAFB" },
  { label: "Gris", value: "#6B7280" },
  { label: "Rosado", value: "#EC4899" },
  { label: "Naranja", value: "#EA580C" },
  { label: "Morado", value: "#7C3AED" },
];

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1.5 text-sm transition-colors",
        active
          ? "border-blue-trust bg-blue-trust text-white"
          : "border-border-strong bg-surface-card text-text-secondary hover:border-blue-trust/40"
      )}
    >
      {children}
    </button>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <p className="text-sm font-medium text-text-primary">{label}</p>
      {children}
    </div>
  );
}

interface ChildDescriptionFormProps {
  onChange: (desc: Partial<PhysicalDescription>) => void;
  compact?: boolean;
}

export function ChildDescriptionForm({
  onChange,
  compact = false,
}: ChildDescriptionFormProps) {
  const [desc, setDesc] = useState<PhysicalDescription>(EMPTY_PHYSICAL);
  const [aiDescription, setAiDescription] = useState("");

  const update = (patch: Partial<PhysicalDescription>) => {
    const next = { ...desc, ...patch };
    setDesc(next);
    onChange(next);
  };

  const handleGenerateDescription = () => {
    setAiDescription(generateDescriptionFromInputs(desc));
  };

  const generos: { v: CaseGender; l: string }[] = [
    { v: "niño", l: "Niño" },
    { v: "niña", l: "Niña" },
    { v: "no_especificado", l: "No sé / prefiero no decir" },
  ];

  return (
    <div className="space-y-5">
      {!compact && (
        <div>
          <h3 className="text-lg font-semibold text-text-primary">
            Describe al niño o niña
          </h3>
          <p className="text-sm text-text-secondary">
            Esta información ayuda a identificarlo. No publicamos fotos para
            proteger su privacidad.
          </p>
          <button
            type="button"
            onClick={handleGenerateDescription}
            className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-blue-trust/30 bg-blue-soft px-3 py-1.5 text-xs font-semibold text-blue-trust transition-colors hover:bg-blue-light"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            Generar descripción automática (simulada)
          </button>
          {aiDescription && (
            <p className="mt-2 rounded-lg bg-surface-alt p-2 text-xs text-text-secondary">
              {aiDescription}
            </p>
          )}
        </div>
      )}

      <Field label={`Edad: ${desc.edad} años`}>
        <input
          type="range"
          min={0}
          max={17}
          value={desc.edad}
          onChange={(e) => update({ edad: Number(e.target.value) })}
          className="w-full accent-blue-trust"
        />
        <div className="flex justify-between text-[11px] text-text-muted">
          <span>Bebé</span>
          <span>Preescolar</span>
          <span>Escolar</span>
          <span>Adolescente</span>
        </div>
      </Field>

      <Field label="Género">
        <div className="flex flex-wrap gap-2">
          {generos.map((g) => (
            <Pill
              key={g.v}
              active={desc.genero === g.v}
              onClick={() => update({ genero: g.v })}
            >
              {g.l}
            </Pill>
          ))}
        </div>
      </Field>

      <Field label="Tono de piel aproximado">
        <div className="flex gap-2">
          {SKIN_TONES.map((tone, i) => {
            const value = (i + 1) as 1 | 2 | 3 | 4 | 5;
            const active = desc.tonoPiel === value;
            return (
              <button
                key={tone}
                type="button"
                onClick={() => update({ tonoPiel: value })}
                aria-label={`Tono ${value}`}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full ring-offset-2 transition-all",
                  active && "ring-2 ring-blue-trust"
                )}
                style={{ background: tone }}
              >
                {active && <span className="text-white">✓</span>}
              </button>
            );
          })}
        </div>
      </Field>

      {!compact && (
        <>
          <Field label="Estatura">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["muy_pequeno", "Muy pequeño"],
                  ["pequeno", "Pequeño"],
                  ["mediano", "Mediano"],
                  ["alto", "Alto para su edad"],
                ] as [Estatura, string][]
              ).map(([v, l]) => (
                <Pill
                  key={v}
                  active={desc.estatura === v}
                  onClick={() => update({ estatura: v })}
                >
                  {l}
                </Pill>
              ))}
            </div>
          </Field>

          <Field label="Complexión">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["delgado", "Delgado"],
                  ["normal", "Normal"],
                  ["robusto", "Robusto"],
                ] as [Complexion, string][]
              ).map(([v, l]) => (
                <Pill
                  key={v}
                  active={desc.complexion === v}
                  onClick={() => update({ complexion: v })}
                >
                  {l}
                </Pill>
              ))}
            </div>
          </Field>

          <Field label="Color de cabello">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["negro", "⬛ Negro"],
                  ["castano", "🟫 Castaño"],
                  ["rubio", "🟨 Rubio"],
                  ["rojizo", "🔴 Rojizo"],
                  ["canoso", "⬜ Blanco"],
                  ["otro", "Otro"],
                ] as [CabelloColor, string][]
              ).map(([v, l]) => (
                <Pill
                  key={v}
                  active={desc.cabelloColor === v}
                  onClick={() => update({ cabelloColor: v })}
                >
                  {l}
                </Pill>
              ))}
            </div>
          </Field>

          <Field label="Largo del cabello">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["muy_corto", "Muy corto"],
                  ["corto", "Corto"],
                  ["mediano", "Mediano"],
                  ["largo", "Largo"],
                ] as [CabelloLargo, string][]
              ).map(([v, l]) => (
                <Pill
                  key={v}
                  active={desc.cabelloLargo === v}
                  onClick={() => update({ cabelloLargo: v })}
                >
                  {l}
                </Pill>
              ))}
            </div>
          </Field>
        </>
      )}

      <Field
        label={compact ? "Color de ropa (parte superior)" : "Parte superior — color"}
      >
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => update({ ropaSupColor: c.label })}
              aria-label={c.label}
              className={cn(
                "h-8 w-8 rounded-full border border-border-default ring-offset-2 transition-all",
                desc.ropaSupColor === c.label && "ring-2 ring-blue-trust"
              )}
              style={{ background: c.value }}
            />
          ))}
        </div>
      </Field>

      {!compact && (
        <Field label="Parte inferior — color">
          <div className="flex flex-wrap gap-2">
            {COLORS.map((c) => (
              <button
                key={c.value}
                type="button"
                onClick={() => update({ ropaInfColor: c.label })}
                aria-label={c.label}
                className={cn(
                  "h-8 w-8 rounded-full border border-border-default ring-offset-2 transition-all",
                  desc.ropaInfColor === c.label && "ring-2 ring-blue-trust"
                )}
                style={{ background: c.value }}
              />
            ))}
          </div>
        </Field>
      )}

      <Field label="Señas particulares">
        <textarea
          maxLength={compact ? 150 : 300}
          rows={2}
          onChange={(e) => update({ senasParticulares: e.target.value })}
          placeholder="Ej: lunar en mejilla, cicatriz en rodilla, usa lentes, tiene aparato dental..."
          className="w-full rounded-lg border border-border-default bg-white px-3 py-2 text-sm text-text-primary"
        />
        <p className="text-[11px] text-text-muted">
          Esta información es muy valiosa para identificarlo.
        </p>
      </Field>

      {!compact && (
        <>
          <Field label="¿Habla?">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["bien", "Sí, habla bien"],
                  ["poco", "Habla poco"],
                  ["no_habla", "No habla / muy pequeño"],
                ] as [HablaNivel, string][]
              ).map(([v, l]) => (
                <Pill
                  key={v}
                  active={desc.habla === v}
                  onClick={() => update({ habla: v })}
                >
                  {l}
                </Pill>
              ))}
            </div>
          </Field>

          <Field label="¿Menciona algún nombre?">
            <input
              type="text"
              maxLength={80}
              onChange={(e) => update({ mencionaNombre: e.target.value })}
              placeholder="Ej: pregunta por 'mamá Carmen'"
              className="w-full rounded-lg border border-border-default bg-white px-3 py-2 text-sm text-text-primary"
            />
          </Field>
        </>
      )}
    </div>
  );
}
