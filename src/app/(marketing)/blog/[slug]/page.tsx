import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { BlogContent } from "@/components/shared/BlogContent";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { JsonLd } from "@/components/shared/JsonLd";
import { PostCard } from "@/components/shared/PostCard";
import { ButtonLink } from "@/components/ui/Button";
import { blogPosts, getPostBySlug, getSortedPosts } from "@/data/blog-posts";
import { PRIMARY_CTA, SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

/** Prerender every post at build time. */
export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article not found" };

  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt ?? post.publishedAt,
    image: post.coverImage,
  });
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getSortedPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: { "@type": "Person", name: post.author.name, jobTitle: post.author.role },
    publisher: { "@id": `${SITE.url}/#organization` },
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    ...(post.coverImage && { image: `${SITE.url}${post.coverImage}` }),
  };

  return (
    <>
      <article>
        {/* Editorial Article Header on Ice */}
        <header className="bg-ice pt-[calc(var(--header-height)+2.25rem)] pb-14 sm:pt-[calc(var(--header-height)+3rem)] sm:pb-18">
          <Container>
            <div className="mx-auto max-w-4xl">
              <BreadcrumbSchema
                items={[
                  { name: "Blog", href: "/blog" },
                  { name: post.title, href: `/blog/${post.slug}` },
                ]}
              />

              <Link
                href="/blog"
                className="inline-flex items-center gap-2 font-display text-xs font-extrabold text-brand-700 transition-colors hover:text-navy-950 sm:text-sm"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                All articles
              </Link>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                <span className="rounded-full bg-background px-3.5 py-1 font-display font-extrabold text-brand-700 shadow-2xs">
                  {post.category}
                </span>
                <time dateTime={post.publishedAt} className="font-medium text-muted">
                  {formatDate(post.publishedAt)}
                </time>
                <span aria-hidden="true" className="text-navy-300">
                  ·
                </span>
                <span className="font-medium text-muted">{post.readingTime}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[65px] mt-4 leading-[1.12] font-extrabold tracking-tight text-pretty text-navy-950">
                {post.title}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-muted sm:text-xl">
                {post.excerpt}
              </p>

              <div className="mt-7 flex items-center gap-3.5 border-t border-navy-950/10 pt-6">
                {post.author.avatar && (
                  <span className="relative size-11 shrink-0 overflow-hidden rounded-full border border-navy-950/10 bg-background">
                    <Image
                      src={post.author.avatar}
                      alt={post.author.name}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </span>
                )}
                <div className="text-sm">
                  <p className="font-display font-extrabold text-navy-950">
                    {post.author.name}
                  </p>
                  <p className="text-muted">{post.author.role}</p>
                </div>
              </div>
            </div>
          </Container>
        </header>

        {/* Body + Inline Audit Sidebar */}
        <section className="w-full bg-background py-14 sm:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              {post.coverImage && (
                <div className="relative mb-12 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-navy-950/10 bg-surface shadow-[0_20px_50px_-18px_rgba(18,41,64,0.16)]">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    preload
                    sizes="(min-width: 1024px) 896px, 100vw"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="mx-auto max-w-prose">
                <BlogContent blocks={post.content} />

                <div className="mt-14 rounded-3xl border border-white/10 bg-black p-7 text-white sm:p-9">
                  <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-display font-extrabold text-white">
                    Want a Second Set of Eyes{" "}
                    <span className="text-brand-400">on Your Account?</span>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
                    Our specialists audit ad spend, keyword indexing, and mobile listing
                    conversion every business day. Request a free review tailored to your
                    catalog.
                  </p>
                  <div className="mt-6">
                    <ButtonLink href={PRIMARY_CTA.href} size="lg">
                      {PRIMARY_CTA.label}
                      <ArrowRight aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </article>

      {related.length > 0 && (
        <section
          aria-labelledby="related-posts-heading"
          className="w-full bg-ice py-16 sm:py-22"
        >
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2
                id="related-posts-heading"
                className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-navy-950"
              >
                More From the <span className="text-brand-500">Rank</span>Canyon Team
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-brand-600 hover:text-navy-950"
              >
                View all articles
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>

            <ul className="mt-10 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug} className="flex">
                  <PostCard post={item} headingLevel="h3" />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <JsonLd data={articleJsonLd} />
    </>
  );
}
