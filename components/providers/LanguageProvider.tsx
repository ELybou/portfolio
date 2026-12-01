"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  defaultLocale,
  isLocale,
  localeDir,
  type Locale,
} from "@/lib/i18n/config";
import { dictionaries, type Dictionary } from "@/lib/i18n";

const storageKey = "ew-locale";
const localeChangeEvent = "ew-locale-change";

let fallbackLocale: Locale | null = null;

function readLocale(): Locale {
  if (fallbackLocale) return fallbackLocale;

  try {
    const value = window.localStorage.getItem(storageKey);
    if (value && isLocale(value)) return value;
  } catch {
    // Storage can be unavailable in private browsing modes.
  }

  return defaultLocale;
}

function subscribeToLocale(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(localeChangeEvent, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(localeChangeEvent, callback);
  };
}

type LanguageContextValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  dictionary: Dictionary;
  setLocale: (locale: Locale) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeToLocale,
    readLocale,
    () => defaultLocale,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = localeDir[locale];
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    fallbackLocale = next;

    try {
      window.localStorage.setItem(storageKey, next);
    } catch {
      // Ignore storage write failures; the in-memory fallback still applies.
    }

    window.dispatchEvent(new Event(localeChangeEvent));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      dir: localeDir[locale],
      dictionary: dictionaries[locale],
      setLocale,
    }),
    [locale, setLocale],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
