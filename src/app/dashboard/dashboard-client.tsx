"use client";

import { getDashboardStats } from "@/lib/cases";
import { useAuth } from "@/context/AuthContext";
import {
  Activity,
  CheckCircle2,
  Clock,
  Search,
  Shield,
  Users,
} from "lucide-react";

const CARDS = [
  { key: "totalCasos", label: "Total de casos", icon: Users, color: "text-blue-trust", bg: "bg-blue-light" },
  { key: "casosActivos", label: "Casos activos", icon: Activity, color: "text-red-alert", bg: "bg-red-light" },
  { key: "enInvestigacion", label: "En investigación", icon: Search, color: "text-amber-warn", bg: "bg-amber-light" },
  { key: "reencuentros", label: "Casos resueltos", icon: CheckCircle2, color: "text-green-hope", bg: "bg-green-light" },
  { key: "criticos", label: "Prioridad crítica", icon: Shield, color: "text-red-alert", bg: "bg-red-light" },
  { key: "tiempoPromedio", label: "Tiempo promedio", icon: Clock, color: "text-text-secondary", bg: "bg-surface-alt" },
] as const;

export function DashboardClient() {
  const stats = getDashboardStats();
  const { user, loginVerified, loginUnverified, logout } = useAuth();

  return (
    <div className="space-y-8">
      <div className="rounded-xl border border-border-default bg-surface-card p-4">
        <p className="text-sm text-text-secondary">
          Vista administrativa simulada. Los números se actualizarán cuando
          conectemos la base de datos.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {!user ? (
            <>
              <button type="button" onClick={loginVerified} className="btn-primary text-sm">
                Entrar como coordinador (mock)
              </button>
              <button type="button" onClick={loginUnverified} className="btn-secondary text-sm">
                Entrar como ciudadano (mock)
              </button>
            </>
          ) : (
            <>
              <span className="rounded-full bg-blue-soft px-3 py-1 text-sm text-blue-trust">
                {user.nombre} · {user.status}
              </span>
              <button type="button" onClick={logout} className="btn-secondary text-sm">
                Cerrar sesión
              </button>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CARDS.map((c) => {
          const value = stats[c.key];
          return (
            <div
              key={c.key}
              className="rounded-xl border border-border-default bg-surface-card p-5 shadow-card transition-shadow hover:shadow-md"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-full ${c.bg}`}>
                <c.icon className={`h-5 w-5 ${c.color}`} aria-hidden />
              </div>
              <p className="mt-3 text-3xl font-bold text-text-primary">
                {value ?? "—"}
              </p>
              <p className="text-sm text-text-secondary">{c.label}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
