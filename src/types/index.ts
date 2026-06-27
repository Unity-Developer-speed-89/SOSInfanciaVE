export type CaseStatus = "buscado" | "encontrado" | "reunificado";

export type CaseGender = "niño" | "niña" | "no_especificado";

export type HealthStatus = "bien" | "herido_leve" | "atencion_urgente";

export interface Case {
  id: string;
  nombre: string;
  edad: number;
  sexo: CaseGender;
  zona: string;
  descripcion: string;
  fotoUrl?: string;
  estado: CaseStatus;
  fechaReporte: Date;
  lat?: number;
  lng?: number;
  saludEstado?: HealthStatus;
  ropa?: string;
}

export interface Reporter {
  nombre: string;
  telefono: string;
  relacion: string;
}

export interface DisappearedReportForm {
  nombreMenor: string;
  edad: string;
  sexo: CaseGender | "";
  zona: string;
  lat?: number;
  lng?: number;
  descripcion: string;
  fotoPreview?: string;
  ropa: string;
  nombreReportante: string;
  relacion: string;
  telefono: string;
}

export interface FoundReportForm {
  edadAprox: string;
  sexo: CaseGender | "";
  descripcion: string;
  fotoPreview?: string;
  salud: HealthStatus | "";
  zona: string;
  lat?: number;
  lng?: number;
  nombreReportante: string;
  telefono: string;
  estaContigo: "si" | "no" | "";
}

export interface ChildHelpForm {
  nombre: string;
  edad: string;
  ubicacion: string;
}

export interface CaseFilters {
  nombre: string;
  edad: string;
  zona: string;
  estado: CaseStatus | "";
  fecha: string;
}
