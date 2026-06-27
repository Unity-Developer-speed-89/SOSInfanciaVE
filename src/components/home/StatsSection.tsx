// TODO: fetch desde /api/stats
import { Activity, Clock, HeartHandshake, Search } from "lucide-react";

const STATS = [
  { label: "Niños buscados", icon: Search, color: "text-red-alert", bg: "bg-red-light" },
  {
    label: "Reencuentros",
    icon: HeartHandshake,
    color: "text-green-hope",
    bg: "bg-green-light",
  },
  {
    label: "Casos activos",
    icon: Activity,
    color: "text-blue-trust",
    bg: "bg-blue-light",
  },
  {
    label: "Tiempo promedio",
    icon: Clock,
    color: "text-amber-warn",
    bg: "bg-amber-light",
  },
];

export function StatsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-border-default bg-surface-card p-5 text-center shadow-card"
          >
            <div
              className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full ${s.bg}`}
            >
              <s.icon className={`h-5 w-5 ${s.color}`} aria-hidden />
            </div>
            <p className="mt-3 text-3xl font-bold text-text-primary">—</p>
            <p className="text-sm text-text-secondary">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-[13px] text-text-muted">
        Las estadísticas se actualizarán en tiempo real.
      </p>
    </section>
  );
}
