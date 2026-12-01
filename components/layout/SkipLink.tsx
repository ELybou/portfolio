"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";

export function SkipLink() {
  const { dictionary } = useLanguage();

  return (
    <a
      href="#main-content"
      className="sr-only z-[100] rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:outline-none focus:ring-2 focus:ring-white/70"
    >
      {dictionary.nav.skip}
    </a>
  );
}
