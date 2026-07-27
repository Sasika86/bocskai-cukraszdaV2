"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { EASE_SIGNATURE, EASE_SILK } from "@/lib/motion";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  blur?: boolean;
  mask?: boolean;
  y?: number;
}

/**
 * Scroll-triggered reveal used across every page for a consistent, premium
 * motion language. Three modes:
 * - default: fade + rise
 * - blur: fade + rise + blur-to-sharp (for photography)
 * - mask: clip-path reveal (for editorial panels / large blocks)
 * Respects prefers-reduced-motion automatically.
 */
export default function Reveal({ children, className, delay = 0, blur = false, mask = false, y = 32 }: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  if (mask) {
    return (
      <motion.div
        className={className}
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, delay, ease: EASE_SILK }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={blur ? { opacity: 0, filter: "blur(16px)", scale: 1.04, y } : { opacity: 0, y }}
      whileInView={blur ? { opacity: 1, filter: "blur(0px)", scale: 1, y: 0 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: blur ? 1.2 : 0.95, delay, ease: EASE_SIGNATURE }}
    >
      {children}
    </motion.div>
  );
}
