"use client";

import { motion, useScroll } from "framer-motion";

/** A 2px accent line under the nav that fills as you read down the page. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden
      data-testid="scroll-progress"
      className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
