"use client";

// TODO: conectar marcadores a GET /api/cases/geo
import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import type { Case } from "@/types";
import { inferPriority, PRIORITY_CONFIG } from "@/lib/priority-utils";
import { maskZone } from "@/lib/zone-utils";

interface CasesMapProps {
  cases?: Case[];
  className?: string;
  /** Radio de filtro en km (0 = sin filtro). */
  radiusKm?: number;
  /** Centro para filtro por radio (usuario o Venezuela). */
  centerLngLat?: [number, number];
  showHeatmap?: boolean;
  showRoute?: boolean;
}

function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function CasesMap({
  cases = [],
  className,
  radiusKm = 0,
  centerLngLat = [-66.5897, 7.4013],
  showHeatmap = true,
  showRoute = true,
}: CasesMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: "https://tiles.stadiamaps.com/styles/alidade_smooth.json",
      center: centerLngLat,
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
    map.on("load", () => setMapReady(true));
    mapRef.current = map;

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
      setMapReady(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    const [centerLng, centerLat] = centerLngLat;
    const visible = cases.filter((c) => {
      if (c.lat == null || c.lng == null) return false;
      if (radiusKm <= 0) return true;
      return haversineKm(centerLat, centerLng, c.lat, c.lng) <= radiusKm;
    });

    visible.forEach((c) => {
      if (c.lat == null || c.lng == null) return;
      const priority = inferPriority(c);
      const color = PRIORITY_CONFIG[priority].dot;

      const el = document.createElement("div");
      el.style.width = priority === "CRITICAL" ? "18px" : "14px";
      el.style.height = priority === "CRITICAL" ? "18px" : "14px";
      el.style.borderRadius = "50%";
      el.style.background = color;
      el.style.border = "2px solid white";
      el.style.boxShadow = "0 2px 6px rgba(0,0,0,0.25)";
      if (c.estado === "buscado") el.className = "pulse-ring";

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([c.lng, c.lat])
        .setPopup(
          new maplibregl.Popup({ offset: 16 }).setHTML(
            `<strong>${c.nombre}</strong><br/>${maskZone(c.zona)}<br/><small>${PRIORITY_CONFIG[priority].label}</small>`
          )
        )
        .addTo(map);
      markersRef.current.push(marker);
    });

    // Heatmap simulado con círculos semitransparentes
    const heatSourceId = "cases-heat";
    const heatLayerId = "cases-heat-layer";
    const routeSourceId = "cases-route";
    const routeLayerId = "cases-route-layer";
    const radiusSourceId = "filter-radius";
    const radiusLayerId = "filter-radius-layer";

    [heatLayerId, routeLayerId, radiusLayerId].forEach((id) => {
      if (map.getLayer(id)) map.removeLayer(id);
    });
    [heatSourceId, routeSourceId, radiusSourceId].forEach((id) => {
      if (map.getSource(id)) map.removeSource(id);
    });

    if (showHeatmap && visible.length > 0) {
      map.addSource(heatSourceId, {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: visible.map((c) => ({
            type: "Feature",
            geometry: {
              type: "Point",
              coordinates: [c.lng!, c.lat!],
            },
            properties: {},
          })),
        },
      });
      map.addLayer({
        id: heatLayerId,
        type: "circle",
        source: heatSourceId,
        paint: {
          "circle-radius": 40,
          "circle-color": "#DC2626",
          "circle-opacity": 0.12,
          "circle-blur": 0.8,
        },
      });
    }

    // Polyline mock: ruta de última ubicación
    if (showRoute) {
      const routes = visible.flatMap((c) => {
        const points = c.rutaUltimaUbicacion?.length
          ? c.rutaUltimaUbicacion
          : c.lat != null && c.lng != null
            ? [{ lat: c.lat + 0.02, lng: c.lng - 0.02 }, { lat: c.lat, lng: c.lng }]
            : [];
        return points.length >= 2
          ? [
              {
                type: "Feature" as const,
                geometry: {
                  type: "LineString" as const,
                  coordinates: points.map((p) => [p.lng, p.lat]),
                },
                properties: { id: c.id },
              },
            ]
          : [];
      });

      if (routes.length > 0) {
        map.addSource(routeSourceId, {
          type: "geojson",
          data: { type: "FeatureCollection", features: routes },
        });
        map.addLayer({
          id: routeLayerId,
          type: "line",
          source: routeSourceId,
          paint: {
            "line-color": "#2563EB",
            "line-width": 3,
            "line-dasharray": [2, 2],
            "line-opacity": 0.7,
          },
        });
      }
    }

    // Círculo de filtro por radio
    if (radiusKm > 0) {
      map.addSource(radiusSourceId, {
        type: "geojson",
        data: {
          type: "Feature",
          geometry: {
            type: "Point",
            coordinates: centerLngLat,
          },
          properties: {},
        },
      });
      map.addLayer({
        id: radiusLayerId,
        type: "circle",
        source: radiusSourceId,
        paint: {
          "circle-radius": radiusKm * 12,
          "circle-color": "#2563EB",
          "circle-opacity": 0.06,
          "circle-stroke-width": 2,
          "circle-stroke-color": "#2563EB",
          "circle-stroke-opacity": 0.5,
        },
      });
    }
  }, [cases, mapReady, radiusKm, centerLngLat, showHeatmap, showRoute]);

  return (
    <div
      className={`relative h-[300px] w-full overflow-hidden rounded-xl border border-border-default lg:h-[500px] ${
        className ?? ""
      }`}
    >
      <div ref={containerRef} className="h-full w-full" aria-label="Mapa de casos" />

      {cases.length === 0 && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-surface-card/95 px-4 py-3 text-center text-sm text-text-secondary shadow-md">
          Los casos aparecerán aquí al ser reportados
        </div>
      )}

      <div className="absolute bottom-3 left-3 z-10 flex flex-wrap gap-2 rounded-lg bg-surface-card/95 px-3 py-1.5 text-xs text-text-secondary shadow-sm">
        <span>🔴 Crítico</span>
        <span>🟠 Alto</span>
        <span>🟡 Medio</span>
        {radiusKm > 0 && <span>· Radio {radiusKm} km</span>}
      </div>
    </div>
  );
}
