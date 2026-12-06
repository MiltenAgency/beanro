"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

import { intro } from "@/lib/content/home";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}

/** The opening paragraph lights up word by word as it passes through the viewport. */
export function Intro() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = intro.split(" ");

  return (
    <section className="shell py-24 lg:py-40">
      <p
        ref={ref}
        className="mx-auto max-w-[23em] text-[clamp(1.625rem,1rem+2.3vw,3.25rem)] leading-[1.15] font-medium tracking-[-0.03em]"
      >
        {reduced
          ? intro
          : words.map((word, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {word}
              </Word>
            ))}
      </p>
    </section>
  );
}
