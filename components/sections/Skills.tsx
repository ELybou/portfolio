"use client";

import { Code2, Database, Server, Smartphone, Sparkles, Wrench } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories, type SkillCategoryId } from "@/lib/content";

const categoryIcons: Record<SkillCategoryId, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  database: Database,
  mobile: Smartphone,
  tools: Wrench,
};

const cardSpans = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
];

export function Skills() {
  const { dictionary } = useLanguage();

  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="shell">
        <SectionHeading
          id="skills-title"
          kicker={dictionary.skills.kicker}
          title={dictionary.skills.title}
          description={dictionary.skills.description}
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {skillCategories.map((category, index) => {
            const copy = dictionary.skills.categories[category.id];
            const Icon = categoryIcons[category.id];
            const featured = index < 2;

            return (
              <Reveal
                key={category.id}
                delay={index * 0.05}
                className={cardSpans[index]}
              >
                <article
                  className={featured
                    ? "group relative h-full overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br from-primary/[0.08] via-white/[0.025] to-transparent p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_30px_70px_-40px_rgba(59,130,246,0.7)]"
                    : "group relative h-full overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[0_30px_70px_-40px_rgba(59,130,246,0.5)]"
                  }
                >
                  <div className="absolute -right-12 -top-12 size-32 rounded-full bg-primary/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 sm:opacity-0" />
                  <span className="absolute right-5 top-5 font-mono text-[10px] text-white/15">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="grid size-10 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                    <Icon className="size-[18px]" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-white">
                    {copy.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {copy.description}
                  </p>
                  <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                    {category.skills.length} {dictionary.skills.count}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-[12px] text-white/70 transition-colors duration-300 hover:border-primary/30 hover:bg-primary/[0.06] hover:text-white"
                      >
                        <span className="size-1 rounded-full bg-primary/70" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 sm:items-center sm:p-5">
            <Sparkles className="mt-0.5 size-4 shrink-0 text-primary sm:mt-0" />
            <p className="text-xs leading-relaxed text-muted-foreground">
              {dictionary.skills.note}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
