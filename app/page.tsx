import { menuPreview, visit } from "@/lib/content/home";
import { Hero } from "@/components/home/Hero";
import { Intro } from "@/components/home/Intro";
import { Process } from "@/components/home/Process";
import { MenuTabs } from "@/components/MenuTabs";
import { Locations } from "@/components/Locations";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { ClosingCta } from "@/components/ClosingCta";
import { TextLink } from "@/components/Buttons";

function SectionHead({ id, heading, body, link }: { id: string; heading: string; body: string; link: { label: string; href: string } }) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <h2 id={id} className="t-h1 uppercase">
          {heading}
        </h2>
        <p className="t-lede mt-5 max-w-2xl text-stone">{body}</p>
      </div>
      <TextLink href={link.href} label={link.label} className="shrink-0" />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Process />

      <section aria-labelledby="menu-title" className="py-20 lg:py-28">
        <div className="shell">
          <SectionHead id="menu-title" heading={menuPreview.heading} body={menuPreview.body} link={menuPreview.cta} />
          <div className="mt-12 lg:mt-16">
            <MenuTabs />
          </div>
        </div>
      </section>

      <section aria-labelledby="visit-title" className="shell py-20 lg:py-28">
        <SectionHead id="visit-title" heading={visit.heading} body={visit.body} link={visit.cta} />
        <div className="mt-12 lg:mt-16">
          <Locations />
        </div>
      </section>

      <Testimonials />
      <Faq />
      <ClosingCta />
    </>
  );
}
