"use client";

import { Code2, GraduationCap, Target, Users } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pick } from "@/lib/i18n/config";
import { siteConfig, stats } from "@/lib/content";

const highlightIcons = [GraduationCap, Code2, Target, Users];

export function About() {
  const { dictionary, locale } = useLanguage();

  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <SectionHeading
              id="about-title"
              kicker={dictionary.about.kicker}
              title={dictionary.about.title}
            />

            <Reveal delay={0.08}>
              <p className="mt-7 text-pretty text-lg leading-relaxed text-white/80 sm:text-xl">
                {dictionary.about.lead}
              </p>
            </Reveal>

            <div className="mt-6 space-y-4">
              {dictionary.about.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph} delay={0.12 + index * 0.06}>
                  <p className="text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {dictionary.about.highlights.map((highlight, index) => {
                const Icon = highlightIcons[index] ?? Code2;

                return (
                  <Reveal key={highlight.title} delay={0.1 + index * 0.06}>
                    <div className="group h-full rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:bg-primary/[0.04]">
                      <span className="grid size-9 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                        <Icon className="size-4" />
                      </span>
                      <h3 className="mt-4 font-display text-sm font-semibold text-white">
                        {highlight.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                        {highlight.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.16} className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#080d17]/70 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-7">
                <div className="absolute -right-20 -top-20 size-48 rounded-full bg-primary/15 blur-[70px]" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

                <div className="relative flex items-center gap-4">
                  <div className="relative grid size-16 shrink-0 place-items-center rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/25 via-primary/10 to-cyan-400/10 font-display text-xl font-bold tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]">
                    {siteConfig.initials}
                    <span className="absolute -right-1 -top-1 size-2.5 rounded-full border-2 border-[#080d17] bg-cyan-400" />
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold tracking-tight text-white">
                      {siteConfig.name}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {dictionary.about.profileRole}
                    </p>
                  </div>
                </div>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-[11px] font-medium text-emerald-300">
                  <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                  {dictionary.about.profileStatus}
                </div>

                <dl className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
                  {[
                    {
                      label: dictionary.about.labels.school,
                      value: siteConfig.school,
                    },
                    {
                      label: dictionary.about.labels.program,
                      value: dictionary.about.values.program,
                    },
                    {
                      label: dictionary.about.labels.focus,
                      value: dictionary.about.values.focus,
                    },
                    {
                      label: dictionary.about.labels.goal,
                      value: dictionary.about.values.goal,
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-start justify-between gap-6"
                    >
                      <dt className="shrink-0 text-xs text-muted-foreground">
                        {row.label}
                      </dt>
                      <dd className="text-end text-xs font-medium text-white/85">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-5">
                  {["Python", "React", "Django", "MySQL", "Next.js"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-white/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1} className="mt-14">
          <div
            aria-label={dictionary.about.statsLabel}
            className="grid grid-cols-2 gap-2 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-2 sm:grid-cols-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.value + stat.label.fr}
                className="rounded-xl px-4 py-5 text-center transition-colors hover:bg-white/[0.03]"
              >
                <div className="font-display text-2xl font-semibold tracking-tight text-white sm:text-[26px]">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-[11px] leading-snug text-muted-foreground sm:text-xs">
                  {pick(stat.label, locale)}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
