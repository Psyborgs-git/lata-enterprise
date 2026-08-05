import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

import { cn } from "@/lib/cn";

/**
 * A tall track containing a sticky viewport. Children receive the scroll
 * progress (0 → 1) across the track, so a sequence of states can be scrubbed
 * in place. `pages` sets the track height in viewport units.
 */
export function ScrollScene({
  children,
  pages = 3,
  className,
  innerClassName,
}: {
  children: (progress: MotionValue<number>) => ReactNode;
  pages?: number;
  className?: string;
  innerClassName?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={track}
      className={cn("relative", className)}
      style={{ height: reduced ? "auto" : `${pages * 100}vh` }}
    >
      <div
        className={cn(
          reduced
            ? "relative"
            : "sticky top-0 flex h-screen items-center overflow-hidden",
          innerClassName,
        )}
      >
        {children(scrollYProgress)}
      </div>
    </div>
  );
}

/**
 * One state within a ScrollScene, visible across [enter, exit] of the parent's
 * progress.
 *
 * Occupancy is a discrete decision rather than a scrubbed opacity ramp: the
 * ranges are disjoint, so exactly one step is ever active, and the fade between
 * neighbours is a plain timed transition. Scrubbing opacity directly against
 * scroll made the first and last steps hold visible at the ends of the scene,
 * which showed up as two beats stacked on top of each other.
 */
export function ScrollStep({
  progress,
  range,
  children,
  className,
}: {
  progress: MotionValue<number>;
  /** [enter, exit] within the parent scene's 0–1 progress. */
  range: [number, number];
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [enter, exit] = range;
  // The final step stays occupied through the tail of the scene.
  const last = exit >= 0.999;

  const occupies = (p: number) => p >= enter && (last || p < exit);
  const [active, setActive] = useState(() => occupies(progress.get()));

  useMotionValueEvent(progress, "change", (p) => {
    setActive(occupies(p));
  });

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("will-change-[opacity,transform]", className)}
      initial={false}
      animate={{ opacity: active ? 1 : 0, y: active ? 0 : 28 }}
      transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
      aria-hidden={!active}
    >
      {children}
    </motion.div>
  );
}

/** Horizontal rail that slides through its content as the scene scrubs. */
export function ScrollRail({
  progress,
  children,
  distance = -60,
  className,
}: {
  progress: MotionValue<number>;
  children: ReactNode;
  /** Percent of its own width the rail travels. */
  distance?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const x = useTransform(progress, [0, 1], ["2%", `${distance}%`]);

  if (reduced) {
    return (
      <div className={cn("flex gap-6 overflow-x-auto pb-4", className)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div className={cn("flex will-change-transform", className)} style={{ x }}>
      {children}
    </motion.div>
  );
}
