import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Link } from "react-router-dom";

import { cn } from "@/lib/cn";

type Variant = "solid" | "outline" | "ghost" | "inverse";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2.5 font-mono text-spec uppercase tracking-[0.11em] font-medium transition-all duration-300 ease-[var(--ease-out-expo)] disabled:opacity-40 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-bone-bright hover:bg-indigo",
  outline:
    "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-bone-bright",
  ghost: "text-ink hover:text-indigo",
  inverse: "bg-bone-bright text-ink hover:bg-mist",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5",
  lg: "h-14 px-7",
};

/** Arrow that nudges on hover — the one shared affordance across all CTAs. */
function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="size-3.5 shrink-0 transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
    >
      <path
        d="M2.5 8h11m0 0L9 3.5M13.5 8 9 12.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="square"
      />
    </svg>
  );
}

type SharedProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  children: ReactNode;
  className?: string;
};

export function Button({
  variant = "solid",
  size = "md",
  withArrow = false,
  children,
  className,
  ...rest
}: SharedProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
      {withArrow && <Arrow />}
    </button>
  );
}

export function ButtonLink({
  to,
  variant = "solid",
  size = "md",
  withArrow = false,
  children,
  className,
  ...rest
}: SharedProps & { to: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    "to" | "children" | "className"
  >) {
  const external = /^(https?:|mailto:|tel:)/.test(to);

  if (external) {
    return (
      <a
        href={to}
        className={cn(base, variants[variant], sizes[size], className)}
      >
        {children}
        {withArrow && <Arrow />}
      </a>
    );
  }

  return (
    <Link
      to={to}
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
      {withArrow && <Arrow />}
    </Link>
  );
}

/** Text link with a rule that wipes in from the left. */
export function TextLink({
  to,
  children,
  className,
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  const external = /^(https?:|mailto:|tel:)/.test(to);
  const inner = (
    <>
      {children}
      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover:scale-x-100" />
    </>
  );
  const classes = cn(
    "group relative inline-flex items-center gap-1.5 transition-colors",
    className,
  );

  return external ? (
    <a href={to} className={classes}>
      {inner}
    </a>
  ) : (
    <Link to={to} className={classes}>
      {inner}
    </Link>
  );
}
