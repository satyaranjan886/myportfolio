"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import {
  fadeUp,
  motionDuration,
  motionEase,
} from "@/components/animations/motion-tokens";
import { cn } from "@/lib/utils";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

const itemVariants = {
  hidden: fadeUp.hidden,
  visible: {
    ...fadeUp.visible,
    transition: {
      duration: motionDuration.slow,
      ease: motionEase,
    },
  },
};

export function HeroEntrance({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={cn("max-w-3xl space-y-6 sm:space-y-7", className)}>{children}</div>;
  }

  return (
    <motion.div
      className={cn("max-w-3xl space-y-6 sm:space-y-7", className)}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {children}
    </motion.div>
  );
}

export function HeroEntranceItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}
