import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

export function Shell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const reduced = useReducedMotion();

  return (
    <SmoothScroll>
      <Nav />
      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          id="main"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />
    </SmoothScroll>
  );
}
