"use client";

import { useEffect, useState } from "react";

interface StatsCounterProps {
  reportados: number;
  encontrados: number;
  reunificados: number;
}

function useCountUp(target: number, duration = 1200) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target === 0) return;
    const start = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return count;
}

export function StatsCounter({ reportados, encontrados, reunificados }: StatsCounterProps) {
  const cReportados = useCountUp(reportados);
  const cEncontrados = useCountUp(encontrados);
  const cReunificados = useCountUp(reunificados);

  const items = [
    { label: "Reportados", value: cReportados, color: "text-white" },
    { label: "Encontrados", value: cEncontrados, color: "text-esperanza" },
    { label: "Reunificados", value: cReunificados, color: "text-cielo" },
  ];

  return (
    <div className="mt-10 grid grid-cols-3 gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:gap-6 sm:p-6">
      {items.map((item) => (
        <div key={item.label} className="text-center">
          <p className={`font-display text-3xl font-black sm:text-4xl ${item.color}`}>
            {item.value}
          </p>
          <p className="mt-1 text-xs font-medium uppercase tracking-wide text-white/70 sm:text-sm">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
