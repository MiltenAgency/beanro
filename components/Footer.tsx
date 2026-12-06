import Link from "next/link";

import { footer } from "@/lib/content/site";
import { Wordmark } from "@/components/Logo";
import { BackToTop } from "@/components/BackToTop";

export function Footer() {
  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="overflow-hidden rounded-[28px] bg-shade-deep text-paper">
        <div className="shell pt-16 pb-10 lg:pt-20">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
            <div className="max-w-sm">
              <Link href="/" aria-label="Komorebi home" className="inline-block rounded-full">
                <Wordmark />
              </Link>
              <p className="t-body mt-5 text-paper/65">{footer.blurb}</p>
              <div className="mt-8 flex flex-col gap-1 text-[0.9375rem]">
                <a href={`mailto:${footer.contact.email}`} className="w-fit text-paper/90 hover:text-froth">
                  {footer.contact.email}
                </a>
                <a href={`tel:${footer.contact.phone.replace(/[^\d+]/g, "")}`} className="w-fit text-paper/90 hover:text-froth">
                  {footer.contact.phone}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              {footer.columns.map((col) => (
                <div key={col.heading}>
                  <h2 className="t-small font-medium text-paper/50">{col.heading}</h2>
                  <ul className="mt-4 flex flex-col gap-2.5">
                    {col.links.map((link) => {
                      const external = /^https?:/.test(link.href);
                      return (
                        <li key={link.label}>
                          {external ? (
                            <a href={link.href} target="_blank" rel="noreferrer" className="text-[0.9375rem] text-paper/90 hover:text-froth">
                              {link.label}
                            </a>
                          ) : (
                            <Link href={link.href} className="text-[0.9375rem] text-paper/90 hover:text-froth">
                              {link.label}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-3 border-t border-paper/10 pt-6 t-small text-paper/50 sm:flex-row sm:items-center sm:justify-between">
            <p>{footer.copyright}</p>
            <div className="flex gap-6">
              <Link href={footer.privacy.href} className="hover:text-paper">
                {footer.privacy.label}
              </Link>
              <BackToTop label={footer.backToTop} />
            </div>
          </div>
        </div>

        <p
          aria-hidden
          className="pointer-events-none -mb-[0.22em] select-none px-2 text-center text-[22vw] leading-[0.8] font-semibold tracking-[-0.07em] text-paper/[0.06]"
        >
          komorebi
        </p>
      </div>
    </footer>
  );
}
