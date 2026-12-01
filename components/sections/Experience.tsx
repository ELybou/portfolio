"use client";

import { ArrowUpRight, Briefcase, Check, Target } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/lib/content";
import { pick } from "@/lib/i18n/config";

export function Experience() {
  const { dictionary, locale } = useLanguage();

  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="shell">
        <SectionHeading
          id="experience-title"
          kicker={dictionary.experience.kicker}
          title={dictionary.experience.title}
          description={dictionary.experience.description}
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {experiences.map((experience, index) => (
              <Reveal key={experience.id} delay={index * 0.06}>
                <article className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#070b14]/60 p-6 sm:p-8">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.07] px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-primary">
                      <Briefcase className="size-3" />
                      {dictionary.experience.goalBadge}
                    </span>
                    <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-white/50">
                      {pick(experience.period, locale)}
                    </span>
                    <span className="ms-auto hidden rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-300 sm:inline-flex">
                      {dictionary.experience.openLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">
                    {pick(experience.role, locale)}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-primary/85">
                    {pick(experience.organization, locale)}
                  </p>
                  <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">
                    {pick(experience.description, locale)}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pick(experience.points, locale).map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[13px] text-white/75"
                      >
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-primary/25 bg-primary/10 text-primary">
                          <Check className="size-2.5" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-5">
                    {experience.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10px] text-white/60"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.12} className="h-full">
              <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-primary/[0.07] via-white/[0.02] to-transparent p-6 sm:p-8">
                <div className="absolute -right-16 -top-16 size-40 rounded-full bg-primary/15 blur-[60px]" />
                <span className="grid size-10 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                  <Target className="size-[18px]" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-white">
                  {dictionary.experience.targetTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {dictionary.experience.targetText}
                </p>

                <div className="mt-6">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
                    {dictionary.experience.lookingFor}
                  </p>
                  <ul className="mt-3 space-y-3">
                    {dictionary.experience.targets.map((target) => (
                      <li
                        key={target}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/75"
                      >
                        <Check className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        {target}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-8">
                  <ButtonLink
                    href="#contact"
                    variant="secondary"
                    className="w-full"
                    icon={<ArrowUpRight className="size-4" />}
                  >
                    {dictionary.experience.ctaButton}
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
