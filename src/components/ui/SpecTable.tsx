import { cn } from "@/lib/cn";

export type Spec = { label: string; value: string };

/**
 * Technical data in mono, set as a definition list of hairline rows. This is
 * the detail that makes the site read as an industrial supplier rather than a
 * cosmetics brand — so it stays deliberately unstyled and dense.
 */
export function SpecTable({
  specs,
  className,
  columns = 1,
}: {
  specs: Spec[];
  className?: string;
  columns?: 1 | 2;
}) {
  return (
    <dl
      className={cn(
        "font-mono text-spec",
        columns === 2 && "sm:grid sm:grid-cols-2 sm:gap-x-12",
        className,
      )}
    >
      {specs.map((spec) => (
        <div
          key={spec.label}
          className="rule flex items-baseline justify-between gap-6 border-t py-3.5"
        >
          <dt className="uppercase tracking-[0.11em] opacity-50">{spec.label}</dt>
          <dd className="text-right tracking-tight tabular-nums">{spec.value}</dd>
        </div>
      ))}
    </dl>
  );
}
