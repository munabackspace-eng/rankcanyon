import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { FaqSection } from "@/components/sections/FaqSection";
import { Process } from "@/components/sections/Process";
import { MarketplaceHeroStage } from "@/components/sections/service-detail/MarketplaceHeroVisual";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { Reveal } from "@/components/shared/Reveal";
import { ServiceHeroMarquee } from "@/components/shared/ServiceHeroMarquee";
import { ServiceInteractiveSvg } from "@/components/shared/ServiceInteractiveSvg";
import { ButtonLink } from "@/components/ui/Button";
import { homeFaqs } from "@/data/home";
import { services } from "@/data/services";
import { PRIMARY_CTA } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Amazon & Marketplace Services: Management, PPC, SEO, Launch & Creative",
  description:
    "Explore RankCanyon's 6 full-funnel marketplace services: Marketplace Account Management, Marketplace PPC & Advertising Management, Organic Ranking & Sales Growth, Product Launch & Growth, Product Photography, Video & UGC Production, and A+ Content & Brand Store Design.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      {/* 1. Hero — Homepage & Service-Detail Matched 2-Column Ice Canvas */}
      <section className="relative isolate flex w-full flex-col justify-center overflow-x-clip bg-ice pt-[calc(var(--header-height)+1.75rem)] pb-14 sm:pt-[calc(var(--header-height)+2.25rem)] sm:pb-16 lg:min-h-[84dvh] lg:pt-[var(--header-height)] lg:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(52% 60% at 78% 46%, rgba(42,171,226,0.12) 0%, rgba(235,245,251,0) 72%), radial-gradient(45% 50% at 16% 22%, rgba(255,255,255,0.65) 0%, rgba(235,245,251,0) 70%)",
          }}
        />

        <Container className="grid w-full grid-cols-1 items-center gap-12 py-2 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="flex min-w-0 flex-col items-center text-center lg:col-span-7 lg:items-start lg:pr-4 lg:text-left">
            <h1 className="w-full text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-pretty text-navy-950 sm:text-5xl lg:text-[3.5rem] xl:text-[3.95rem]">
              Every Service Your Brand Needs to{" "}
              <span className="text-brand-500">Grow Across Marketplaces</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:mt-7 sm:text-lg lg:text-[1.125rem]">
              Hire one focused service or let one accountable team run your full
              marketplace stack — daily account operations, margin-led PPC, organic
              ranking, product launches, creative production and Brand Stores.
            </p>

            <div className="mt-8 flex w-full flex-col justify-center gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap lg:justify-start">
              <ButtonLink
                href={PRIMARY_CTA.href}
                size="lg"
                className="w-full sm:w-auto"
              >
                {PRIMARY_CTA.label}
                <ArrowRight aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href="#all-services"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore All 6 Services
              </ButtonLink>
            </div>

            <ServiceHeroMarquee
              items={services.map((s) => s.title)}
              ariaLabel="All RankCanyon services"
            />
          </div>

          <div className="min-w-0 lg:col-span-5">
            <MarketplaceHeroStage />
          </div>
        </Container>

        <BreadcrumbSchema items={[{ name: "Services", href: "/services" }]} />
      </section>

      {/* 2. All 6 Services Showcase — Balanced 3x2 Grid on Signature Charcoal */}
      <section
        id="all-services"
        aria-labelledby="all-services-heading"
        className="scroll-mt-24 w-full bg-[#4d4d4f] py-16 text-white sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="all-services-heading"
                className="text-3xl leading-[1.08] font-extrabold tracking-tight text-wrap text-white sm:text-5xl lg:text-[3.35rem]"
              >
                Choose One Focused Service{" "}
                <span className="text-brand-400">or the Full Growth Stack</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg">
                Each service stands on its own with clear scope and published pricing —
                and compounds even faster when managed together under a single strategy.
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid items-stretch gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {services.map((service, idx) => (
              <li key={service.slug} className="flex">
                <Reveal delay={(idx % 3) * 0.06} className="flex w-full">
                  <article className="group relative flex w-full flex-col justify-between gap-6 rounded-3xl bg-background p-6 text-navy-950 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-14px_rgba(0,0,0,0.42)] sm:p-7">
                    <div>
                      <ServiceInteractiveSvg slug={service.slug} />

                      <h3 className="mt-5 font-display text-xl leading-snug font-extrabold tracking-tight text-navy-950 sm:text-[1.35rem]">
                        <Link
                          href={`/services/${service.slug}`}
                          className="transition-colors hover:text-brand-600 focus-visible:outline-none"
                        >
                          {service.title}
                        </Link>
                      </h3>

                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                        {service.summary}
                      </p>

                      <ul className="mt-4 space-y-2 border-t border-navy-950/10 pt-4">
                        {service.features.map((feature) => (
                          <li
                            key={feature.title}
                            className="flex items-start gap-2 text-xs font-semibold text-navy-800 sm:text-[13.5px]"
                          >
                            <Check
                              aria-hidden="true"
                              className="mt-0.5 size-3.5 shrink-0 stroke-[2.75] text-brand-600"
                            />
                            <span>{feature.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 rounded-[7px] bg-brand-500 px-4.5 py-2.5 font-display text-xs font-extrabold text-white shadow-[0_8px_18px_-5px_rgba(42,171,226,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-[0_12px_22px_-5px_rgba(38,116,188,0.55)] sm:text-[13px]"
                      >
                        <span>Learn More</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="animate-arrow-nudge size-3.5 stroke-[2.5]"
                        />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3. Proven 4-Step Process (White Surface) */}
      <Process />

      {/* 4. Mid-Page Consultation Callout Banner */}
      <section
        aria-labelledby="services-consult-heading"
        className="w-full bg-background pt-4 pb-16 sm:pt-6 sm:pb-22"
      >
        <Container>
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-black px-6 py-10 text-white shadow-[0_24px_60px_-18px_rgba(18,41,64,0.28),inset_0_1px_0_rgba(255,255,255,0.08)] sm:rounded-[2rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
                <div className="max-w-2xl">
                  <h2
                    id="services-consult-heading"
                    className="text-2xl leading-[1.12] font-extrabold tracking-tight text-wrap text-white sm:text-4xl lg:text-[2.5rem]"
                  >
                    Not Sure Which Service{" "}
                    <span className="text-brand-400">Moves the Needle First?</span>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    Request a free audit with{" "}
                    <span className="font-bold text-brand-400">Rank</span>
                    <span className="font-bold text-white">Canyon</span>. We&apos;ll
                    review your listings, ad spend and operations and map out your
                    highest-return priorities.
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

      {/* 5. FAQs on Ice Surface (Clean separation before Footer — no stacked black boxes) */}
      <FaqSection faqs={homeFaqs} tone="ice" />
    </>
  );
}
