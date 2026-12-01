import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  id?: string;
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  id,
  kicker,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        centered && "mx-auto text-center",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3",
          centered && "justify-center",
        )}
      >
        <span className="h-px w-8 bg-gradient-to-r from-primary to-transparent" />
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-primary">
          {kicker}
        </span>
      </div>
      <h2
        id={id}
        className="mt-5 text-balance font-display text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[2.7rem]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
