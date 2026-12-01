"use client";

import { useReducedMotion } from "@/lib/useReducedMotion";
import type { Variants } from "motion/react";
import * as m from "motion/react-m";
import { EASE_OUT } from "@/lib/animation";

const wordContainer: Variants = {
  hidden: {},
  visible: (delay: number = 0) => ({
    transition: { staggerChildren: 0.05, delayChildren: delay },
  }),
};

const wordItem: Variants = {
  hidden: { opacity: 0, y: "0.6em", filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

type AnimatedTextProps = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
};

/** Reveals text word by word, rising out of a blur, when scrolled into view */
export function AnimatedText({
  text,
  as = "span",
  className,
  delay = 0,
}: AnimatedTextProps) {
  const reduceMotion = useReducedMotion();
  const Tag = m[as];

  if (reduceMotion) {
    const Plain = as;
    return <Plain className={className}>{text}</Plain>;
  }

  const words = text.split(" ");

  return (
    <Tag
      className={className}
      aria-label={text}
      initial="hidden"
      custom={delay}
      variants={wordContainer}
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
    >
      {words.map((word, i) => (
        <m.span
          key={`${word}-${i}`}
          variants={wordItem}
          className="inline-block whitespace-pre"
          aria-hidden
        >
          {i < words.length - 1 ? `${word} ` : word}
        </m.span>
      ))}
    </Tag>
  );
}
