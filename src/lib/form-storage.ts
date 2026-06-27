export function saveFormProgress<T>(key: string, data: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    /* sin almacenamiento disponible */
  }
}

export function loadFormProgress<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function clearFormProgress(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    /* sin almacenamiento disponible */
  }
}
