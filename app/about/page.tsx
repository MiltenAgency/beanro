import type { Metadata } from "next";
import Image from "next/image";

import { aboutHero, aboutStory, stats, team } from "@/lib/content/about";
import { PageHero } from "@/components/PageHero";
import { Testimonials } from "@/components/Testimonials";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata: Metadata = {
  title: "About",
  description: aboutHero.body,
};

export default function AboutPage() {
  return (
    <>
      <PageHero label={aboutHero.label} heading={aboutHero.heading} body={aboutHero.body} />

      <div className="px-3 sm:px-5">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] sm:aspect-[16/7]">
          <Image src={aboutHero.image.src} alt={aboutHero.image.alt} fill priority sizes="100vw" className="object-cover" />
        </div>
      </div>

      <section aria-label="Komorebi in numbers" className="shell py-20 lg:py-28">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="border-t border-ink/15 pt-5">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block text-[clamp(2.75rem,2rem+3vw,4.5rem)] leading-none font-semibold tracking-[-0.04em] [font-stretch:125%]">
                  {stat.value}
                </span>
                <span aria-hidden className="t-body mt-3 block max-w-[14rem] text-stone">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="shell grid items-center gap-10 pb-24 lg:grid-cols-2 lg:gap-20 lg:pb-36">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
          <Image src={aboutStory.image.src} alt={aboutStory.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className="t-h2 uppercase">{aboutStory.heading}</h2>
          {aboutStory.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="t-lede mt-6 max-w-[34rem] text-stone">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="shell pb-12">
        <h2 className="t-h2 uppercase">{team.heading}</h2>
        <ul className="mt-10 grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {team.members.map((member) => (
            <li key={member.name}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-mist">
                <Image src={member.image} alt={member.name} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <h3 className="t-h3 mt-5">{member.name}</h3>
              <p className="t-body mt-1 text-stone">{member.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <Testimonials />
      <ClosingCta />
    </>
  );
}
