"use client";

import { SmartSearch } from "@/components/search/SmartSearch";
import { NotificationSignup } from "@/components/ui/NotificationSignup";
import { getSortedCases } from "@/lib/cases";

export default function BuscarPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-text-primary">
          Buscar niños
        </h1>
        <p className="mt-2 text-base text-text-secondary">
          Busca por nombre, ciudad, edad o descripción. Si reconoces a alguien,
          avísanos.
        </p>
      </div>

      <SmartSearch cases={getSortedCases()} />

      <div className="mt-12">
        <NotificationSignup variant="full" />
      </div>
    </div>
  );
}
