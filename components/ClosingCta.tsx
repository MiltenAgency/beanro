import Image from "next/image";

import { closingCta } from "@/lib/content/site";
import { Button } from "@/components/Buttons";

/** Matcha-green card with an invitation and a bowl of whisked matcha. */
export function ClosingCta() {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-leaf text-paper">
        <span
          aria-hidden
          className="leaf-shadow sway-b -top-[10%] -left-[6%] h-[80%] w-[55%] opacity-[0.22]"
          style={{ backgroundImage: "url(/assets/img/site/leaf-shadow.svg)" }}
        />
        <div className="shell relative grid items-center gap-10 py-16 lg:py-24 xl:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] xl:gap-12">
          <div>
            <h2 className="t-h2 uppercase">
              {closingCta.heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
            <p className="t-lede mt-6 max-w-[32rem] text-paper/80">{closingCta.body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={closingCta.cta.href} label={closingCta.cta.label} tone="paper" size="lg" />
              <Button href={closingCta.secondary.href} label={closingCta.secondary.label} tone="ghost-light" size="lg" />
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[min(72vw,400px)]">
            <Image
              src={closingCta.image.src}
              alt={closingCta.image.alt}
              width={closingCta.image.width}
              height={closingCta.image.height}
              sizes="(min-width: 1280px) 400px, 72vw"
              className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.3)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
