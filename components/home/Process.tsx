"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import clsx from "clsx";

import { process } from "@/lib/content/home";

type Step = (typeof process.steps)[number];

function StepItem({ step, index, active, onEnter }: { step: Step; index: number; active: boolean; onEnter: (i: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onEnter(index);
  }, [inView, index, onEnter]);

  return (
    <li ref={ref} className="border-t border-ink/10 py-10 lg:min-h-[56vh] lg:py-14">
      <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-[20px] lg:hidden">
        <Image src={step.image.src} alt={step.image.alt} fill sizes="100vw" className="object-cover" />
      </div>
      <div className={clsx("transition-opacity duration-500", active ? "lg:opacity-100" : "lg:opacity-35")}>
        <p className="t-label text-stone tabular-nums">Step {index + 1} of {process.steps.length}</p>
        <h3 className="t-h2 mt-3 uppercase">{step.title}</h3>
        <p className="t-lede mt-5 max-w-[30rem] text-stone">{step.body}</p>
      </div>
    </li>
  );
}

export function Process() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const current = process.steps[active];

  return (
    <section className="shell pb-20 lg:pb-28">
      <div>
        <h2 className="t-h1 uppercase">{process.heading}</h2>
        <p className="t-lede mt-5 max-w-2xl text-stone">{process.body}</p>
      </div>

      <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-2 lg:gap-20">
        <div className="hidden lg:block">
          <div className="sticky top-24 aspect-[4/5] max-h-[calc(100svh-8rem)] w-full overflow-hidden rounded-[28px] bg-mist">
            <AnimatePresence initial={false}>
              <motion.div
                key={current.title}
                className="absolute inset-0"
                initial={reduced ? false : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image src={current.image.src} alt={current.image.alt} fill sizes="50vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-4 left-4 flex gap-1.5" aria-hidden>
              {process.steps.map((s, i) => (
                <span
                  key={s.title}
                  className={clsx("h-1.5 rounded-full bg-paper transition-all duration-500", i === active ? "w-8" : "w-1.5 opacity-60")}
                />
              ))}
            </div>
          </div>
        </div>

        <ol>
          {process.steps.map((step, i) => (
            <StepItem key={step.title} step={step} index={i} active={i === active} onEnter={setActive} />
          ))}
        </ol>
      </div>
    </section>
  );
}
