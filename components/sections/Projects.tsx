"use client";

import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectPreview } from "@/components/visuals/ProjectPreview";
import { projects } from "@/lib/content";
import { pick } from "@/lib/i18n/config";

export function Projects() {
  const { dictionary, locale } = useLanguage();

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="shell">
        <SectionHeading
          id="projects-title"
          kicker={dictionary.projects.kicker}
          title={dictionary.projects.title}
          description={dictionary.projects.description}
        />

        <div className="mt-12 space-y-6">
          {projects.map((project) => (
            <Reveal key={project.slug}>
              <article className="group relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#070b14]/60 shadow-[0_30px_90px_-50px_rgba(0,0,0,0.95)] transition-all duration-500 hover:border-primary/25 hover:shadow-[0_40px_110px_-45px_rgba(59,130,246,0.3)]">
                <div className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                <div className="grid lg:grid-cols-[1.05fr_1fr]">
                  <ProjectPreview
                    project={project}
                    label={dictionary.projects.previewAlt}
                    labels={dictionary.projects.preview}
                  />

                  <div className="relative p-6 sm:p-8 lg:p-10">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.07] px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-primary">
                        <Sparkles className="size-3" />
                        {dictionary.projects.featured}
                      </span>
                      <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
                        {project.stack.length} {dictionary.skills.count}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                      {project.name}
                    </h3>
                    <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted-foreground">
                      {pick(project.description, locale)}
                    </p>

                    <div className="mt-6">
                      <h4 className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-white/40">
                        {dictionary.projects.features}
                      </h4>
                      <ul className="mt-3 space-y-2.5">
                        {pick(project.features, locale).map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/75 sm:text-sm"
                          >
                            <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border border-primary/25 bg-primary/10 text-primary">
                              <Check className="size-2.5" />
                            </span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6">
                      <h4 className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-white/40">
                        {dictionary.projects.stack}
                      </h4>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10px] text-white/65"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <ButtonLink
                        href={project.links.demo}
                        external
                        aria-label={`${dictionary.common.viewProject} — ${project.name}`}
                        icon={<ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
                      >
                        {dictionary.common.viewProject}
                      </ButtonLink>
                      <ButtonLink
                        href={project.links.github}
                        external
                        variant="secondary"
                        aria-label={`${dictionary.common.github} — ${project.name}`}
                        icon={<GitHubIcon className="size-4" />}
                      >
                        {dictionary.common.github}
                      </ButtonLink>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="relative mt-6 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-r from-primary/[0.07] via-white/[0.02] to-transparent p-6 sm:p-8 lg:flex-row lg:items-center">
            <div className="relative">
              <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {dictionary.projects.ctaTitle}
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {dictionary.projects.ctaText}
              </p>
            </div>
            <ButtonLink
              href="#contact"
              variant="secondary"
              className="shrink-0"
              icon={<ArrowUpRight className="size-4" />}
            >
              {dictionary.projects.ctaButton}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
