import type { Metadata } from "next";
import { DashboardClient } from "./dashboard-client";

export const metadata: Metadata = {
  title: "Panel de coordinación",
  description: "Vista administrativa simulada de casos SOS Infancia VE.",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <h1 className="font-display text-3xl font-bold text-text-primary">
        Panel de coordinación
      </h1>
      <p className="mt-2 text-text-secondary">
        Resumen operativo para coordinadores. Datos en tiempo real al conectar
        el backend.
      </p>
      <div className="mt-8">
        <DashboardClient />
      </div>
    </div>
  );
}
