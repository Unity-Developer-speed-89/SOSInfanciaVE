"use client";

import { useEffect, useState } from "react";

/** Contador en vivo: "Desaparecido hace X horas/minutos". */
export function formatLiveTimeAgo(date: Date): string {
  const diff = Math.max(0, Date.now() - date.getTime());
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "hace menos de 1 minuto";
  if (mins < 60) return `hace ${mins} min`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `hace ${hours} h`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "hace 1 día" : `hace ${days} días`;
}

export function useLiveTimeAgo(date: Date, intervalMs = 30_000): string {
  const [label, setLabel] = useState(() => formatLiveTimeAgo(date));

  useEffect(() => {
    const tick = () => setLabel(formatLiveTimeAgo(date));
    tick();
    const id = setInterval(tick, intervalMs);
    return () => clearInterval(id);
  }, [date, intervalMs]);

  return label;
}
