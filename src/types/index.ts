export type CaseStatus = "buscado" | "encontrado" | "reunificado";
export type CaseGender = "niño" | "niña" | "no_especificado";
export type AppMode = "adult" | "child";

export type Estatura = "muy_pequeno" | "pequeno" | "mediano" | "alto";
export type Complexion = "delgado" | "normal" | "robusto";
export type CabelloColor =
  | "negro"
  | "castano"
  | "rubio"
  | "rojizo"
  | "canoso"
  | "otro";
export type CabelloLargo = "muy_corto" | "corto" | "mediano" | "largo";
export type HablaNivel = "bien" | "poco" | "no_habla";

export interface PhysicalDescription {
  edad: number;
  genero: CaseGender;
  estatura: Estatura;
  complexion: Complexion;
  tonoPiel: 1 | 2 | 3 | 4 | 5;
  cabelloColor: CabelloColor;
  cabelloLargo: CabelloLargo;
  ropaSupTipo?: string;
  ropaSupColor?: string;
  ropaInfTipo?: string;
  ropaInfColor?: string;
  calzadoTipo?: string;
  calzadoColor?: string;
  senasParticulares?: string;
  habla?: HablaNivel;
  mencionaNombre?: string;
}

// PROTECCIÓN INFANTIL: La foto facial solo existe bajo validación estricta
// y acceso restringido a coordinadores.
export interface PhotoValidation {
  hasPhoto: boolean;
  photoConfirmedByReporter: boolean;
  photoRestrictedToCoordinators: true;
  uploadedAt?: Date;
}

export interface Case {
  id: string;
  nombre: string;
  estado: CaseStatus;
  zona: string;
  descripcionFisica: PhysicalDescription;
  fechaReporte: Date;
  reportadoPor: string;
  telefonoContacto: string;
  verificado: boolean;
  lat?: number;
  lng?: number;
  photoValidation?: PhotoValidation;
  // fotoUrl NUNCA expuesta en API pública.
  // Solo accesible via /api/cases/[id]/photo con auth de coordinador.
}

export interface Reporter {
  nombre: string;
  telefono: string;
  relacion: string;
}

export interface Stats {
  niosBuscados: number | null;
  reencuentros: number | null;
  casosActivos: number | null;
  tiempoPromedio: string | null;
}

export type QuickReportType = "desaparecido" | "encontrado" | "info";

export interface CaseFilters {
  nombre: string;
  edad: string;
  zona: string;
  estado: CaseStatus | "";
  fecha: string;
  genero?: CaseGender | "";
  tonoPiel?: number[];
  cabelloColor?: CabelloColor[];
  ropaColor?: string[];
}

export interface ChildHelpForm {
  nombre: string;
  edad: string;
  ubicacion: string;
}

export const EMPTY_PHYSICAL: PhysicalDescription = {
  edad: 6,
  genero: "no_especificado",
  estatura: "mediano",
  complexion: "normal",
  tonoPiel: 3,
  cabelloColor: "castano",
  cabelloLargo: "mediano",
};
