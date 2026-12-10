import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { Reveal } from "@/components/shared/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PRIMARY_CTA } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Marketplace Playbooks & Operator Checklists — RankCanyon",
  description:
    "Step-by-step operator checklists for break-even ACoS, 90-day product launches, 7-image mobile listing stacks, Organic SEO indexing, and A+ Content.",
  path: "/guides",
});

const operatorGuides = [
  {
    number: "01",
    tag: "PPC & MARGINS",
    title: "Break-Even ACoS & Weekly Negative Keyword Checklist",
    summary:
      "Calculate the exact point where ad spend stops leaving profit, then prune bleeding search terms without starving organic rank.",
    checklist: [
      "Subtract landed COGS, referral fee, and FBA/WFS pick-and-pack before setting target ACoS",
      "Separate exact ranking campaigns from broad discovery so budgets don't overlap",
      "Track TACoS weekly alongside organic keyword rank to confirm paid clicks lift total sales",
    ],
    relatedLabel: "Explore PPC Management",
    relatedHref: "/services/marketplace-ppc-advertising-management",
  },
  {
    number: "02",
    tag: "PRODUCT LAUNCH",
    title: "First 90 Days: Marketplace Launch Readiness Sheet",
    summary:
      "Everything we verify before taking a new ASIN or Walmart item live so small catalog misses don't stall early momentum.",
    checklist: [
      "Confirm category approvals, testing certificates, and parent-child variation themes",
      "Go live with all 7 gallery images, keyword-indexed copy, and A+ Content on day one",
      "Pair Amazon Vine enrollment with tight exact-match launch campaigns for days 1–30",
    ],
    relatedLabel: "Explore Product Launch",
    relatedHref: "/services/product-launch-growth",
  },
  {
    number: "03",
    tag: "CREATIVE CRO",
    title: "The 7-Image Mobile Listing Stack Blueprint",
    summary:
      "Over 70% of marketplace browsing happens on a phone. Give every gallery swipe a distinct job on the path to Add to Cart.",
    checklist: [
      "Slot 1: Pure white background hero filling 85%+ of frame for search CTR",
      "Slots 2–4: Primary value hook, 3–4 readable feature callouts, and real-life use",
      "Slots 5–7: Exact dimensions/scale, range comparison, and quality/warranty proof",
    ],
    relatedLabel: "Explore Creative & Video",
    relatedHref: "/services/product-photography-video-ugc-production",
  },
  {
    number: "04",
    tag: "ORGANIC SEO",
    title: "Keyword Indexing & Rufus Attribute Audit",
    summary:
      "How to feed both traditional keyword search and conversational shopping assistants without awkward keyword stuffing.",
    checklist: [
      "Map primary buyer-intent phrases to title lead, bullets, and backend search terms",
      "Complete every structured material, use-case, and audience attribute in Seller Central",
      "Monitor weekly positions alongside detail-page conversion rate to catch drops early",
    ],
    relatedLabel: "Explore Organic Ranking",
    relatedHref: "/services/organic-ranking-sales-growth",
  },
  {
    number: "05",
    tag: "STOREFRONTS & A+",
    title: "Basic vs. Premium A+ & Brand Store Architecture",
    summary:
      "Structure below-the-fold modules and multi-page storefronts to answer buyer hesitation and lift units per order.",
    checklist: [
      "Lead with your #1 differentiator module, followed by visual specs and use scenarios",
      "Add clickable ASIN comparison charts to keep comparison shoppers inside your brand",
      "Build dedicated Store sub-pages as clean landing destinations for Sponsored Brands ads",
    ],
    relatedLabel: "Explore A+ & Brand Stores",
    relatedHref: "/services/a-plus-content-brand-store",
  },
  {
    number: "06",
    tag: "OPERATIONS",
    title: "Multi-Marketplace Account Health & Inventory Routine",
    summary:
      "The daily and weekly checks that prevent suppressed listings, stranded FBA stock, and unresolved Seller Support cases.",
    checklist: [
      "Check Voice of the Customer, return reasons, and policy notifications every business day",
      "Keep pricing and stock buffers synced across Amazon, Walmart, Shopify, and TikTok Shop",
      "Document root-cause SOPs for fast, factual appeals if a listing is flagged",
    ],
    relatedLabel: "Explore Account Management",
    relatedHref: "/services/marketplace-account-management",
  },
] as const;

export default function GuidesPage() {
  return (
    <>
      <section className="relative isolate overflow-x-clip bg-ice pt-[calc(var(--header-height)+2.5rem)] pb-16 sm:pt-[calc(var(--header-height)+3.25rem)] sm:pb-20">
        <Container>
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-[65px] leading-[1.08] font-extrabold tracking-[-0.03em] text-pretty text-navy-950">
              Operator Playbooks &amp;{" "}
              <span className="text-brand-500">Marketplace Checklists</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-[1.125rem]">
              The exact working checklists our specialists use to audit ad spend, plan
              90-day launches, structure 7-image stacks, and protect account health.
            </p>
          </div>
        </Container>
        <BreadcrumbSchema items={[{ name: "Guides", href: "/guides" }]} />
      </section>

      <section
        aria-label="Operator guides"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <ul className="grid items-stretch gap-7 lg:grid-cols-2">
            {operatorGuides.map((guide, idx) => (
              <li key={guide.number} className="flex">
                <Reveal delay={(idx % 2) * 0.06} className="flex w-full">
                  <article className="flex w-full flex-col justify-between rounded-3xl border border-navy-950/12 bg-background p-7 shadow-[0_18px_45px_-18px_rgba(18,41,64,0.12)] sm:p-8">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded-full bg-ice px-3.5 py-1 font-display text-xs font-extrabold tracking-wider text-brand-700">
                          {guide.tag}
                        </span>
                        <span className="font-display text-xl font-extrabold text-brand-500">
                          {guide.number}
                        </span>
                      </div>

                      <h2 className="mt-5 font-display text-2xl leading-snug font-extrabold text-navy-950">
                        {guide.title}
                      </h2>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15.5px]">
                        {guide.summary}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-navy-950/10 pt-5">
                        {guide.checklist.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm leading-snug text-navy-800"
                          >
                            <Check
                              aria-hidden="true"
                              className="mt-0.5 size-4 shrink-0 stroke-[2.75] text-brand-600"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-2">
                      <Link
                        href={guide.relatedHref}
                        className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold text-brand-600 transition-colors hover:text-navy-950"
                      >
                        {guide.relatedLabel}
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.1}>
            <div className="mt-16 overflow-hidden rounded-3xl border border-white/10 bg-black px-6 py-10 text-white shadow-[0_24px_60px_-18px_rgba(18,41,64,0.28)] sm:mt-20 sm:rounded-[2rem] sm:px-10 sm:py-12 lg:px-14">
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.12] font-extrabold text-white">
                    Want Us to Run This Checklist{" "}
                    <span className="text-brand-400">on Your Live Listings?</span>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    Request a free audit and we&apos;ll send back the specific fixes
                    that matter most for your catalog.
                  </p>
                </div>
                <ButtonLink href={PRIMARY_CTA.href} size="lg">
                  {PRIMARY_CTA.label}
                  <ArrowRight aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
