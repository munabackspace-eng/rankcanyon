import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { Reveal } from "@/components/shared/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { caseStudies } from "@/data/case-studies";
import { CONTACT, PRIMARY_CTA } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Marketplace Case Studies & Client Results",
  description:
    "See how RankCanyon helps e-commerce brands lower TACoS, climb page-one organic rankings, lift detail-page conversion, and launch across Amazon, Walmart, Shopify and TikTok Shop.",
  path: "/case-studies",
});

const portfolioBenchmarks = [
  { value: "-34%", label: "Average ACoS reduction across audited ad accounts" },
  { value: "4.2×", label: "Average portfolio return on ad spend" },
  { value: "+31%", label: "Typical conversion lift from 7-image + A+ rebuilds" },
  { value: "90 Days", label: "Structured launch-to-page-one tracking window" },
] as const;

export default function CaseStudiesPage() {
  return (
    <>
      {/* 1. Distinct Benchmark Masthead (Centered Typographic Header + 4-Column Metric Strip) */}
      <section className="relative isolate overflow-x-clip bg-ice pt-[calc(var(--header-height)+2.5rem)] pb-16 sm:pt-[calc(var(--header-height)+3.25rem)] sm:pb-22">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-pretty text-navy-950 sm:text-5xl lg:text-[3.6rem] xl:text-[4rem]">
              Real Accounts. Real Margins.{" "}
              <span className="text-brand-500">Measurable Growth.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-[1.125rem]">
              Every brand comes to us with a different bottleneck — rising TACoS,
              stalled organic rank, low mobile conversion, or a high-stakes launch. Here
              is what happened when we fixed the underlying problem.
            </p>
          </div>

          {/* Architectural 4-Column Benchmark Strip */}
          <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-3xl border border-navy-950/12 bg-background shadow-[0_20px_50px_-18px_rgba(18,41,64,0.14)] sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {portfolioBenchmarks.map((item, idx) => (
              <div
                key={item.label}
                className={cn(
                  "flex flex-col justify-between border-b border-navy-950/10 p-6 sm:p-7 lg:border-b-0",
                  idx % 2 === 0 && "sm:border-r sm:border-navy-950/10",
                  idx < 3 ? "lg:border-r lg:border-navy-950/10" : "lg:border-r-0",
                  idx >= 2 && "sm:border-b-0",
                  idx === 3 && "border-b-0",
                )}
              >
                <p className="font-display text-3xl leading-none font-extrabold text-brand-600 sm:text-4xl">
                  {item.value}
                </p>
                <p className="mt-3 text-sm leading-snug font-medium text-navy-800">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Container>

        <BreadcrumbSchema items={[{ name: "Case Studies", href: "/case-studies" }]} />
      </section>

      {/* 2. Editorial Case Study Dossiers */}
      <section
        aria-label="Client case studies"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <ul className="space-y-12 sm:space-y-16">
            {caseStudies.map((study, idx) => {
              const isDarkVisual = idx % 2 === 1;
              return (
                <li key={study.slug} id={study.slug} className="scroll-mt-28">
                  <Reveal>
                    <article className="grid overflow-hidden rounded-3xl border border-navy-950/12 bg-background shadow-[0_22px_55px_-20px_rgba(18,41,64,0.14)] lg:grid-cols-12">
                      {/* Left Visual & Hero KPI Column */}
                      <div
                        className={cn(
                          "flex flex-col justify-between p-7 sm:p-9 lg:col-span-5",
                          isDarkVisual
                            ? "bg-[#232020] text-white"
                            : "border-b border-navy-950/10 bg-ice text-navy-950 lg:border-r lg:border-b-0",
                        )}
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={cn(
                                "rounded-full px-3.5 py-1 font-display text-xs font-extrabold",
                                isDarkVisual
                                  ? "bg-white/12 text-brand-400"
                                  : "bg-background text-brand-700",
                              )}
                            >
                              {study.category}
                            </span>
                            <span
                              className={cn(
                                "font-display text-xs font-bold",
                                isDarkVisual ? "text-white/70" : "text-navy-600",
                              )}
                            >
                              {study.timeframe
                                ? `${study.marketplace} · ${study.timeframe}`
                                : study.marketplace}
                            </span>
                          </div>

                          <p
                            className={cn(
                              "mt-6 font-display text-sm font-extrabold tracking-wide uppercase",
                              isDarkVisual ? "text-white/75" : "text-navy-600",
                            )}
                          >
                            {study.client}
                          </p>
                          <p
                            className={cn(
                              "mt-1 font-display text-5xl leading-none font-extrabold tracking-tight sm:text-6xl",
                              isDarkVisual ? "text-brand-400" : "text-navy-950",
                            )}
                          >
                            {study.highlight.value}
                          </p>
                          <p
                            className={cn(
                              "mt-2 text-sm font-semibold",
                              isDarkVisual ? "text-white/85" : "text-navy-700",
                            )}
                          >
                            {study.highlight.label}
                          </p>
                        </div>

                        {study.image && (
                          <div className="relative mt-7 flex h-48 w-full items-center justify-center overflow-hidden rounded-2xl bg-background/95 p-4 shadow-xs sm:h-54">
                            <Image
                              src={study.image}
                              alt={`${study.client} product showcase`}
                              fill
                              sizes="(min-width: 1024px) 420px, 90vw"
                              className="object-contain p-3"
                            />
                          </div>
                        )}
                      </div>

                      {/* Right Breakdown Column */}
                      <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7 lg:p-11">
                        <div>
                          <h2 className="text-2xl leading-snug font-extrabold text-navy-950 sm:text-3xl">
                            {study.headline}
                          </h2>
                          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
                            {study.summary}
                          </p>

                          <div className="mt-7 grid gap-6 border-t border-navy-950/10 pt-7 sm:grid-cols-2">
                            <div>
                              <h3 className="font-display text-sm font-extrabold text-navy-950">
                                Where They Were Stuck
                              </h3>
                              <p className="mt-2 text-sm leading-relaxed text-muted">
                                {study.challenge}
                              </p>
                            </div>
                            <div>
                              <h3 className="font-display text-sm font-extrabold text-brand-600">
                                What We Changed
                              </h3>
                              <p className="mt-2 text-sm leading-relaxed text-navy-800/90">
                                {study.solution}
                              </p>
                            </div>
                          </div>

                          {/* Linked Services Used */}
                          <ul className="mt-6 flex flex-wrap gap-2">
                            {study.serviceLinks.map((svc) => (
                              <li key={svc.href}>
                                <Link
                                  href={svc.href}
                                  className="inline-flex items-center gap-1 rounded-full border border-navy-950/12 bg-surface px-3.5 py-1.5 font-display text-xs font-bold text-navy-900 transition-colors hover:border-brand-500 hover:bg-ice hover:text-brand-700"
                                >
                                  {svc.label}
                                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* 3-Column Outcome Bar */}
                        <dl className="mt-8 grid grid-cols-3 divide-x divide-navy-950/10 rounded-2xl bg-ice/75 px-3 py-4 text-center sm:px-5 sm:py-5">
                          {study.metrics.map((metric) => (
                            <div key={metric.label} className="px-2">
                              <dt className="order-2 mt-1 text-xs font-semibold text-navy-700 sm:text-[13px]">
                                {metric.label}
                              </dt>
                              <dd className="order-1 font-display text-2xl leading-none font-extrabold text-navy-950 sm:text-3xl">
                                {metric.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* 3. Cushioned Consultation Section on Ice (Clean visual separation before Footer) */}
      <section
        aria-labelledby="case-studies-cta-heading"
        className="w-full bg-ice py-16 sm:py-22"
      >
        <Container>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-black px-6 py-10 text-white shadow-[0_24px_60px_-18px_rgba(18,41,64,0.28)] sm:rounded-[2rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
                <div className="max-w-2xl">
                  <h2
                    id="case-studies-cta-heading"
                    className="text-2xl leading-[1.12] font-extrabold tracking-tight text-wrap text-white sm:text-4xl lg:text-[2.5rem]"
                  >
                    Want Numbers Like These{" "}
                    <span className="text-brand-400">on Your Own P&amp;L?</span>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    Request a free audit. We&apos;ll look at your ad spend, keyword
                    rankings, and listing conversion and walk you through the clearest
                    wins we find.
                  </p>
                </div>

                <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                  <ButtonLink
                    href={PRIMARY_CTA.href}
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {PRIMARY_CTA.label}
                    <ArrowRight aria-hidden="true" />
                  </ButtonLink>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="inline-flex h-13 items-center justify-center rounded-[7px] bg-background px-7 font-display text-base font-bold text-navy-950 transition-colors hover:bg-ice"
                  >
                    Email {CONTACT.email}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
