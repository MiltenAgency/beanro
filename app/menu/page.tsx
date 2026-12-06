import type { Metadata } from "next";

import { menu, menuHero } from "@/lib/content/menu";
import { PageHero } from "@/components/PageHero";
import { MenuCategoryBlock } from "@/components/MenuList";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata: Metadata = {
  title: "Menu",
  description: "Ceremonial matcha, cold-drip tea and roasted hojicha at Komorebi Teahouse.",
};

export default function MenuPage() {
  return (
    <>
      <PageHero heading={menuHero.heading} body={menuHero.body} />

      <nav aria-label="Menu sections" className="shell">
        <ul className="flex flex-wrap gap-2">
          {menu.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="inline-flex h-10 items-center rounded-full bg-mist px-4 text-[0.9375rem] font-medium hover:bg-[#dcdbd1]">
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="shell flex flex-col gap-24 py-16 lg:gap-32 lg:py-24">
        {menu.map((category, i) => (
          <section key={category.id} id={category.id} className="scroll-mt-28">
            <MenuCategoryBlock category={category} headingLevel="h2" reverse={i % 2 === 1} />
          </section>
        ))}
      </div>

      <ClosingCta />
    </>
  );
}
