"use client";

import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import { useEffect, useRef, useState, type RefObject } from "react";

type Preset = "fadeUp" | "fadeLeft" | "fadeRight" | "fadeIn";

const offsets: Record<Preset, { x?: number; y?: number }> = {
  fadeUp: { y: 40 },
  fadeLeft: { x: -60 },
  fadeRight: { x: 60 },
  fadeIn: {},
};

const ease = [0.25, 0.46, 0.45, 0.94] as const;

/**
 * Content is visible in the static HTML, so it shows without JavaScript and
 * never flashes. After mount, only blocks still below the screen are hidden,
 * then they animate in on scroll.
 */
function useReveal(ref: RefObject<HTMLDivElement | null>, amount: number) {
  const inView = useInView(ref, { once: true, amount });
  const reduced = useReducedMotion();
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (reduced || !ref.current) return;
    if (ref.current.getBoundingClientRect().top > window.innerHeight) {
      setArmed(true);
    }
  }, [reduced, ref]);

  return armed && !inView ? "hidden" : "visible";
}

export default function AnimateIn({
  children,
  preset = "fadeUp",
  delay = 0,
  duration = 0.6,
  className,
}: {
  children: React.ReactNode;
  preset?: Preset;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useReveal(ref, 0.2);
  const variants: Variants = {
    hidden: { opacity: 0, ...offsets[preset], transition: { duration: 0 } },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration, delay, ease } },
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={state}
      variants={variants}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.1,
}: {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const state = useReveal(ref, 0.1);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={state}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: staggerDelay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 32, transition: { duration: 0 } },
        visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
      }}
    >
      {children}
    </motion.div>
  );
}
