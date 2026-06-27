"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type TextSize = "normal" | "large" | "xlarge";

interface A11yContextValue {
  highContrast: boolean;
  textSize: TextSize;
  toggleHighContrast: () => void;
  cycleTextSize: () => void;
}

const A11yContext = createContext<A11yContextValue | null>(null);
const STORAGE_KEY = "sos-a11y";

export function A11yProvider({ children }: { children: React.ReactNode }) {
  const [highContrast, setHighContrast] = useState(false);
  const [textSize, setTextSize] = useState<TextSize>("normal");

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as {
        highContrast?: boolean;
        textSize?: TextSize;
      };
      if (parsed.highContrast) setHighContrast(true);
      if (parsed.textSize) setTextSize(parsed.textSize);
    } catch {
      /* ignorar */
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("a11y-high-contrast", highContrast);
    root.classList.remove("a11y-text-large", "a11y-text-xlarge");
    if (textSize === "large") root.classList.add("a11y-text-large");
    if (textSize === "xlarge") root.classList.add("a11y-text-xlarge");
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ highContrast, textSize })
    );
  }, [highContrast, textSize]);

  const toggleHighContrast = useCallback(
    () => setHighContrast((v) => !v),
    []
  );

  const cycleTextSize = useCallback(() => {
    setTextSize((s) =>
      s === "normal" ? "large" : s === "large" ? "xlarge" : "normal"
    );
  }, []);

  return (
    <A11yContext.Provider
      value={{ highContrast, textSize, toggleHighContrast, cycleTextSize }}
    >
      {children}
    </A11yContext.Provider>
  );
}

export function useA11y() {
  const ctx = useContext(A11yContext);
  if (!ctx) throw new Error("useA11y debe usarse dentro de A11yProvider");
  return ctx;
}
