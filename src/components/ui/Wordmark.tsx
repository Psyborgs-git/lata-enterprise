import { cn } from "@/lib/cn";

/**
 * House mark: a dye droplet held inside the ring of a vat — the moment a
 * chemical becomes a colour. Drawn on a 24-unit grid so it aligns to the
 * type baseline at any size.
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("size-6", className)}
    >
      <circle cx="12" cy="12" r="10.75" stroke="currentColor" strokeWidth="1.25" />
      <path
        d="M12 4.9c0 0 4.6 5.35 4.6 8.4a4.6 4.6 0 1 1-9.2 0c0-3.05 4.6-8.4 4.6-8.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Wordmark({
  className,
  showMark = true,
}: {
  className?: string;
  showMark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {showMark && <Mark className="size-[1.15em] shrink-0" />}
      <span className="font-display text-[1.05em] leading-none tracking-tight">
        Lata Enterprise
      </span>
    </span>
  );
}
