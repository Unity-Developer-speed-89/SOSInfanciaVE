"use client";

// SEGURIDAD: La foto facial solo se muestra a coordinadores verificados.
// TODO: verificar rol con auth
import dynamic from "next/dynamic";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import type { Case } from "@/types";
import { CaseAvatar } from "@/components/ui/CaseAvatar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { PrivacyNotice } from "@/components/ui/PrivacyNotice";
import { formatCaseDate, getDescriptionChips } from "@/lib/case-utils";

const CasesMap = dynamic(
  () => import("@/components/map/CasesMap").then((m) => m.CasesMap),
  {
    ssr: false,
    loading: () => <div className="skeleton h-[300px] w-full rounded-xl" />,
  }
);

// TODO: verificar rol con auth de coordinador
const isCoordinator = false;

export function CasoPageClient({ caso }: { caso: Case }) {
  const d = caso.descripcionFisica;
  const chips = getDescriptionChips(caso, 6);
  const hasCoords = caso.lat != null && caso.lng != null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <Link
        href="/buscar"
        className="text-sm font-medium text-blue-mid hover:underline"
      >
        ← Volver a la búsqueda
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[60%_40%]">
        <div>
          {/* SEGURIDAD: foto solo visible para coordinadores verificados */}
          {caso.photoValidation?.hasPhoto && isCoordinator ? (
            <div className="relative h-40 w-40 overflow-hidden rounded-xl">
              <div className="absolute inset-x-0 bottom-0 z-10 bg-black/60 px-2 py-1 text-center text-[11px] text-white">
                🔒 Solo visible para coordinadores
              </div>
              <CaseAvatar
                nombre={caso.nombre}
                edad={d.edad}
                genero={d.genero}
                size={160}
              />
            </div>
          ) : (
            <CaseAvatar
              nombre={caso.nombre}
              edad={d.edad}
              genero={d.genero}
              size={160}
            />
          )}

          <h1 className="mt-4 font-display text-3xl font-bold text-text-primary">
            {caso.nombre}, {d.edad} años
          </h1>
          <div className="mt-2 flex flex-wrap gap-2">
            <StatusBadge status={caso.estado} />
            <VerificationBadge verificado={caso.verificado} />
          </div>

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-border-default bg-surface-card p-4 text-sm">
            <div>
              <dt className="text-text-muted">Última ubicación</dt>
              <dd className="font-medium text-text-primary">{caso.zona}</dd>
            </div>
            <div>
              <dt className="text-text-muted">Reportado por</dt>
              <dd className="font-medium text-text-primary">
                {caso.reportadoPor}
              </dd>
            </div>
            <div>
              <dt className="text-text-muted">Fecha del reporte</dt>
              <dd className="font-medium text-text-primary">
                {formatCaseDate(caso.fechaReporte)}
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <h2 className="text-lg font-semibold text-text-primary">
              Descripción física
            </h2>
            <div className="mt-2 flex flex-wrap gap-2">
              {chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full bg-surface-alt px-3 py-1 text-sm text-text-secondary"
                >
                  {chip}
                </span>
              ))}
            </div>
            {d.senasParticulares && (
              <p className="mt-3 text-sm text-text-secondary">
                <strong>Señas particulares:</strong> {d.senasParticulares}
              </p>
            )}
          </div>

          <div className="mt-6 rounded-xl border-l-4 border-blue-trust bg-blue-soft p-4">
            <p className="font-semibold text-text-primary">
              ¿Tienes información?
            </p>
            <p className="mt-1 text-sm text-text-secondary">
              Si sabes algo sobre {caso.nombre}, cuéntanoslo.
            </p>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-xl border border-border-default bg-surface-card p-4">
            <h3 className="flex items-center gap-2 font-semibold text-text-primary">
              <ShieldCheck className="h-5 w-5 text-blue-trust" aria-hidden />
              Contacto seguro
            </h3>
            <p className="mt-1 text-sm text-text-secondary">
              Solo coordinadores verificados tienen acceso directo.
            </p>
          </div>

          <PrivacyNotice />

          <div className="rounded-xl border border-border-default bg-surface-card p-4">
            <h3 className="font-semibold text-text-primary">Comparte este caso</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={`https://wa.me/?text=⚠️ Ayuda a encontrar a ${caso.nombre}, ${d.edad} años. Última vez visto en ${caso.zona}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-green-hope px-3 py-2 text-sm font-semibold text-white"
              >
                WhatsApp
              </a>
              <span className="rounded-lg border border-border-strong px-3 py-2 text-sm">
                Copiar enlace
              </span>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-border-default">
            {hasCoords ? (
              <CasesMap cases={[caso]} className="!h-[300px] !rounded-none !border-0" />
            ) : (
              <div className="flex h-[300px] items-center justify-center bg-surface-alt text-sm text-text-secondary">
                📍 Ubicación no disponible
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
