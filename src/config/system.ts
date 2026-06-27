/**
 * Configuración del sistema backend (opcional).
 *
 * Desarrollo local (.env.local):
 *   NEXT_PUBLIC_SYSTEM_URL=http://localhost:3001
 *
 * Producción (.env):
 *   NEXT_PUBLIC_SYSTEM_URL=https://tu-dominio.com
 */
export const SYSTEM_URL =
  process.env.NEXT_PUBLIC_SYSTEM_URL || "http://localhost:3001";

export const LOGIN_URL = `${SYSTEM_URL}/login`;
