"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { hero } from "@/lib/content/home";
import { Button } from "@/components/Buttons";

const ease = [0.22, 1, 0.36, 1] as const;

function Corner({ lines, align = "left" }: { lines: string[]; align?: "left" | "right" }) {
  return (
    <p className={`t-label ${align === "right" ? "text-right" : ""}`}>
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </p>
  );
}

/**
 * Poster hero: corner labels like the side of a tin, the wordmark across the
 * middle, and an iced matcha rising from the bottom edge. Leaf shadows drift
 * over the paper, which is what the name means.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const cupY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "-12%"]);
  const markY = useTransform(scrollYProgress, [0, 1], ["0%", reduced ? "0%" : "40%"]);

  const fade = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease, delay },
        };

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-paper"
    >
      {/* Leaf shadows. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <span
          className="leaf-shadow sway-a -top-[6%] -right-[8%] h-[70vmin] w-[80vmin]"
          style={{ backgroundImage: "url(/assets/img/site/leaf-shadow.svg)" }}
        />
        <span
          className="leaf-shadow sway-b top-[30%] -left-[18%] h-[55vmin] w-[62vmin] -scale-x-100 opacity-[0.1]"
          style={{ backgroundImage: "url(/assets/img/site/leaf-shadow.svg)" }}
        />
      </div>

      <motion.div {...fade(0.9)} className="shell flex justify-between gap-6 pt-24 sm:pt-28">
        <Corner lines={hero.corners.topLeft} />
        <Corner lines={hero.corners.topRight} align="right" />
      </motion.div>

      <motion.div style={{ y: markY }} className="relative z-0 mt-[8vh] flex flex-col items-center text-center sm:mt-[6vh]">
        <h1 id="hero-title" className="w-full">
          <span className="sr-only">
            {hero.wordmark}: {hero.headline.join(" ")}
          </span>
          <span aria-hidden className="t-mark flex justify-center overflow-hidden pb-[0.04em]">
            {hero.wordmark.split("").map((letter, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={reduced ? false : { y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, ease, delay: 0.1 + i * 0.05 }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p
          {...fade(0.6)}
          aria-hidden
          className="mt-6 text-[clamp(1.125rem,0.8rem+1.4vw,2rem)] leading-[1.05] font-semibold tracking-[-0.02em] uppercase"
        >
          {hero.headline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </motion.p>

        <motion.div {...fade(0.75)} className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href={hero.cta.href} label={hero.cta.label} />
          <Button href={hero.secondaryCta.href} label={hero.secondaryCta.label} tone="ghost" />
        </motion.div>
      </motion.div>

      {/* The cup, cropped by the bottom of the screen. */}
      <div className="relative mt-10 flex flex-1 items-end justify-center">
        <motion.div style={{ y: cupY }} className="relative -mb-[38%] w-[min(78vw,560px)] sm:-mb-[30%]">
          <motion.div
            initial={reduced ? false : { y: "30%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 1.4, ease, delay: 0.35 }}
          >
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={hero.image.width}
            height={hero.image.height}
            priority
            sizes="(min-width: 768px) 560px, 78vw"
            className="h-auto w-full drop-shadow-[0_30px_40px_rgba(29,48,12,0.18)]"
          />
          </motion.div>
        </motion.div>

        <motion.div
          {...fade(1.1)}
          className="shell pointer-events-none absolute inset-x-0 bottom-6 flex justify-between gap-6 sm:bottom-8"
        >
          <Corner lines={hero.corners.bottomLeft} />
          <Corner lines={hero.corners.bottomRight} align="right" />
        </motion.div>
      </div>

      <span aria-hidden className="font-kanji absolute top-1/2 right-3 hidden -translate-y-1/2 text-sm tracking-[0.5em] text-stone [writing-mode:vertical-rl] lg:block">
        {hero.kanji}
      </span>
    </section>
  );
}
