"use client";

// TODO: conectar marcadores a GET /api/cases/geo
import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import type { Case } from "@/types";

interface CasesMapProps {
  cases?: Case[];
  className?: string;
}

export function CasesMap({ cases = [], className }: CasesMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: "https://tiles.stadiamaps.com/styles/alidade_smooth.json",
      center: [-66.5897, 7.4013],
      zoom: 6,
    });
    map.addControl(new maplibregl.NavigationControl(), "top-right");
    map.addControl(
      new maplibregl.GeolocateControl({
        positionOptions: { enableHighAccuracy: true },
        trackUserLocation: true,
      }),
      "top-right"
    );
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    cases.forEach((c) => {
      if (c.lat == null || c.lng == null) return;
      const el = document.createElement("div");
      el.style.width = "16px";
      el.style.height = "16px";
      el.style.borderRadius = "50%";
      el.style.background = c.estado === "buscado" ? "#DC2626" : "#16A34A";
      el.style.border = "2px solid white";
      if (c.estado === "buscado") el.className = "pulse-ring";

      new maplibregl.Marker({ element: el })
        .setLngLat([c.lng, c.lat])
        .setPopup(
          new maplibregl.Popup({ offset: 16 }).setHTML(
            `<strong>${c.nombre}</strong><br/>${c.zona}`
          )
        )
        .addTo(map);
    });
  }, [cases]);

  return (
    <div
      className={`relative h-[300px] w-full overflow-hidden rounded-xl border border-border-default lg:h-[500px] ${
        className ?? ""
      }`}
    >
      <div ref={containerRef} className="h-full w-full" />

      {cases.length === 0 && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-surface-card/95 px-4 py-3 text-center text-sm text-text-secondary shadow-md">
          Los casos aparecerán aquí al ser reportados
        </div>
      )}

      <div className="absolute bottom-3 left-3 z-10 flex gap-3 rounded-lg bg-surface-card/95 px-3 py-1.5 text-xs text-text-secondary shadow-sm">
        <span>🔴 Buscado</span>
        <span>🟢 Encontrado</span>
      </div>
    </div>
  );
}
