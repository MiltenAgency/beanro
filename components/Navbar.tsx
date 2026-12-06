"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";

import { nav, site } from "@/lib/content/site";
import { Wordmark } from "@/components/Logo";

/** Floating pill navigation. Collapses to a sheet on small screens. */
export function Navbar() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Main"
        className={clsx(
          "pointer-events-auto mx-auto flex h-14 max-w-[1100px] items-center justify-between rounded-full pr-2 pl-5",
          "bg-paper/80 text-ink ring-1 ring-ink/5 backdrop-blur-xl backdrop-saturate-150 transition-shadow duration-300",
          scrolled && "shadow-[0_8px_30px_-12px_rgba(25,33,15,0.25)]",
        )}
      >
        <Link href="/" aria-label={`${site.name} home`} className="rounded-full">
          <Wordmark />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={clsx(
                  "rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors",
                  isActive(link.href) ? "bg-ink/[0.07] text-ink" : "text-stone hover:text-ink",
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href={nav.cta.href}
            className="hidden h-10 items-center rounded-full bg-ink px-5 text-[0.9375rem] font-medium text-paper transition-colors hover:bg-shade sm:inline-flex"
          >
            {nav.cta.label}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-ink/[0.06] md:hidden"
          >
            <span className="relative block h-3 w-4" aria-hidden>
              <span className={clsx("absolute left-0 h-[1.5px] w-4 bg-ink transition-transform duration-300", open ? "top-[5px] rotate-45" : "top-0")} />
              <span className={clsx("absolute left-0 h-[1.5px] w-4 bg-ink transition-transform duration-300", open ? "top-[5px] -rotate-45" : "top-[10px]")} />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={reduced ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-auto mt-2 max-w-[1100px] origin-top rounded-[28px] bg-paper p-3 shadow-[0_20px_50px_-20px_rgba(25,33,15,0.35)] ring-1 ring-ink/5 md:hidden"
          >
            <ul className="flex flex-col">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive(link.href) ? "page" : undefined}
                    className="block rounded-2xl px-4 py-3 text-2xl font-semibold tracking-[-0.03em] hover:bg-mist"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={nav.cta.href}
              className="mt-2 flex h-12 items-center justify-center rounded-full bg-ink text-base font-medium text-paper"
            >
              {nav.cta.label}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
