"use client";

import { localeLabels, localeNames, locales } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, dictionary, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label={dictionary.nav.language}
      dir="ltr"
      className={cn(
        "flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur",
        className,
      )}
    >
      {locales.map((item) => {
        const active = item === locale;

        return (
          <button
            key={item}
            type="button"
            lang={item}
            onClick={() => setLocale(item)}
            aria-pressed={active}
            aria-label={localeLabels[item]}
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.08em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70",
              active
                ? "bg-primary text-white shadow-[0_4px_18px_-4px_rgba(59,130,246,0.9)]"
                : "text-muted-foreground hover:bg-white/[0.06] hover:text-white",
            )}
          >
            {localeNames[item]}
          </button>
        );
      })}
    </div>
  );
}
