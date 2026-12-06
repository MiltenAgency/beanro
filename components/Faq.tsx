"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { faqSection } from "@/lib/content/shared";

export function Faq() {
  const [open, setOpen] = useState<number>(0);
  const reduced = useReducedMotion();
  const uid = useId();

  return (
    <section aria-labelledby={`${uid}-title`} className="shell py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 id={`${uid}-title`} className="t-h2 uppercase">
            {faqSection.heading}
          </h2>
          <p className="t-lede mt-5 max-w-sm text-stone">{faqSection.body}</p>
        </div>

        <ul>
          {faqSection.items.map((item, i) => {
            const expanded = open === i;
            return (
              <li key={item.question} className="border-t border-ink/10 last:border-b">
                <h3>
                  <button
                    type="button"
                    id={`${uid}-q-${i}`}
                    aria-expanded={expanded}
                    aria-controls={`${uid}-a-${i}`}
                    onClick={() => setOpen(expanded ? -1 : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg font-semibold tracking-[-0.015em] sm:text-xl"
                  >
                    {item.question}
                    <span aria-hidden className="relative h-4 w-4 shrink-0">
                      <span className="absolute top-1/2 left-0 h-[1.5px] w-4 -translate-y-1/2 bg-ink" />
                      <span
                        className="absolute top-1/2 left-0 h-[1.5px] w-4 -translate-y-1/2 bg-ink transition-transform duration-300"
                        style={{ transform: `translateY(-50%) rotate(${expanded ? 0 : 90}deg)` }}
                      />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      id={`${uid}-a-${i}`}
                      role="region"
                      aria-labelledby={`${uid}-q-${i}`}
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="t-body max-w-[38rem] pb-7 text-stone">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
