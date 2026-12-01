import {
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Users,
} from "lucide-react";
import type { Project } from "@/lib/content";

const accentStyles = {
  blue: {
    glow: "bg-primary/20",
    bar: "from-primary via-blue-400 to-cyan-300",
    line: "bg-primary/70",
    dot: "bg-primary",
  },
  cyan: {
    glow: "bg-cyan-400/20",
    bar: "from-cyan-400 via-sky-400 to-blue-500",
    line: "bg-cyan-300/70",
    dot: "bg-cyan-300",
  },
  violet: {
    glow: "bg-violet-500/20",
    bar: "from-violet-400 via-indigo-400 to-blue-500",
    line: "bg-violet-300/70",
    dot: "bg-violet-300",
  },
} as const;

const bars = [42, 64, 48, 78, 58, 88, 70, 96];

type PreviewLabels = {
  dashboard: string;
  stock: string;
  sales: string;
  alerts: string;
  weekly: string;
  live: string;
  ui: string;
};

export function ProjectPreview({
  project,
  label,
  labels,
}: {
  project: Project;
  label: string;
  labels: PreviewLabels;
}) {
  const accent = accentStyles[project.accent];

  return (
    <div
      role="img"
      aria-label={label}
      className="relative flex min-h-[360px] items-center justify-center overflow-hidden border-b border-white/[0.08] bg-[#050912] p-5 sm:min-h-[430px] sm:p-8 lg:border-b-0 lg:border-e"
    >
      <div className={`absolute -left-16 top-0 size-72 rounded-full ${accent.glow} blur-[100px]`} />
      <div className="absolute -bottom-20 right-0 size-72 rounded-full bg-cyan-400/10 blur-[100px]" />
      <div className="absolute inset-0 grid-lines opacity-30" />

      <div className="relative w-full max-w-[440px] overflow-hidden rounded-2xl border border-white/[0.12] bg-[#080e1a] shadow-[0_40px_100px_-24px_rgba(0,0,0,0.95)] transition-transform duration-700 group-hover:scale-[1.02]">
        <div className="flex h-9 items-center gap-1.5 border-b border-white/[0.08] bg-white/[0.02] px-3.5">
          <span className="size-2 rounded-full bg-[#ff5f57]/70" />
          <span className="size-2 rounded-full bg-[#febc2e]/70" />
          <span className="size-2 rounded-full bg-[#28c840]/70" />
          <div className="mx-auto flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-white/[0.03] px-3 py-0.5 font-mono text-[8px] text-white/35">
            pharmaplus.app
          </div>
        </div>

        <div className="flex">
          <div className="flex w-12 shrink-0 flex-col items-center gap-4 border-e border-white/[0.06] bg-white/[0.015] py-4 sm:w-14">
            <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-primary to-cyan-400 font-display text-[10px] font-bold text-white shadow-[0_0_18px_-4px_rgba(59,130,246,0.8)]">
              P+
            </span>
            <div className="flex flex-col gap-3 text-white/25">
              <LayoutDashboard className="size-3.5 text-primary" />
              <Package className="size-3.5" />
              <ShoppingCart className="size-3.5" />
              <Users className="size-3.5" />
              <Settings className="mt-4 size-3.5" />
            </div>
          </div>

          <div className="min-w-0 flex-1 p-3.5 sm:p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-display text-[11px] font-semibold text-white">
                  {project.name}
                </div>
                <div className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.18em] text-white/30">
                  {labels.dashboard}
                </div>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2 py-1 font-mono text-[7px] uppercase tracking-[0.12em] text-emerald-300/80">
                <span className="size-1 rounded-full bg-emerald-400" />
                {labels.live}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {["1 248", "96", "12"].map((value, index) => (
                <div
                  key={value}
                  className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-2"
                >
                  <div className="flex items-center gap-1">
                    <span className={`size-1 rounded-full ${index === 2 ? "bg-amber-400" : accent.dot}`} />
                    <span className="font-mono text-[6px] uppercase tracking-[0.14em] text-white/30">
                      {index === 0
                        ? labels.stock
                        : index === 1
                          ? labels.sales
                          : labels.alerts}
                    </span>
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-white">
                    {value}
                  </div>
                  <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${accent.bar}`}
                      style={{ width: `${72 - index * 14}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-white/35">
                  {labels.weekly}
                </span>
                <span className="font-mono text-[7px] text-emerald-300/70">
                  +18.4%
                </span>
              </div>
              <div className="mt-3 flex h-16 items-end gap-1.5 sm:h-20">
                {bars.map((height, index) => (
                  <div key={index} className="flex flex-1 items-end">
                    <div
                      className={`w-full rounded-t-sm bg-gradient-to-t ${accent.bar} opacity-80`}
                      style={{ height: `${height}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 space-y-2">
              {[0, 1, 2].map((row) => (
                <div
                  key={row}
                  className="flex items-center gap-2 rounded-md border border-white/[0.05] bg-white/[0.015] px-2.5 py-2"
                >
                  <span className={`size-1.5 rounded-full ${accent.dot} opacity-70`} />
                  <span className="h-1 w-16 rounded-full bg-white/15" />
                  <span className="h-1 w-10 rounded-full bg-white/[0.08]" />
                  <span className="ms-auto h-1 w-8 rounded-full bg-white/10" />
                  <span className="h-3 w-9 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 hidden items-center gap-2 rounded-full border border-white/10 bg-[#070c17]/80 px-3 py-1.5 font-mono text-[8px] text-white/40 backdrop-blur sm:flex">
        <span className="size-1.5 rounded-full bg-emerald-400" />
        {labels.ui}
      </div>
    </div>
  );
}
