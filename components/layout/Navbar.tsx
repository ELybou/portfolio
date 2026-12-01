"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { cn } from "@/lib/utils";

const sectionIds = [
  "home",
  "about",
  "skills",
  "projects",
  "education",
  "experience",
  "contact",
] as const;

export function Navbar() {
  const { dictionary } = useLanguage();
  const [active, setActive] = useState<string>("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = sectionIds.map((id) => ({
    id,
    label: dictionary.nav[id],
  }));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const probe = window.scrollY + window.innerHeight * 0.32;
      let current = "home";

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= probe) current = id;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;

      setActive(atBottom ? "contact" : current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[padding] duration-300",
        scrolled ? "py-2" : "py-4",
      )}
    >
      <div className="shell">
        <nav
          aria-label={dictionary.footer.navigation}
          className={cn(
            "flex h-16 items-center justify-between gap-3 rounded-2xl border px-3 transition-all duration-300 sm:px-4",
            scrolled
              ? "border-white/10 bg-[#060a13]/80 shadow-[0_18px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <a
            href="#home"
            aria-label={`${dictionary.hero.greeting} Elybou Wedad`}
            className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
          >
            <span className="relative grid size-9 place-items-center rounded-xl border border-primary/35 bg-primary/10 font-display text-[13px] font-bold tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors group-hover:border-primary/60">
              EW
              <span className="absolute -right-0.5 -top-0.5 size-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-[13px] font-semibold tracking-tight text-white">
                Elybou Wedad
              </span>
              <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
                Portfolio
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative inline-flex rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70",
                      isActive
                        ? "text-white"
                        : "text-muted-foreground hover:text-white",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ButtonLink
              href="#contact"
              className="hidden h-10 px-4 text-[13px] xl:inline-flex"
              icon={<ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
            >
              {dictionary.nav.cta}
            </ButtonLink>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={
                mobileOpen ? dictionary.nav.menuClose : dictionary.nav.menuOpen
              }
              className="inline-flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white transition-colors hover:border-primary/40 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 lg:hidden"
            >
              {mobileOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden lg:hidden"
            >
              <div className="mt-2 rounded-2xl border border-white/10 bg-[#070b14]/95 p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.95)] backdrop-blur-2xl">
                <ul className="space-y-1">
                  {navItems.map((item, index) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active === item.id ? "location" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-3 py-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70",
                          active === item.id
                            ? "bg-primary/10 text-white"
                            : "text-muted-foreground hover:bg-white/[0.04] hover:text-white",
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-[10px] text-primary/80">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {item.label}
                        </span>
                        <ArrowUpRight className="size-4 opacity-50" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex items-center justify-between border-t border-white/10 px-1 pt-3">
                  <LanguageSwitcher />
                  <SocialLinks compact />
                </div>

                <ButtonLink
                  href="#contact"
                  className="mt-3 w-full"
                  icon={<ArrowUpRight className="size-4" />}
                >
                  {dictionary.nav.cta}
                </ButtonLink>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
