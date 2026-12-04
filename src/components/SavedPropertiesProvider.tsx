"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { useDemoContent } from "./DemoContentProvider";

interface SavedPropertiesContextValue {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
}

const SavedPropertiesContext = createContext<SavedPropertiesContextValue>({
  savedIds: [],
  isSaved: () => false,
  toggleSaved: () => {},
});

const STORAGE_KEY = "premium-east8-saved-properties";

export function SavedPropertiesProvider({ children }: { children: ReactNode }) {
  const [storedIds, setSavedIds] = useState<string[]>([]);
  const { properties } = useDemoContent();
  const savedIds = useMemo(() => {
    const visibleIds = new Set(properties.map(({ id }) => id));
    return storedIds.filter((id) => visibleIds.has(id));
  }, [properties, storedIds]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedIds(parsed.filter((v): v is string => typeof v === "string"));
        }
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, []);

  const toggleSaved = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  const isSaved = useCallback(
    (id: string) => savedIds.includes(id),
    [savedIds]
  );

  return (
    <SavedPropertiesContext.Provider value={{ savedIds, isSaved, toggleSaved }}>
      {children}
    </SavedPropertiesContext.Provider>
  );
}

export function useSavedProperties() {
  return useContext(SavedPropertiesContext);
}
