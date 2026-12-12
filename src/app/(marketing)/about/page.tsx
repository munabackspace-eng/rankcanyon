import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { InteractiveSpotlightList } from "@/components/shared/InteractiveSpotlightList";
import { Reveal } from "@/components/shared/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import {
  companyPractices,
  companyStats,
  companyValues,
  team,
} from "@/data/company";
import { PRIMARY_CTA } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "About RankCanyon — Marketplace Operators & Growth Specialists",
  description:
    "Meet RankCanyon: an operator-led marketplace agency helping brands grow profitably across Amazon, Walmart, eBay, Shopify, TikTok Shop and Etsy with published pricing and senior specialists.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* 1. Distinct Editorial Masthead + Studio Frame + 4-Metric Bar (Not Homepage Hero) */}
      <section className="relative isolate overflow-x-clip bg-ice pt-[calc(var(--header-height)+2.25rem)] pb-16 sm:pt-[calc(var(--header-height)+3rem)] sm:pb-22">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h1 className="text-4xl sm:text-5xl lg:text-[65px] leading-[1.08] font-extrabold tracking-[-0.03em] text-pretty text-navy-950">
                A Marketplace Agency Built Around{" "}
                <span className="text-brand-500">Your Bottom Line</span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-[1.125rem]">
                Most e-commerce agencies charge a percentage of your ad spend and hand
                your account to a junior coordinator. We built RankCanyon to work the
                other way around: senior specialists, published flat fees, and every
                decision tied to what you actually keep after marketplace fees and ad
                costs.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
                <ButtonLink
                  href={PRIMARY_CTA.href}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {PRIMARY_CTA.label}
                  <ArrowRight aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  href="/case-studies"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  See Client Results
                </ButtonLink>
              </div>
            </div>

            {/* Single Clean Editorial Studio Frame */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-navy-950/10 bg-background p-3 shadow-[0_24px_55px_-18px_rgba(18,41,64,0.18)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
                  <Image
                    src="/images/hero/collage-1.jpg"
                    alt="RankCanyon marketplace strategists and creative specialists reviewing catalog performance"
                    fill
                    preload
                    sizes="(min-width: 1024px) 480px, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-4 rounded-2xl bg-black px-4 py-3 text-white">
                  <span className="font-display text-xs font-extrabold text-brand-400 sm:text-sm">
                    Operator-Founded Studio
                  </span>
                  <span className="text-xs text-white/80">
                    Ops · PPC · SEO · Creative
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Metric Horizontal Proof Band */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-black p-6 text-white shadow-[0_24px_60px_-18px_rgba(18,41,64,0.28)] sm:mt-16 sm:p-9 lg:px-12">
            <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/14">
              {companyStats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={cn(
                    "flex flex-col",
                    idx > 0 && "lg:pl-8",
                    idx < 3 && "lg:pr-8",
                  )}
                >
                  <dt className="order-2 mt-2.5 font-display text-base font-bold text-white sm:text-[17px]">
                    {stat.label}
                  </dt>
                  <dd className="order-1 font-display text-3xl leading-none font-extrabold text-brand-400 sm:text-4xl">
                    {stat.value}
                  </dd>
                  {stat.description && (
                    <p className="order-3 mt-2 text-sm leading-relaxed font-normal text-white sm:text-[15px]">
                      {stat.description}
                    </p>
                  )}
                </div>
              ))}
            </dl>
          </div>
        </Container>

        <BreadcrumbSchema items={[{ name: "About", href: "/about" }]} />
      </section>

      {/* 2. Origin Story — Open Asymmetric Editorial Split */}
      <section
        aria-labelledby="story-heading"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-14 xl:gap-16">
              <div className="lg:col-span-5">
                <h2
                  id="story-heading"
                  className="text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950"
                >
                  Why We Built <span className="text-brand-500">Rank</span>Canyon
                </h2>
              </div>

              <div className="space-y-5 border-l-2 border-brand-500 pl-6 sm:pl-8 lg:col-span-7 lg:pl-10">
                <p className="text-base leading-[1.8] text-navy-800/90 sm:text-lg">
                  We started RankCanyon after scaling our own consumer products on Amazon
                  and watching how broken the typical agency setup is. Brands were hiring
                  one freelancer for listing copy, a second studio for images, a separate
                  PPC shop charging a cut of ad spend, and nobody watching inventory or
                  suppressed variations.
                </p>
                <p className="text-base leading-[1.8] text-navy-800/90 sm:text-lg">
                  When those pieces sit in separate silos, you pay twice for every
                  mistake: your ad team keeps bidding on keywords while your main image
                  loses clicks or a variation drops out of stock. Putting operations,
                  paid ads, organic ranking, launches, and creative under one roof lets
                  us fix the actual bottleneck instead of blaming another vendor.
                </p>
                <p className="text-base leading-[1.8] text-navy-800/90 sm:text-lg">
                  Whether you hire us for a single 7-image listing refresh or full
                  multi-marketplace management across Amazon, Walmart, Shopify, eBay,
                  Etsy, and TikTok Shop, you get published pricing, direct communication
                  with the specialists doing the work, and reporting anchored to real
                  margin.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 3. Operating Standards — Signature Charcoal Showcase */}
      <section
        aria-labelledby="standards-heading"
        className="w-full bg-[#4d4d4f] py-16 text-white sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="standards-heading"
                className="text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.08] font-extrabold tracking-tight text-wrap text-white"
              >
                How We Operate on{" "}
                <span className="text-brand-400">Every Account</span>
              </h2>
            </div>
          </Reveal>

          <ul className="mt-12 grid gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {companyValues.map((value, idx) => {
              const Icon = value.icon;
              const num = String(idx + 1).padStart(2, "0");
              return (
                <li key={value.title} className="flex">
                  <Reveal delay={(idx % 4) * 0.06} className="flex w-full">
                    <article className="group relative flex w-full flex-col justify-between gap-5 rounded-2xl border-2 border-navy-950 bg-surface p-6 text-navy-950 shadow-[5px_6px_0_0_#2aabe2] transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#ebf5fb] hover:shadow-[7px_8px_0_0_#2aabe2] sm:rounded-[1.35rem] sm:p-7">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="inline-flex size-10 items-center justify-center rounded-xl border border-navy-950/15 bg-background text-brand-600 transition-colors duration-200 group-hover:bg-brand-500 group-hover:text-white">
                            <Icon aria-hidden="true" className="size-4.5" />
                          </span>
                          <span className="font-display text-xs font-extrabold tracking-widest text-navy-600">
                            {num}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-xl leading-snug font-extrabold tracking-tight text-navy-950">
                          {value.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-navy-800/85">
                          {value.description}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* 4. Six Specialist Practices — Interactive Sliding Spotlight Editorial Rows */}
      <section
        aria-labelledby="practices-heading"
        className="w-full bg-ice py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="max-w-4xl">
              <h2
                id="practices-heading"
                className="text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950"
              >
                Six Specialist Teams{" "}
                <span className="text-brand-500">Under One Roof</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <InteractiveSpotlightList
              items={companyPractices.map((practice) => {
                const Icon = practice.icon;
                return {
                  number: practice.number,
                  title: practice.title,
                  description: practice.description,
                  href: practice.href,
                  icon: <Icon aria-hidden="true" className="size-5" />,
                };
              })}
            />
          </Reveal>
        </Container>
      </section>

      {/* 5. Senior Leadership + Cushioned Consultation Banner */}
      <section
        aria-labelledby="team-heading"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2
                id="team-heading"
                className="text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950"
              >
                Senior Leads{" "}
                <span className="text-brand-500">Behind Your Account</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                Former marketplace sellers, paid media strategists, and conversion
                designers who stay hands-on with client accounts every week.
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
            {team.map((member, idx) => (
              <li key={member.name} className="flex">
                <Reveal delay={idx * 0.06} className="flex w-full">
                  <article className="flex w-full flex-col overflow-hidden rounded-3xl border border-navy-950/10 bg-background p-5 shadow-[0_16px_40px_-18px_rgba(18,41,64,0.12)] sm:p-6">
                    <div className="relative aspect-[4/4] w-full overflow-hidden rounded-2xl bg-ice">
                      <Image
                        src={member.avatar}
                        alt={member.name}
                        fill
                        sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                        className="object-cover"
                      />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-extrabold text-navy-950">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 font-display text-xs font-extrabold tracking-wide text-brand-600 uppercase">
                      {member.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {member.bio}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          {/* Dark Consultation Callout (Cushioned inside white section above Footer) */}
          <Reveal delay={0.1}>
            <div className="mt-16 overflow-hidden rounded-3xl border border-white/10 bg-black px-6 py-10 text-white shadow-[0_24px_60px_-18px_rgba(18,41,64,0.28)] sm:mt-22 sm:rounded-[2rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
                <div className="max-w-2xl">
                  <h2 className="text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.12] font-extrabold tracking-tight text-wrap text-white">
                    Want an Honest Read on{" "}
                    <span className="text-brand-400">Your Marketplace Account?</span>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    Book a free review with{" "}
                    <span className="font-bold text-brand-400">Rank</span>
                    <span className="font-bold text-white">Canyon</span>. We&apos;ll show
                    you where margin is leaking and what we would fix in your first 90
                    days.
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
