export function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      <div className="absolute inset-0 grid-lines opacity-[0.32]" />
      <div className="absolute left-1/2 top-[-18rem] h-[34rem] w-[54rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[130px]" />
      <div className="absolute -left-40 top-[28%] size-[26rem] rounded-full bg-cyan-500/8 blur-[130px]" />
      <div className="absolute -right-44 top-[58%] size-[28rem] rounded-full bg-indigo-500/10 blur-[140px]" />
      <div className="absolute bottom-[-12rem] left-1/2 h-[28rem] w-[44rem] -translate-x-1/2 rounded-full bg-primary/8 blur-[140px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_18%,var(--background)_76%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
    </div>
  );
}
