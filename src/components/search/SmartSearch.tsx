"use client";

// TODO: conectar a GET /api/cases?q=...
import { useEffect, useState } from "react";
import { ChevronDown, Search, SearchX } from "lucide-react";
import type { Case, CaseStatus } from "@/types";
import { CaseCard } from "@/components/ui/CaseCard";
import { CaseCardSkeleton } from "@/components/ui/CaseCardSkeleton";
import { sortCasesByPriority } from "@/lib/case-utils";
import { cn } from "@/lib/utils";

const PLACEHOLDERS = [
  "Buscar por nombre... Ej: María",
  "Buscar por ciudad... Ej: Maracaibo",
  "Buscar por edad... Ej: 7 años",
  "Describir... Ej: Niña camisa roja, pelo largo",
];

const QUICK_FILTERS = [
  { id: "todos", label: "Todos" },
  { id: "buscado", label: "🔴 Buscados" },
  { id: "encontrado", label: "🟢 Encontrados" },
  { id: "hoy", label: "Hoy" },
  { id: "semana", label: "Esta semana" },
];

interface SmartSearchProps {
  cases?: Case[];
}

export function SmartSearch({ cases = [] }: SmartSearchProps) {
  const [query, setQuery] = useState("");
  const [placeholder, setPlaceholder] = useState(0);
  const [quickFilter, setQuickFilter] = useState("todos");
  const [advanced, setAdvanced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const t = setInterval(
      () => setPlaceholder((p) => (p + 1) % PLACEHOLDERS.length),
      3000
    );
    return () => clearInterval(t);
  }, []);

  const handleSearch = (value: string) => {
    setQuery(value);
    setTouched(value.trim().length > 0);
    if (value.trim()) {
      setLoading(true);
      // TODO: conectar a GET /api/cases?q=...
      setTimeout(() => setLoading(false), 600);
    }
  };

  const results = sortCasesByPriority(cases).filter((c) => {
    if (
      query &&
      !`${c.nombre} ${c.zona}`.toLowerCase().includes(query.toLowerCase())
    ) {
      return false;
    }
    if (
      (quickFilter === "buscado" || quickFilter === "encontrado") &&
      c.estado !== (quickFilter as CaseStatus)
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted"
          aria-hidden
        />
        <input
          type="search"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder={PLACEHOLDERS[placeholder]}
          className="w-full rounded-xl border border-border-default bg-surface-card py-3 pl-11 pr-4 text-text-primary shadow-sm"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {QUICK_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setQuickFilter(f.id)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm transition-colors",
              quickFilter === f.id
                ? "border-blue-trust bg-blue-trust text-white"
                : "border-border-strong text-text-secondary"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setAdvanced((v) => !v)}
        className="flex items-center gap-1 text-sm font-medium text-blue-mid"
      >
        Filtros avanzados
        <ChevronDown
          className={cn("h-4 w-4 transition-transform", advanced && "rotate-180")}
          aria-hidden
        />
      </button>

      {advanced && (
        <div className="space-y-3 rounded-xl border border-border-default bg-surface-card p-4 text-sm text-text-secondary">
          <p>Rango de edad, estado, ciudad, fecha y descripción física.</p>
          {/* TODO: conectar filtros avanzados a la API */}
        </div>
      )}

      {!touched && !loading && (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <Search className="h-12 w-12 text-text-muted" aria-hidden />
          <p className="text-text-secondary">
            Busca por nombre, ciudad, edad o descripción
          </p>
        </div>
      )}

      {loading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <CaseCardSkeleton key={i} />
          ))}
        </div>
      )}

      {touched && !loading && results.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <SearchX className="h-12 w-12 text-text-muted" aria-hidden />
          <p className="font-semibold text-text-primary">
            No encontramos casos con esos filtros
          </p>
          <p className="text-sm text-text-secondary">
            Prueba con otros términos o amplía los filtros
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTouched(false);
              setQuickFilter("todos");
            }}
            className="btn-secondary"
          >
            Ver todos los casos
          </button>
        </div>
      )}

      {touched && !loading && results.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((c) => (
            <CaseCard key={c.id} caso={c} />
          ))}
        </div>
      )}
    </div>
  );
}
