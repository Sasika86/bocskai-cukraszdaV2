"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * The site's signature element: a copper stitch-line drawn from traditional
 * Kalotaszeg Hungarian embroidery patterns. Reads as heritage and as piping-bag
 * flourish at once. Used sparingly, between major sections only.
 */
export default function Stitch({ dark = false }: { dark?: boolean }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={`relative w-full h-[42px] overflow-hidden flex items-center ${dark ? "bg-espresso" : ""}`}>
      <div
        className="absolute inset-0 opacity-60"
        style={{ background: "radial-gradient(ellipse 400px 40px at center, rgba(184,112,63,0.12), transparent 70%)" }}
      />
      <svg viewBox="0 0 1200 34" preserveAspectRatio="none" className="relative w-full h-[34px]">
        <motion.path
          d="M0,17 C50,2 100,32 150,17 C200,2 250,32 300,17 C350,2 400,32 450,17 C500,2 550,32 600,17 C650,2 700,32 750,17 C800,2 850,32 900,17 C950,2 1000,32 1050,17 C1100,2 1150,32 1200,17"
          fill="none"
          stroke="#B8703F"
          strokeWidth="1.4"
          initial={shouldReduceMotion ? false : { pathLength: 0 }}
          whileInView={shouldReduceMotion ? undefined : { pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.8, ease: [0.16, 0.8, 0.24, 1] }}
        />
      </svg>
    </div>
  );
}
