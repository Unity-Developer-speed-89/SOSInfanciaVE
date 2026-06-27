"use client";

import dynamic from "next/dynamic";
import { SmartSearch } from "@/components/search/SmartSearch";
import { CASES } from "@/lib/cases";

const CasesMap = dynamic(
  () => import("@/components/map/CasesMap").then((m) => m.CasesMap),
  {
    ssr: false,
    loading: () => (
      <div className="skeleton h-[300px] w-full rounded-xl lg:h-[500px]" />
    ),
  }
);

export function MapaPageClient() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <CasesMap cases={CASES} />
      <div className="rounded-xl border border-border-default bg-surface-card p-4">
        <SmartSearch cases={CASES} />
      </div>
    </div>
  );
}
