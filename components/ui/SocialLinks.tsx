"use client";

import { siteConfig } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

type SocialLinksProps = {
  className?: string;
  compact?: boolean;
};

export function SocialLinks({ className, compact = false }: SocialLinksProps) {
  const { dictionary } = useLanguage();

  const links = [
    {
      label: dictionary.common.github,
      href: siteConfig.github,
      icon: GitHubIcon,
    },
    {
      label: dictionary.common.linkedin,
      href: siteConfig.linkedin,
      icon: LinkedInIcon,
    },
  ];

  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} — ${dictionary.common.externalLink}`}
            className={cn(
              "inline-flex items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70",
              compact ? "size-9" : "size-10",
            )}
          >
            <Icon className={compact ? "size-4" : "size-[17px]"} />
          </a>
        </li>
      ))}
    </ul>
  );
}
