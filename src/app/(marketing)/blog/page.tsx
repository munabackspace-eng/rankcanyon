import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { PostCard } from "@/components/shared/PostCard";
import { Reveal } from "@/components/shared/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { getSortedPosts } from "@/data/blog-posts";
import { PRIMARY_CTA } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Marketplace Growth Journal — PPC, SEO & Creative Research",
  description:
    "Field notes, benchmark studies, and practical playbooks from the RankCanyon team covering Amazon PPC, DSP, organic ranking, creative conversion, and multi-marketplace operations.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getSortedPosts();
  const featured = posts.find((post) => post.featured) ?? posts[0];
  const rest = posts.filter((post) => post.slug !== featured?.slug);
  const categories = Array.from(new Set(posts.map((post) => post.category)));

  return (
    <>
      {/* 1. Distinct Editorial Publication Masthead */}
      <section className="relative isolate overflow-x-clip bg-ice pt-[calc(var(--header-height)+2.5rem)] pb-14 sm:pt-[calc(var(--header-height)+3.25rem)] sm:pb-18">
        <Container>
          <div className="max-w-4xl">
            <h1 className="text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-pretty text-navy-950 sm:text-5xl lg:text-[3.6rem] xl:text-[4rem]">
              Field Notes &amp; Research From{" "}
              <span className="text-brand-500">Active Marketplace Accounts</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-[1.125rem]">
              No recycled press releases. Practical teardown notes on TACoS math,
              keyword indexing, 7-image conversion stacks, and full-funnel ads —
              written by the specialists running client accounts every week.
            </p>

            <ul
              aria-label="Topics covered"
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              {categories.map((category) => (
                <li
                  key={category}
                  className="rounded-full border border-navy-950/10 bg-background px-4 py-1.5 font-display text-xs font-extrabold text-navy-800 shadow-2xs"
                >
                  {category}
                </li>
              ))}
            </ul>
          </div>
        </Container>

        <BreadcrumbSchema items={[{ name: "Blog", href: "/blog" }]} />
      </section>

      {/* 2. Featured Lead Story + All Articles */}
      <section
        aria-label="Articles"
        className="w-full bg-background py-16 text-foreground sm:py-22"
      >
        <Container>
          {featured && (
            <Reveal>
              <PostCard post={featured} featured />
            </Reveal>
          )}

          <ul className="mt-10 grid items-stretch gap-6 sm:mt-12 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
            {rest.map((post, i) => (
              <li key={post.slug} className="flex">
                <Reveal delay={(i % 4) * 0.06} className="flex w-full">
                  <PostCard post={post} headingLevel="h3" />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3. Cushioned Audit Callout on Ice */}
      <section
        aria-labelledby="blog-audit-heading"
        className="w-full bg-ice py-16 sm:py-22"
      >
        <Container>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-black px-6 py-10 text-white shadow-[0_24px_60px_-18px_rgba(18,41,64,0.28)] sm:rounded-[2rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
                <div className="max-w-2xl">
                  <h2
                    id="blog-audit-heading"
                    className="text-2xl leading-[1.12] font-extrabold tracking-tight text-wrap text-white sm:text-4xl lg:text-[2.45rem]"
                  >
                    Want Us to Apply These Playbooks{" "}
                    <span className="text-brand-400">to Your Catalog?</span>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    Request a free audit and a senior strategist will review your search
                    terms, listing conversion, and account health with zero obligation.
                  </p>
                </div>

                <div className="w-full shrink-0 sm:w-auto">
                  <ButtonLink
                    href={PRIMARY_CTA.href}
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {PRIMARY_CTA.label}
                    <ArrowRight aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
