"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Locale = "en" | "ro";
export type Theme = "light" | "dark";

const LOCALE_KEY = "pe8-locale";
const THEME_KEY = "pe8-theme";
const PREFS_EVENT = "pe8-preferences-change";

interface PreferencesContextValue {
  locale: Locale;
  theme: Theme;
  setLocale: (next: Locale) => void;
  setTheme: (next: Theme) => void;
  toggleTheme: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue>({
  locale: "en",
  theme: "light",
  setLocale: () => {},
  setTheme: () => {},
  toggleTheme: () => {},
});

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === LOCALE_KEY || event.key === THEME_KEY || event.key === null) {
      callback();
    }
  };
  window.addEventListener(PREFS_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(PREFS_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    return window.localStorage.getItem(LOCALE_KEY) === "ro" ? "ro" : "en";
  } catch {
    return "en";
  }
}

function getThemeSnapshot(): Theme {
  try {
    return window.localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function getServerLocale(): Locale {
  return "en";
}

function getServerTheme(): Theme {
  return "light";
}

function applyThemeToDocument(theme: Theme) {
  if (typeof document === "undefined") return;
  if (theme === "dark") {
    document.documentElement.dataset.theme = "dark";
  } else {
    delete document.documentElement.dataset.theme;
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", theme === "dark" ? "#121312" : "#ffffff");
  }
}

function applyLocaleToDocument(locale: Locale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getLocaleSnapshot, getServerLocale);
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, getServerTheme);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  useEffect(() => {
    applyLocaleToDocument(locale);
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_KEY, next);
    } catch {
      // Ignore storage write errors in restricted contexts
    }
    applyLocaleToDocument(next);
    window.dispatchEvent(new Event(PREFS_EVENT));
  }, []);

  const setTheme = useCallback((next: Theme) => {
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage write errors in restricted contexts
    }
    applyThemeToDocument(next);
    window.dispatchEvent(new Event(PREFS_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(getThemeSnapshot() === "dark" ? "light" : "dark");
  }, [setTheme]);

  return (
    <PreferencesContext.Provider
      value={{ locale, theme, setLocale, setTheme, toggleTheme }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  return useContext(PreferencesContext);
}

export function useLocale(): Locale {
  return useContext(PreferencesContext).locale;
}
