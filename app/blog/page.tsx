import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { posts } from "@/lib/content/blog";
import { PageHero } from "@/components/PageHero";
import { ClosingCta } from "@/components/ClosingCta";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on matcha, tea craft and Japanese tea culture from Komorebi Teahouse.",
};

export default function BlogPage() {
  const [lead, ...rest] = posts;

  return (
    <>
      <PageHero
        label="Journal"
        heading="Notes on tea"
        body="How our tea is grown, made and whisked, written by the people who buy and pour it."
      />

      <section className="shell pb-20 lg:pb-28">
        <Link href={`/blog/${lead.slug}`} className="group grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-12">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] bg-mist">
            <Image src={lead.cover} alt="" fill priority sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
          </div>
          <div>
            <p className="t-small text-stone">
              {lead.category}, {lead.date}
            </p>
            <h2 className="t-h2 mt-3 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{lead.title}</h2>
          </div>
        </Link>

        <ul className="mt-20 grid gap-x-4 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-mist">
                  <Image src={post.cover} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <p className="t-small mt-5 text-stone">
                  {post.category}, {post.date}
                </p>
                <h2 className="t-h3 mt-2 group-hover:underline group-hover:underline-offset-4">{post.title}</h2>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ClosingCta />
    </>
  );
}
