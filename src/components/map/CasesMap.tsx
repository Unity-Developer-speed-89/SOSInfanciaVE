"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import type { Case } from "@/types";
import { cn } from "@/lib/utils";

interface CasesMapProps {
  cases: Case[];
  className?: string;
  interactive?: boolean;
  onLocationSelect?: (lat: number, lng: number) => void;
  selectedLat?: number;
  selectedLng?: number;
  height?: string;
}

export function CasesMap({
  cases,
  className,
  interactive = true,
  onLocationSelect,
  selectedLat,
  selectedLng,
  height = "400px",
}: CasesMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);

  const geoCases = cases.filter((c) => c.lat != null && c.lng != null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
      center: [-66.9, 10.2],
      zoom: 5.5,
      interactive,
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

    map.on("load", () => {
      const features = geoCases.map((c) => ({
        type: "Feature" as const,
        geometry: {
          type: "Point" as const,
          coordinates: [c.lng!, c.lat!],
        },
        properties: {
          weight: c.estado === "buscado" ? 3 : c.estado === "encontrado" ? 2 : 1,
          estado: c.estado,
          nombre: c.nombre,
        },
      }));

      map.addSource("casos", {
        type: "geojson",
        data: { type: "FeatureCollection", features },
      });

      map.addLayer({
        id: "casos-heat",
        type: "heatmap",
        source: "casos",
        paint: {
          "heatmap-weight": ["get", "weight"],
          "heatmap-intensity": 1.2,
          "heatmap-radius": 28,
          "heatmap-color": [
            "interpolate",
            ["linear"],
            ["heatmap-density"],
            0,
            "rgba(26,107,74,0)",
            0.3,
            "rgba(74,144,217,0.5)",
            0.6,
            "rgba(192,57,43,0.7)",
            1,
            "rgba(192,57,43,0.95)",
          ],
        },
      });

      geoCases.forEach((c) => {
        const color =
          c.estado === "buscado"
            ? "#C0392B"
            : c.estado === "encontrado"
              ? "#1A6B4A"
              : "#4A90D9";

        const el = document.createElement("div");
        el.className = "rounded-full border-2 border-white shadow-md";
        el.style.width = "12px";
        el.style.height = "12px";
        el.style.backgroundColor = color;
        el.title = c.nombre;

        new maplibregl.Marker({ element: el })
          .setLngLat([c.lng!, c.lat!])
          .addTo(map);
      });
    });

    if (onLocationSelect) {
      map.on("click", (e) => {
        onLocationSelect(e.lngLat.lat, e.lngLat.lng);
      });
    }

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!mapRef.current || selectedLat == null || selectedLng == null) return;

    if (markerRef.current) {
      markerRef.current.setLngLat([selectedLng, selectedLat]);
    } else {
      markerRef.current = new maplibregl.Marker({ color: "#C0392B" })
        .setLngLat([selectedLng, selectedLat])
        .addTo(mapRef.current);
    }

    mapRef.current.flyTo({ center: [selectedLng, selectedLat], zoom: 10 });
  }, [selectedLat, selectedLng]);

  return (
    <div
      ref={containerRef}
      className={cn("w-full overflow-hidden rounded-xl border border-sombra/30", className)}
      style={{ height }}
      role="img"
      aria-label="Mapa de casos reportados en Venezuela"
    />
  );
}
