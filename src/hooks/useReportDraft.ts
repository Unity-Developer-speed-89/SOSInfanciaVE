"use client";

import { useCallback, useEffect, useRef } from "react";
import type { QuickReportDraft } from "@/types";
import {
  clearFormProgress,
  loadFormProgress,
  saveFormProgress,
} from "@/lib/form-storage";

const DRAFT_KEY = "sos-quick-report-draft";

export function useReportDraft() {
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadDraft = useCallback((): QuickReportDraft | null => {
    return loadFormProgress<QuickReportDraft>(DRAFT_KEY);
  }, []);

  const saveDraft = useCallback((draft: QuickReportDraft) => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      saveFormProgress(DRAFT_KEY, {
        ...draft,
        savedAt: new Date().toISOString(),
      });
    }, 400);
  }, []);

  const clearDraft = useCallback(() => {
    clearFormProgress(DRAFT_KEY);
  }, []);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  return { loadDraft, saveDraft, clearDraft };
}
