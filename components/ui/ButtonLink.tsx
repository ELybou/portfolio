import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
  icon?: ReactNode;
  "aria-label"?: string;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white shadow-[0_14px_45px_-14px_rgba(59,130,246,0.85)] hover:-translate-y-0.5 hover:bg-primary-hover hover:shadow-[0_18px_55px_-14px_rgba(59,130,246,0.95)]",
  secondary:
    "border border-white/10 bg-white/[0.04] text-white backdrop-blur hover:-translate-y-0.5 hover:border-primary/40 hover:bg-white/[0.07]",
  ghost:
    "text-muted-foreground hover:text-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className,
  icon,
  "aria-label": ariaLabel,
}: ButtonLinkProps) {
  const classes = cn(
    "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    variants[variant],
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {children}
        {icon}
      </a>
    );
  }

  return (
    <a href={href} className={classes} aria-label={ariaLabel}>
      {children}
      {icon}
    </a>
  );
}
