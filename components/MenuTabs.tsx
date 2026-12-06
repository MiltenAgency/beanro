"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";

import { menu } from "@/lib/content/menu";
import { MenuCategoryBlock } from "@/components/MenuList";

/** Home page menu preview: a segmented control over one category at a time. */
export function MenuTabs() {
  const [active, setActive] = useState(menu[0].id);
  const reduced = useReducedMotion();
  const uid = useId();
  const category = menu.find((c) => c.id === active) ?? menu[0];

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowRight" ? 1 : -1) + menu.length) % menu.length;
    setActive(menu[next].id);
    document.getElementById(`${uid}-tab-${menu[next].id}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Drink categories" className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full bg-mist p-1">
        {menu.map((c, i) => {
          const selected = c.id === active;
          return (
            <button
              key={c.id}
              id={`${uid}-tab-${c.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(c.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={clsx(
                "relative h-10 shrink-0 rounded-full px-4 text-[0.9375rem] font-medium whitespace-nowrap transition-colors sm:px-5",
                selected ? "text-paper" : "text-stone hover:text-ink",
              )}
            >
              {selected && (
                <motion.span
                  layoutId={`${uid}-pill`}
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">{c.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={category.id}
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${category.id}`}
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10"
        >
          <MenuCategoryBlock category={category} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
