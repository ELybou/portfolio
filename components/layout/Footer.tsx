"use client";

import { ArrowUp, Mail } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { siteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";

const footerSections = [
  "home",
  "about",
  "skills",
  "projects",
  "education",
] as const;

export function Footer() {
  const { dictionary } = useLanguage();

  return (
    <footer className="relative mt-24 border-t border-white/[0.07] bg-[#04070e]/60">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="shell py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
              aria-label="Elybou Wedad"
            >
              <span className="relative grid size-11 place-items-center rounded-xl border border-primary/35 bg-primary/10 font-display text-sm font-bold tracking-tight text-white">
                EW
                <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-base font-semibold tracking-tight text-white">
                  Elybou Wedad
                </span>
                <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
                  Portfolio 2026
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {dictionary.footer.tagline}
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-white/80">
              {dictionary.footer.navigation}
            </h2>
            <nav aria-label={dictionary.footer.navigation} className="mt-5">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-1">
                {footerSections.map((id) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                    >
                      {dictionary.nav[id]}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    className="text-sm text-muted-foreground transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
                  >
                    {dictionary.nav.contact}
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="lg:col-span-4">
            <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.26em] text-white/80">
              {dictionary.footer.connect}
            </h2>
            <div className="mt-5 space-y-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-all duration-300 hover:border-primary/40 hover:bg-primary/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
              >
                <Mail className="size-4 text-primary" />
                <span className="text-sm text-muted-foreground transition-colors group-hover:text-white">
                  {siteConfig.email}
                </span>
              </a>
              <a
                href="#contact"
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-all duration-300 hover:border-primary/40 hover:bg-primary/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
              >
                <span className="text-sm text-muted-foreground transition-colors group-hover:text-white">
                  {dictionary.common.contactMe}
                </span>
                <ArrowUp className="size-4 rotate-45 text-primary" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.year} Elybou Wedad. {dictionary.footer.rights}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground/70">
            {dictionary.footer.builtWith}
          </p>
          <a
            href="#home"
            className={cn(
              "group inline-flex items-center gap-2 text-xs font-medium text-white/80 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70",
            )}
          >
            {dictionary.footer.backToTop}
            <span className="grid size-7 place-items-center rounded-full border border-white/10 bg-white/[0.04] transition-all group-hover:border-primary/40 group-hover:bg-primary/10">
              <ArrowUp className="size-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
