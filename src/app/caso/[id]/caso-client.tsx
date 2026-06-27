"use client";

// SEGURIDAD: La foto facial solo se muestra a coordinadores verificados.
import dynamic from "next/dynamic";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import type { Case } from "@/types";
import { CaseAvatar } from "@/components/ui/CaseAvatar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { VerificationBadge } from "@/components/ui/VerificationBadge";
import { PriorityBadge } from "@/components/ui/PriorityBadge";
import { LifecycleBadge } from "@/components/ui/LifecycleBadge";
import { LiveTimeCounter } from "@/components/ui/LiveTimeCounter";
import { PrivacyNotice } from "@/components/ui/PrivacyNotice";
import { SecureContactButton } from "@/components/ui/SecureContactButton";
import { FlagReportButton } from "@/components/ui/FlagReportButton";
import { CaseTimeline } from "@/components/ui/CaseTimeline";
import { SharePosterCard } from "@/components/ui/SharePosterCard";
import { PossibleMatchesSection } from "@/components/ui/PossibleMatchesSection";
import {
  HelpCaseButton,
  SimilarSightButton,
} from "@/components/interaction/CaseActions";
import {
  buildDefaultTimeline,
  formatCaseDate,
  getDescriptionChips,
  getMissingSinceDate,
  getReporterStatus,
  maskZone,
} from "@/lib/case-utils";

const CasesMap = dynamic(
  () => import("@/components/map/CasesMap").then((m) => m.CasesMap),
  {
    ssr: false,
    loading: () => <div className="skeleton h-[300px] w-full rounded-xl" />,
  }
);

export function CasoPageClient({ caso }: { caso: Case }) {
  const { user } = useAuth();
  const d = caso.descripcionFisica;
  const chips = getDescriptionChips(caso, 6);
  const hasCoords = caso.lat != null && caso.lng != null;
  const isCoordinator = user?.isCoordinator ?? false;
  const timeline = buildDefaultTimeline(caso);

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
            <PriorityBadge caso={caso} />
            <StatusBadge status={caso.estado} />
            <LifecycleBadge caso={caso} />
            <VerificationBadge status={getReporterStatus(caso)} />
          </div>

          {caso.estado === "buscado" && (
            <LiveTimeCounter
              since={getMissingSinceDate(caso)}
              className="mt-2"
              urgent
            />
          )}

          <dl className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-border-default bg-surface-card p-4 text-sm">
            <div>
              <dt className="text-text-muted">Última ubicación (aprox.)</dt>
              <dd className="font-medium text-text-primary">
                {maskZone(caso.zona)}
              </dd>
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

          <section className="mt-6" aria-labelledby="desc-heading">
            <h2 id="desc-heading" className="text-lg font-semibold text-text-primary">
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
          </section>

          <section className="mt-6" aria-labelledby="timeline-heading">
            <h2 id="timeline-heading" className="text-lg font-semibold text-text-primary">
              Línea de tiempo
            </h2>
            <div className="mt-4 rounded-xl border border-border-default bg-surface-card p-4">
              <CaseTimeline events={timeline} />
            </div>
          </section>

          <div className="mt-6 space-y-3">
            <SimilarSightButton caso={caso} />
            <HelpCaseButton caso={caso} />
            <FlagReportButton
              caseId={caso.id}
              initialCount={caso.reportesFalsos ?? 0}
            />
          </div>
        </div>

        <aside className="space-y-4">
          <PrivacyNotice />

          <div className="rounded-xl border border-border-default bg-surface-card p-4">
            <h3 className="font-semibold text-text-primary">Contacto seguro</h3>
            <SecureContactButton caseId={caso.id} className="mt-3" />
          </div>

          <SharePosterCard caso={caso} />

          <PossibleMatchesSection caso={caso} />

          <div className="overflow-hidden rounded-xl border border-border-default">
            {hasCoords ? (
              <CasesMap
                cases={[caso]}
                className="!h-[300px] !rounded-none !border-0"
                showRoute
              />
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
