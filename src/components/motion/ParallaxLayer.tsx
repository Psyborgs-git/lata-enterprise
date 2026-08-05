import type { ReactNode, RefObject } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/cn";

/**
 * Translates its children at a rate offset from the scroll, which is how the
 * layered product renders get their sense of depth without WebGL. Stack
 * several with increasing `speed` — backdrop slowest, subject fastest.
 *
 * `speed` is expressed in viewport-height percent travelled across the full
 * scroll range of the tracked element.
 */
export function ParallaxLayer({
  children,
  speed = 10,
  scale = 1,
  track,
  className,
}: {
  children: ReactNode;
  speed?: number;
  /** Scales up over the scroll range; 1 disables. */
  scale?: number;
  /** Element whose scroll progress drives the effect. Defaults to viewport. */
  track?: RefObject<HTMLElement | null>;
  className?: string;
}) {
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll(
    track ? { target: track, offset: ["start end", "end start"] } : undefined,
  );

  const y = useTransform(scrollYProgress, [0, 1], ["0%", `${speed}%`]);
  const s = useTransform(scrollYProgress, [0, 1], [1, scale]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("will-change-transform", className)}
      style={scale === 1 ? { y } : { y, scale: s }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Fades and lifts away as the tracked element scrolls past — used to hand the
 * hero off to the section beneath it.
 */
export function ParallaxFade({
  children,
  track,
  className,
  lift = -60,
}: {
  children: ReactNode;
  track: RefObject<HTMLElement | null>;
  className?: string;
  lift?: number;
}) {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, lift]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={cn("will-change-transform", className)} style={{ opacity, y }}>
      {children}
    </motion.div>
  );
}
