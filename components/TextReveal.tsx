"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE_SILK } from "@/lib/motion";

interface TextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  wordDelay?: number;
  /**
   * Set true for above-the-fold content (hero headlines) that's guaranteed
   * visible on mount — Hero.tsx and PageHero.tsx both use this. Renders a
   * pure CSS @keyframes animation (see .animate-word-reveal in
   * globals.css) instead of a Framer Motion whileInView/animate reveal.
   * This is deliberate: a JS-driven, IntersectionObserver-gated animation
   * nested inside a parent with its own scroll-linked motion values can, in
   * practice, miss its trigger window and leave the text permanently
   * hidden — which is exactly what happened here before this fix. A CSS
   * animation cannot get stuck: it always runs from its `from` state to its
   * `to` state as soon as the element paints, with no observer involved.
   */
  immediate?: boolean;
}

/**
 * Splits text into words, each masked behind overflow-hidden and revealed
 * with a staggered upward slide — the classic Awwwards headline treatment.
 * Falls back to a plain reveal for reduced-motion users.
 */
export default function TextReveal({
  text,
  as = "h1",
  className = "",
  delay = 0,
  wordDelay = 0.055,
  immediate = false,
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");
  const Tag = as;

  if (shouldReduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  if (immediate) {
    return (
      <Tag className={className}>
        {words.map((word, i) => (
          <span key={i} className="inline-block overflow-hidden align-top pb-[0.12em] -mb-[0.12em]">
            <span
              className="inline-block animate-word-reveal"
              style={{ animationDelay: `${delay + i * wordDelay}s` }}
            >
              {word}
              {i < words.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-top pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: EASE_SILK, delay: delay + i * wordDelay }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
