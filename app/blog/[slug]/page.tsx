import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { adjacentPosts, getPost, posts } from "@/lib/content/blog";
import { ClosingCta } from "@/components/ClosingCta";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  const intro = post.body.find((b) => b.type === "section");
  return {
    title: post.title,
    description: intro && intro.type === "section" ? intro.paragraphs[0] : undefined,
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const { previous, next } = adjacentPosts(post.slug);

  return (
    <>
      <article className="pt-32 pb-24 sm:pt-40 lg:pb-36">
        <header className="shell">
          <Link href="/blog" className="t-small font-medium text-stone hover:text-ink">
            Journal
          </Link>
          <h1 className="t-h1 mt-4 max-w-[16em] uppercase">{post.heroTitle}</h1>
          <div className="mt-8 flex items-center gap-3">
            <Image src={post.author.avatar} alt="" width={96} height={96} className="h-11 w-11 rounded-full object-cover" />
            <div className="t-small">
              <p className="font-medium">{post.author.name}</p>
              <p className="text-stone">
                {post.category}, {post.date}
              </p>
            </div>
          </div>
        </header>

        <div className="mt-12 px-3 sm:px-5">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] sm:aspect-[16/7]">
            <Image src={post.cover} alt={post.title} fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>

        <div className="shell mt-16">
          <div className="mx-auto flex max-w-[40rem] flex-col gap-12">
            {post.body.map((block, i) =>
              block.type === "section" ? (
                <section key={`${block.heading}-${i}`}>
                  <h2 className="t-h3">{block.heading}</h2>
                  {block.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)} className="mt-5 text-[1.125rem] leading-[1.7] text-ink/85">
                      {paragraph}
                    </p>
                  ))}
                </section>
              ) : (
                <figure key={`${block.src}-${i}`} className="relative -mx-2 aspect-[16/10] overflow-hidden rounded-[22px] sm:-mx-16">
                  <Image src={block.src} alt={block.alt} fill sizes="(min-width: 768px) 48rem, 100vw" className="object-cover" />
                </figure>
              ),
            )}
          </div>

          <nav aria-label="More from the journal" className="mx-auto mt-20 grid max-w-[56rem] gap-3 sm:grid-cols-2">
            <Link href={`/blog/${previous.slug}`} className="rounded-[22px] bg-mist p-6 transition-colors hover:bg-[#dcdbd1]">
              <p className="t-small text-stone">Previous</p>
              <p className="mt-2 font-semibold tracking-[-0.01em]">{previous.title}</p>
            </Link>
            <Link href={`/blog/${next.slug}`} className="rounded-[22px] bg-mist p-6 text-right transition-colors hover:bg-[#dcdbd1]">
              <p className="t-small text-stone">Next</p>
              <p className="mt-2 font-semibold tracking-[-0.01em]">{next.title}</p>
            </Link>
          </nav>
        </div>
      </article>

      <ClosingCta />
    </>
  );
}
