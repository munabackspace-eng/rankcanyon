import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { FaqSection } from "@/components/sections/FaqSection";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { Reveal } from "@/components/shared/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import {
  billingStandards,
  focusedServiceRates,
  fullServicePlans,
  pricingFaqs,
} from "@/data/pricing";
import { PRIMARY_CTA } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Pricing — Marketplace Management, PPC, SEO & Creative Rates",
  description:
    "Published, transparent pricing for RankCanyon's marketplace services: Account Management from $1,499/mo, PPC from $750/mo, Organic SEO from $500/mo, Listing Images from $350, and A+ Content from $150.",
  path: "/pricing",
});

const pricingCommitments = [
  "Published monthly & per-product rates",
  "Zero % markup on marketplace ad spend",
  "Full ownership of accounts & creative files",
] as const;

export default function PricingPage() {
  return (
    <>
      {/* 1. Distinct Centered Architectural Masthead (Not Homepage Hero) */}
      <section className="relative isolate overflow-x-clip bg-ice pt-[calc(var(--header-height)+2.5rem)] pb-16 sm:pt-[calc(var(--header-height)+3.25rem)] sm:pb-20">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-pretty text-navy-950 sm:text-5xl lg:text-[3.65rem] xl:text-[4.05rem]">
              Clear, Published Pricing.{" "}
              <span className="text-brand-500">Zero Ad-Spend Markup.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-[1.125rem]">
              Know what you&apos;ll pay before the first call. Hire us to run your
              entire marketplace operation, or pick a focused PPC, SEO, or creative
              package built around where your brand needs help right now.
            </p>

            {/* 3 Plainspoken Commitments */}
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {pricingCommitments.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-navy-950/10 bg-background px-4 py-2 font-display text-xs font-extrabold text-navy-900 shadow-2xs sm:text-sm"
                >
                  <span className="inline-flex size-4.5 items-center justify-center rounded-full bg-brand-500 text-white">
                    <Check aria-hidden="true" className="size-3 stroke-[3]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
              <ButtonLink href="#full-service-plans" size="lg">
                Full-Service Plans
              </ButtonLink>
              <ButtonLink href="#focused-service-rates" variant="outline" size="lg">
                Individual Service Rates
              </ButtonLink>
            </div>
          </div>
        </Container>

        <BreadcrumbSchema items={[{ name: "Pricing", href: "/pricing" }]} />
      </section>

      {/* 2. Full-Service Marketplace Account Management Retainers */}
      <section
        id="full-service-plans"
        aria-labelledby="full-service-heading"
        className="scroll-mt-24 w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="full-service-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                Full-Service Account{" "}
                <span className="text-brand-500">Management Plans</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                For brands that want one team running daily operations, catalog health,
                listings, inventory tracking, and growth across channels.
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid items-stretch gap-6 sm:mt-16 lg:grid-cols-3 lg:gap-7">
            {fullServicePlans.map((plan, idx) => (
              <li key={plan.badge} className="flex">
                <Reveal delay={idx * 0.07} className="flex w-full">
                  <article
                    className={cn(
                      "flex w-full flex-col justify-between rounded-3xl p-6 transition-all duration-300 sm:p-8",
                      plan.featured
                        ? "bg-black text-white ring-2 ring-brand-500 shadow-[0_28px_65px_-18px_rgba(18,41,64,0.38)] lg:-my-3 lg:py-10"
                        : "border border-navy-950/10 bg-background text-navy-950 shadow-[0_16px_40px_-18px_rgba(18,41,64,0.12)]",
                    )}
                  >
                    <div>
                      <p
                        className={cn(
                          "font-display text-xs font-extrabold tracking-[0.14em] uppercase sm:text-[13px]",
                          plan.featured ? "text-brand-400" : "text-brand-600",
                        )}
                      >
                        {plan.badge}
                      </p>

                      <p
                        className={cn(
                          "mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl",
                          plan.featured ? "text-white" : "text-navy-950",
                        )}
                      >
                        {plan.price}
                      </p>

                      <p
                        className={cn(
                          "mt-2.5 text-sm leading-relaxed",
                          plan.featured ? "text-white/80" : "text-muted",
                        )}
                      >
                        {plan.bestFor}
                      </p>

                      <ul className="mt-6 space-y-3 border-t border-current/10 pt-6">
                        {plan.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-sm leading-snug"
                          >
                            <Check
                              aria-hidden="true"
                              className={cn(
                                "mt-0.5 size-4 shrink-0 stroke-[2.75]",
                                plan.featured ? "text-brand-400" : "text-brand-600",
                              )}
                            />
                            <span
                              className={
                                plan.featured ? "text-white/90" : "text-navy-800"
                              }
                            >
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-2">
                      <ButtonLink
                        href={plan.ctaHref}
                        variant={plan.featured ? "primary" : "secondary"}
                        size="lg"
                        className="w-full"
                      >
                        {plan.ctaLabel}
                      </ButtonLink>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          {/* Custom Enterprise Strip */}
          <Reveal delay={0.12}>
            <div className="mt-10 rounded-3xl border border-white/10 bg-black p-6 text-white shadow-[0_24px_60px_-18px_rgba(18,41,64,0.28)] sm:mt-12 sm:p-8 lg:px-10">
              <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center lg:gap-10">
                <div className="max-w-2xl">
                  <p className="font-display text-xl font-extrabold text-white sm:text-2xl">
                    Managing 150+ SKUs, Vendor Central, or{" "}
                    <span className="text-brand-400">5+ Marketplaces?</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
                    We scope custom Enterprise retainers around your exact catalog size,
                    ad spend, and international channels — with a dedicated channel pod.
                  </p>
                </div>

                <div className="w-full shrink-0 sm:w-auto">
                  <ButtonLink
                    href="/contact?plan=enterprise"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Request Custom Quote
                    <ArrowRight aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 3. Individual Service & Project Rates — Signature Charcoal Showcase */}
      <section
        id="focused-service-rates"
        aria-labelledby="focused-rates-heading"
        className="scroll-mt-24 w-full bg-[#4d4d4f] py-16 text-white sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="focused-rates-heading"
                className="text-3xl leading-[1.08] font-extrabold tracking-tight text-wrap text-white sm:text-5xl lg:text-[3.25rem]"
              >
                Focused Service &amp;{" "}
                <span className="text-brand-400">Project Rates</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                Start with a single service or one-time creative build, then add more
                channels only when the numbers justify it.
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
            {focusedServiceRates.map((item, idx) => (
              <li key={item.number} className="flex">
                <Reveal delay={(idx % 3) * 0.06} className="flex w-full">
                  <Link
                    href={item.href}
                    className="group relative flex w-full flex-col justify-between gap-6 rounded-2xl border-2 border-navy-950 bg-surface p-6 text-navy-950 shadow-[5px_6px_0_0_#2aabe2] transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#ebf5fb] hover:shadow-[7px_8px_0_0_#2aabe2] sm:rounded-[1.35rem] sm:p-7"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-display text-xs font-extrabold tracking-widest text-brand-600">
                          {item.number}
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex size-9 items-center justify-center rounded-full border border-navy-950/15 bg-background text-navy-950 transition-all duration-200 group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white"
                        >
                          <ArrowUpRight className="size-4" />
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl leading-snug font-extrabold text-navy-950 transition-colors group-hover:text-brand-600">
                        {item.service}
                      </h3>

                      <p className="mt-2 font-display text-2xl font-extrabold text-brand-600 sm:text-[1.65rem]">
                        {item.price}
                      </p>
                      <p className="mt-1 text-xs font-medium text-muted">
                        {item.unit}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-navy-950/10 pt-4">
                        {item.highlights.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2 text-xs leading-relaxed text-navy-800 sm:text-[13px]"
                          >
                            <Check
                              aria-hidden="true"
                              className="mt-0.5 size-3.5 shrink-0 stroke-[2.75] text-brand-600"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-display text-xs font-extrabold text-navy-950 group-hover:text-brand-600">
                      See full service details
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3.5 transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. Billing & Ownership Standards — Sticky Left + Hairline Rows */}
      <section
        aria-labelledby="billing-standards-heading"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
              <div>
                <h2
                  id="billing-standards-heading"
                  className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-4xl lg:text-[2.8rem]"
                >
                  How Billing Works at{" "}
                  <span className="text-brand-500">Rank</span>Canyon
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                  Straightforward terms designed so our incentives match your profit
                  margins — not your ad spend.
                </p>

                <div className="mt-8">
                  <ButtonLink href={PRIMARY_CTA.href} size="lg">
                    {PRIMARY_CTA.label}
                    <ArrowRight aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <ol className="divide-y divide-navy-950/12 border-t border-navy-950/12">
                {billingStandards.map((item, idx) => (
                  <li key={item.title}>
                    <Reveal delay={idx * 0.05}>
                      <div className="flex items-start gap-5 py-6 sm:gap-6 sm:py-7">
                        <span className="font-display text-2xl leading-none font-extrabold text-brand-500 sm:text-3xl">
                          0{idx + 1}
                        </span>
                        <div>
                          <h3 className="font-display text-xl leading-snug font-extrabold text-navy-950">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-navy-800/85 sm:text-[15.5px]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Pricing FAQs on Ice (Cleanly cushioned above Footer) */}
      <FaqSection
        faqs={pricingFaqs}
        headingLead="Marketplace Pricing: Your Questions"
        headingAccent="Answered"
        tone="ice"
        withSchema={true}
      />
    </>
  );
}
