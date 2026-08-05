import { useRef, type RefObject } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/cn";
import { Picture } from "@/components/ui/Picture";

/** Direction of the slow drift. Kept coarse on purpose — subtlety is the point. */
type Drift = "in" | "out" | "left" | "right" | "up";

const DRIFT: Record<Drift, { scale: [number, number]; x: number[]; y: number[] }> = {
  in: { scale: [1, 1.09], x: [0, 0], y: [0, 0] },
  out: { scale: [1.09, 1], x: [0, 0], y: [0, 0] },
  left: { scale: [1.06, 1.06], x: [1.5, -1.5], y: [0, 0] },
  right: { scale: [1.06, 1.06], x: [-1.5, 1.5], y: [0, 0] },
  up: { scale: [1.07, 1.07], x: [0, 0], y: [1.5, -1.5] },
};

/**
 * A still that breathes. Runs a very slow looping Ken Burns drift so a
 * photograph reads as alive without the weight or battery cost of video.
 *
 * The animation is CSS-driven (not scroll-driven) so it keeps moving while the
 * visitor sits still — this is the piece that replaces the hero video.
 */
export function KenBurns({
  name,
  alt,
  drift = "in",
  duration = 28,
  priority = false,
  className,
  sizes,
}: {
  name: string;
  alt: string;
  drift?: Drift;
  /** Seconds for one full there-and-back cycle. Long is better. */
  duration?: number;
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  const reduced = useReducedMotion();
  const d = DRIFT[drift];

  if (reduced) {
    return (
      <div className={cn("overflow-hidden", className)}>
        <Picture
          name={name}
          alt={alt}
          priority={priority}
          className="block h-full w-full"
          sizes={sizes}
        />
      </div>
    );
  }

  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        className="h-full w-full will-change-transform"
        initial={false}
        animate={{
          scale: [d.scale[0], d.scale[1], d.scale[0]],
          x: [`${d.x[0]}%`, `${d.x[1]}%`, `${d.x[0]}%`],
          y: [`${d.y[0]}%`, `${d.y[1]}%`, `${d.y[0]}%`],
        }}
        transition={{
          duration,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "loop",
        }}
      >
        <Picture
          name={name}
          alt={alt}
          priority={priority}
          className="block h-full w-full"
          sizes={sizes}
        />
      </motion.div>
    </div>
  );
}

/**
 * Ken Burns plus a scroll-linked vertical offset, for full-bleed backgrounds.
 * The drift keeps the frame alive; the scroll offset gives it depth as the
 * page moves past.
 */
export function DriftingBackdrop({
  name,
  alt,
  track,
  className,
  priority = false,
  /** Viewport-height percent travelled across the tracked element. */
  parallax = 12,
  duration = 32,
}: {
  name: string;
  alt: string;
  track?: RefObject<HTMLElement | null>;
  className?: string;
  priority?: boolean;
  parallax?: number;
  duration?: number;
}) {
  const reduced = useReducedMotion();
  const fallback = useRef<HTMLDivElement>(null);
  const target = track ?? fallback;

  const { scrollYProgress } = useScroll({
    target,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", `${parallax}%`]);

  if (reduced) {
    return (
      <div ref={fallback} className={cn("overflow-hidden", className)}>
        <Picture
          name={name}
          alt={alt}
          priority={priority}
          className="block h-full w-full"
          sizes="100vw"
        />
      </div>
    );
  }

  return (
    <div ref={fallback} className={cn("overflow-hidden", className)}>
      <motion.div className="h-full w-full will-change-transform" style={{ y }}>
        <motion.div
          className="h-full w-full will-change-transform"
          initial={false}
          animate={{ scale: [1.04, 1.12, 1.04] }}
          transition={{
            duration,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
          }}
        >
          <Picture
            name={name}
            alt={alt}
            priority={priority}
            className="block h-full w-full"
            sizes="100vw"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
