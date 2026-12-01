"use client";

import { GraduationCap } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, siteConfig } from "@/lib/content";
import { pick } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

export function Education() {
  const { dictionary, locale } = useLanguage();

  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="education-title"
                kicker={dictionary.education.kicker}
                title={dictionary.education.title}
                description={dictionary.education.description}
              />

              <Reveal delay={0.12}>
                <div className="mt-8 hidden items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 lg:flex">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <GraduationCap className="size-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {siteConfig.school}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {dictionary.about.values.program}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol
              aria-label={dictionary.education.timelineLabel}
              className="relative"
            >
              <div
                aria-hidden="true"
                className="absolute bottom-4 start-4 top-4 w-px bg-gradient-to-b from-primary/60 via-white/10 to-transparent"
              />

              {education.map((item, index) => {
                const current = item.status === "current";

                return (
                  <li
                    key={item.id}
                    className="relative pb-8 ps-12 last:pb-0 sm:ps-14"
                  >
                    <span
                      className={cn(
                        "absolute start-0 top-0 z-10 grid size-8 place-items-center rounded-full border bg-[#070c17]",
                        current
                          ? "border-primary/50 text-primary shadow-[0_0_24px_-4px_rgba(59,130,246,0.7)]"
                          : "border-white/15 text-white/50",
                      )}
                    >
                      <GraduationCap className="size-3.5" />
                    </span>

                    <Reveal delay={index * 0.08}>
                      <article className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-colors duration-300 hover:border-primary/25 hover:bg-primary/[0.03] sm:p-6">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-white/55">
                            {pick(item.period, locale)}
                          </span>
                          <span
                            className={cn(
                              "rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em]",
                              current
                                ? "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300"
                                : "border-white/[0.08] bg-white/[0.03] text-white/45",
                            )}
                          >
                            {current
                              ? dictionary.education.statusCurrent
                              : dictionary.education.statusCompleted}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                          {pick(item.title, locale)}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-primary/90">
                          {pick(item.institution, locale)}
                        </p>
                        <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground sm:text-sm">
                          {pick(item.description, locale)}
                        </p>

                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {pick(item.tags, locale).map((tag) => (
                            <li
                              key={tag}
                              className="rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 text-[11px] text-white/55"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      </article>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
