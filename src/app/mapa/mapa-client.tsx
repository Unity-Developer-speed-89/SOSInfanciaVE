"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { SmartSearch } from "@/components/search/SmartSearch";
import { getSortedCases } from "@/lib/cases";

const CasesMap = dynamic(
  () => import("@/components/map/CasesMap").then((m) => m.CasesMap),
  {
    ssr: false,
    loading: () => (
      <div className="skeleton h-[300px] w-full rounded-xl lg:h-[500px]" />
    ),
  }
);

const RADIUS_OPTIONS = [0, 5, 10, 25];

export function MapaPageClient() {
  const cases = getSortedCases();
  const [radiusKm, setRadiusKm] = useState(0);
  const [panelOpen, setPanelOpen] = useState(true);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-sm font-medium text-text-secondary">
          Filtrar por radio:
        </label>
        {RADIUS_OPTIONS.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRadiusKm(r)}
            className={`rounded-full border px-3 py-1 text-sm transition-colors ${
              radiusKm === r
                ? "border-blue-trust bg-blue-trust text-white"
                : "border-border-strong text-text-secondary"
            }`}
          >
            {r === 0 ? "Todo Venezuela" : `${r} km`}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPanelOpen((v) => !v)}
          className="ml-auto text-sm font-medium text-blue-mid hover:underline"
        >
          {panelOpen ? "Ocultar búsqueda" : "Mostrar búsqueda"}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <CasesMap cases={cases} radiusKm={radiusKm} showHeatmap showRoute />
        {panelOpen && (
          <div className="rounded-xl border border-border-default bg-surface-card p-4">
            <SmartSearch cases={cases} />
          </div>
        )}
      </div>
    </div>
  );
}
