"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";

import { testimonialsSection } from "@/lib/content/shared";

/** One large quote at a time, switched by the names below it. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const items = testimonialsSection.items;
  const item = items[index];

  return (
    <section aria-labelledby="testimonials-title" className="shell py-20 lg:py-28">
      <h2 id="testimonials-title" className="t-label text-stone">
        {testimonialsSection.heading}
      </h2>

      <div className="mt-8 min-h-[12em] lg:min-h-[9em]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.blockquote
            key={item.name}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
            className="max-w-[26em] text-[clamp(1.5rem,1rem+2vw,2.75rem)] leading-[1.15] font-medium tracking-[-0.025em]"
          >
            “{item.quote}”
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {items.map((t, i) => (
          <button
            key={t.name}
            type="button"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className={clsx(
              "flex flex-col items-start rounded-2xl px-4 py-3 text-left transition-colors",
              i === index ? "bg-ink text-paper" : "bg-mist text-ink hover:bg-[#dcdbd1]",
            )}
          >
            <span className="text-[0.9375rem] font-medium">{t.name}</span>
            <span className={clsx("t-small", i === index ? "text-paper/60" : "text-stone")}>{t.detail}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
