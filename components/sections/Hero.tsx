"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { AbstractCodeVisual } from "@/components/visuals/AbstractCodeVisual";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Hero() {
  const { dictionary } = useLanguage();
  const reduceMotion = useReducedMotion();
  const interests = dictionary.hero.interests;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % interests.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [interests.length, reduceMotion]);

  const word = interests[index] ?? interests[0];

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.09, delayChildren: 0.12 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease },
    },
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-40"
    >
      <div className="shell">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-6 xl:gap-10">
          <motion.div
            variants={container}
            initial={reduceMotion ? false : "hidden"}
            animate="show"
            className="max-w-2xl lg:col-span-7"
          >
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/[0.06] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-primary">
                <span className="relative flex size-1.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-70" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
                </span>
                {dictionary.hero.eyebrow}
              </span>
            </motion.div>

            <motion.h1
              id="hero-title"
              variants={item}
              className="mt-7 font-display text-[clamp(2.9rem,10vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-white"
            >
              <span className="mb-5 block font-sans text-sm font-medium tracking-normal text-muted-foreground sm:text-base">
                {dictionary.hero.greeting}
              </span>
              <span className="block">Elybou</span>
              <span className="text-gradient block pb-2">Wedad</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-lg font-medium leading-snug tracking-tight text-white/90 sm:text-xl lg:text-2xl"
            >
              <span>{dictionary.hero.roleLine}</span>{" "}
              <span className="text-primary">{dictionary.hero.roleAccent}</span>
            </motion.p>

            <motion.div
              variants={item}
              aria-hidden="true"
              className="mt-5 flex min-h-6 flex-wrap items-baseline gap-x-2 gap-y-1"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/80">
                {dictionary.hero.interestPrefix}
              </span>
              <span className="relative inline-flex overflow-hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={word}
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.32, ease }}
                    className="text-sm font-medium text-primary sm:text-base"
                  >
                    {word}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base"
            >
              {dictionary.hero.description}
            </motion.p>

            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <ButtonLink
                href="#projects"
                icon={<ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />}
              >
                {dictionary.hero.primaryCta}
              </ButtonLink>
              <ButtonLink
                href="#contact"
                variant="secondary"
                icon={<Mail className="size-4 text-primary" />}
              >
                {dictionary.hero.secondaryCta}
              </ButtonLink>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground/70">
                {dictionary.hero.socialLabel}
              </span>
              <span className="h-px w-6 bg-white/10" />
              <SocialLinks />
            </motion.div>
          </motion.div>

          <div className="relative lg:col-span-5">
            <AbstractCodeVisual />
          </div>
        </div>

        <div className="mt-14 hidden items-center gap-3 lg:flex">
          <a
            href="#about"
            aria-label={dictionary.common.scroll}
            className="group grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-muted-foreground transition-colors hover:border-primary/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
          >
            <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" />
          </a>
          <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground/60">
            {dictionary.common.scroll}
          </span>
        </div>
      </div>
    </section>
  );
}
