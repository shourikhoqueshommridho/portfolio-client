"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  centered?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  centered = true,
  className = "",
}: SectionHeadingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={`${centered ? "text-center" : "text-left"} mb-16 ${className}`}>
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-brand to-brand-deep bg-clip-text text-transparent font-mono tracking-[0.3em] uppercase text-xs md:text-sm mb-2 font-bold"
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, delay: 0.08 }}
        className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight"
      >
        {title}
      </motion.h2>
      <div
        className={`w-20 h-1 gradient-bg mt-4 rounded-full ${centered ? "mx-auto" : ""}`}
      />
    </div>
  );
}
