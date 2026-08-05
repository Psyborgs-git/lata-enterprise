import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Every band on the site is a Section. `surface` swaps the whole colour
 * context; `.surface-ink` is what hairlines and focus rings key off.
 */
export function Section({
  children,
  surface = "bone",
  className,
  id,
  contain = true,
}: {
  children: ReactNode;
  surface?: "bone" | "bone-bright" | "ink" | "indigo";
  className?: string;
  id?: string;
  contain?: boolean;
}) {
  const surfaces = {
    bone: "bg-bone text-ink",
    "bone-bright": "bg-bone-bright text-ink",
    ink: "surface-ink bg-ink text-bone grain",
    indigo: "surface-ink bg-indigo-deep text-bone grain",
  } as const;

  return (
    <section
      id={id}
      className={cn(
        "relative py-(--spacing-section)",
        surfaces[surface],
        contain && "contain-section",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function Eyebrow({
  children,
  className,
  index,
}: {
  children: ReactNode;
  className?: string;
  /** Optional section number, rendered as a dimmed prefix. */
  index?: string;
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 opacity-70", className)}>
      {index && <span className="opacity-50">{index}</span>}
      <span>{children}</span>
    </p>
  );
}

/**
 * Standard section head: mono eyebrow, serif display headline, optional lede.
 * `align="split"` puts the lede in a right-hand column on wide screens.
 */
export function SectionHeading({
  eyebrow,
  eyebrowIndex,
  title,
  lede,
  align = "stack",
  className,
}: {
  eyebrow?: string;
  eyebrowIndex?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "stack" | "split";
  className?: string;
}) {
  if (align === "split") {
    return (
      <div
        className={cn(
          "grid gap-x-16 gap-y-8 lg:grid-cols-12 lg:items-end",
          className,
        )}
      >
        <div className="lg:col-span-7">
          {eyebrow && (
            <Reveal>
              <Eyebrow index={eyebrowIndex} className="mb-6">
                {eyebrow}
              </Eyebrow>
            </Reveal>
          )}
          <Reveal delay={0.06}>
            <h2 className="font-display text-display-md">{title}</h2>
          </Reveal>
        </div>
        {lede && (
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="text-lede max-w-prose opacity-70">{lede}</div>
          </Reveal>
        )}
      </div>
    );
  }

  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && (
        <Reveal>
          <Eyebrow index={eyebrowIndex} className="mb-6">
            {eyebrow}
          </Eyebrow>
        </Reveal>
      )}
      <Reveal delay={0.06}>
        <h2 className="font-display text-display-md">{title}</h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.12}>
          <div className="text-lede mt-6 max-w-prose opacity-70">{lede}</div>
        </Reveal>
      )}
    </div>
  );
}
