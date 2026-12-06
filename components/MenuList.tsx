import Image from "next/image";
import clsx from "clsx";

import type { MenuCategory } from "@/lib/content/menu";

/** A category as a photo beside a priced list. */
export function MenuCategoryBlock({
  category,
  headingLevel = "h3",
  reverse = false,
}: {
  category: MenuCategory;
  headingLevel?: "h2" | "h3";
  reverse?: boolean;
}) {
  const Heading = headingLevel;

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div
        className={clsx(
          "relative aspect-[4/3] overflow-hidden rounded-[24px] bg-mist lg:col-span-5 lg:aspect-auto lg:min-h-[420px]",
          reverse && "lg:order-2",
        )}
      >
        <Image
          src={category.image.src}
          alt={category.image.alt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="lg:col-span-7">
        <Heading className="t-h2 uppercase">{category.label}</Heading>
        <p className="t-lede mt-3 max-w-[32rem] text-stone">{category.blurb}</p>

        <ul className="mt-8">
          {category.items.map((drink) => (
            <li key={drink.name} className="border-t border-ink/10 py-5 last:border-b">
              <div className="flex items-baseline justify-between gap-6">
                <span className="text-xl font-semibold tracking-[-0.02em]">{drink.name}</span>
                <span className="text-lg font-medium tabular-nums">{drink.price}</span>
              </div>
              <p className="t-body mt-1 max-w-[36rem] text-stone">{drink.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
