"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Atom, Code2, Database, Layers } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const chips = [
  {
    label: "React",
    Icon: Atom,
    className:
      "start-[2%] top-[12%] text-sky-300 border-sky-400/20 bg-sky-400/[0.07]",
    delay: 0,
  },
  {
    label: "Django",
    Icon: Code2,
    className:
      "end-[1%] top-[24%] text-emerald-300 border-emerald-400/20 bg-emerald-400/[0.07]",
    delay: 0.9,
  },
  {
    label: "MySQL",
    Icon: Database,
    className:
      "bottom-[18%] start-[1%] text-cyan-300 border-cyan-400/20 bg-cyan-400/[0.07]",
    delay: 1.7,
  },
  {
    label: "Next.js",
    Icon: Layers,
    className:
      "bottom-[10%] end-[3%] text-violet-300 border-violet-400/20 bg-violet-400/[0.07]",
    delay: 2.4,
  },
];

export function AbstractCodeVisual() {
  const { dictionary } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      role="img"
      aria-label={dictionary.hero.visualLabel}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-square w-full max-w-[560px]"
    >
      <div className="absolute inset-[12%] rounded-full bg-primary/20 blur-[90px]" />
      <div className="absolute inset-[23%] rounded-full bg-cyan-400/10 blur-[70px]" />

      <div className="absolute inset-[7%] rounded-full border border-white/[0.06]" />
      <div className="absolute inset-[16%] rounded-full border border-dashed border-white/[0.07]" />
      <div className="absolute inset-[25%] rounded-full border border-white/[0.04]" />

      <div className="absolute inset-[7%] animate-[spin_48s_linear_infinite] rounded-full">
        <span className="absolute left-1/2 top-0 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_16px_rgba(59,130,246,0.9)]" />
        <span className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan-300/80 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
      </div>
      <div className="absolute inset-[16%] animate-[spin_36s_linear_infinite_reverse] rounded-full">
        <span className="absolute right-0 top-1/2 size-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-violet-300/80 shadow-[0_0_12px_rgba(167,139,250,0.8)]" />
      </div>

      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -9, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 w-[84%] -translate-x-1/2 -translate-y-1/2 sm:w-[80%]"
      >
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.13] bg-[#070c17]/95 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(59,130,246,0.08)] backdrop-blur-xl">
          <div className="flex h-10 items-center gap-2 border-b border-white/[0.08] bg-white/[0.02] px-4">
            <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
            <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
            <span className="size-2.5 rounded-full bg-[#28c840]/80" />
            <div className="ms-3 flex items-center gap-2 rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1">
              <Code2 className="size-3 text-primary" />
              <span className="font-mono text-[9px] text-white/60 sm:text-[10px]">
                {dictionary.hero.codeFile}
              </span>
            </div>
            <span className="ms-auto flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-emerald-300/80 sm:text-[9px]">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              live
            </span>
          </div>

          <div className="grid grid-cols-[auto_1fr] gap-4 px-4 py-5 font-mono text-[10px] leading-7 sm:text-[11.5px]">
            <div aria-hidden="true" className="select-none text-right text-white/20">
              <div>01</div>
              <div>02</div>
              <div>03</div>
              <div>04</div>
              <div>05</div>
              <div>06</div>
              <div>07</div>
              <div>08</div>
            </div>
            <pre className="overflow-hidden text-white/75">
              <code className="block whitespace-pre">
                <span className="block">
                  <span className="text-violet-300">const</span>{" "}
                  <span className="text-sky-200">developer</span>{" "}
                  <span className="text-white/40">=</span>{" "}
                  <span className="text-white/40">{"{"}</span>
                </span>
                <span className="block">
                  {"  "}name<span className="text-white/40">:</span>{" "}
                  <span className="text-emerald-300">{"\"Elybou Wedad\""}</span>
                  <span className="text-white/40">,</span>
                </span>
                <span className="block">
                  {"  "}role<span className="text-white/40">:</span>{" "}
                  <span className="text-emerald-300">{"\"Full-Stack\""}</span>
                  <span className="text-white/40">,</span>
                </span>
                <span className="block">
                  {"  "}school<span className="text-white/40">:</span>{" "}
                  <span className="text-emerald-300">{"\"ISCAE\""}</span>
                  <span className="text-white/40">,</span>
                </span>
                <span className="block">
                  {"  "}stack<span className="text-white/40">:</span>{" "}
                  <span className="text-white/40">[</span>
                  <span className="text-emerald-300">{"\"Next.js\""}</span>
                  <span className="text-white/40">, </span>
                  <span className="text-emerald-300">{"\"Django\""}</span>
                  <span className="text-white/40">]</span>
                  <span className="text-white/40">,</span>
                </span>
                <span className="block">
                  {"  "}focus<span className="text-white/40">:</span>{" "}
                  <span className="text-emerald-300">{"\"build & learn\""}</span>
                  <span className="text-white/40">,</span>
                </span>
                <span className="block">
                  <span className="text-white/40">{"}"}</span>
                  <span className="ms-2 inline-block h-3.5 w-[2px] translate-y-0.5 animate-[blink_1.1s_steps(1)_infinite] bg-primary" />
                </span>
                <span className="block text-white/25">
                  {"// "}always learning
                </span>
              </code>
            </pre>
          </div>

          <div className="flex items-center gap-2 border-t border-white/[0.08] bg-[#050912]/80 px-4 py-2.5 font-mono text-[9px] text-white/45 sm:text-[10px]">
            <span className="text-primary">$</span>
            <span className="text-white/70">{dictionary.hero.terminalCommand}</span>
            <span className="ms-auto flex items-center gap-1.5 text-emerald-300/70">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              {dictionary.hero.terminalStatus}
            </span>
          </div>
        </div>
      </motion.div>

      {chips.map(({ label, Icon, className, delay }) => (
        <motion.div
          key={label}
          animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay,
          }}
          className={`absolute z-10 flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.12em] backdrop-blur-md sm:text-[10px] ${className}`}
        >
          <Icon className="size-3" />
          {label}
        </motion.div>
      ))}

      <div className="absolute bottom-[4%] left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.2em] text-white/45 backdrop-blur sm:text-[9px]">
        <span className="size-1 rounded-full bg-primary" />
        {dictionary.hero.orbitLabel}
      </div>

      <span className="absolute left-[8%] top-[42%] font-mono text-xs text-primary/40">+</span>
      <span className="absolute right-[9%] top-[55%] font-mono text-xs text-cyan-300/40">+</span>
      <span className="absolute bottom-[32%] right-[18%] size-1 rounded-full bg-white/20" />
    </motion.div>
  );
}
