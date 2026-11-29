import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Columns2,
  Compass,
  Layers,
  LayoutGrid,
  Megaphone,
  Palette,
  PenTool,
  Sliders,
  Smartphone,
  Sparkles,
  Store,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { FaqSection } from "@/components/sections/FaqSection";
import { APlusHeroStage } from "@/components/sections/service-detail/CreativeAndStoreVisuals";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { InteractiveSpotlightList } from "@/components/shared/InteractiveSpotlightList";
import { MarketplaceBrandLogo } from "@/components/shared/MarketplaceBrandLogos";
import { Reveal } from "@/components/shared/Reveal";
import { ServiceHeroMarquee } from "@/components/shared/ServiceHeroMarquee";
import { ButtonLink } from "@/components/ui/Button";
import { aplusBrandStorePageData } from "@/data/aplus-brand-store";
import { cn } from "@/lib/utils";

const SPECIALIST_ICONS = {
  compass: Compass,
  palette: Palette,
  pen: PenTool,
  store: Store,
  userCheck: UserCheck,
} as const;

const MODULE_ICONS = {
  layout: LayoutGrid,
  sparkles: Sparkles,
  columns: Columns2,
  bookOpen: BookOpen,
  pen: PenTool,
  smartphone: Smartphone,
} as const;

const STORE_ICONS = {
  store: Store,
  layers: Layers,
  sliders: Sliders,
  megaphone: Megaphone,
} as const;

export function APlusBrandStorePage() {
  const data = aplusBrandStorePageData;

  return (
    <>
      {/* 1. Hero Section — Ice-blue canvas + overlapping browser A+ & Storefront stage */}
      <section className="relative isolate flex w-full flex-col justify-center overflow-x-clip bg-ice pt-[calc(var(--header-height)+1.75rem)] pb-14 sm:pt-[calc(var(--header-height)+2.25rem)] sm:pb-16 lg:min-h-[86dvh] lg:pt-[var(--header-height)] lg:pb-14">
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
            <h1 className="w-full text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-pretty text-navy-950 sm:text-5xl lg:text-[3.45rem] xl:text-[3.9rem]">
              {data.hero.titleLead}{" "}
              <span className="text-brand-500">{data.hero.titleAccent}</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:mt-7 sm:text-lg lg:text-[1.125rem]">
              {data.hero.subtitle}
            </p>

            <div className="mt-8 flex w-full flex-col justify-center gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap lg:justify-start">
              <ButtonLink
                href={data.hero.primaryCta.href}
                size="lg"
                className="w-full sm:w-auto"
              >
                {data.hero.primaryCta.label}
              </ButtonLink>
              <ButtonLink
                href={data.hero.secondaryCta.href}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                {data.hero.secondaryCta.label}
              </ButtonLink>
            </div>

            <ServiceHeroMarquee
              items={data.hero.trustChecks}
              ariaLabel="A+ Content and Brand Store highlights"
            />
          </div>

          <div className="min-w-0 lg:col-span-5">
            <APlusHeroStage />
          </div>
        </Container>

        <BreadcrumbSchema
          items={[
            { name: "Services", href: "/services" },
            { name: data.seoTitle, href: `/services/${data.slug}` },
          ]}
        />
      </section>

      {/* 2. Clients We Have Worked With — Clean Brand Wordmark Marquee (image81) */}
      <section
        aria-labelledby="aplus-clients-heading"
        className="w-full overflow-hidden border-b border-navy-950/8 bg-background py-12 text-foreground sm:py-16"
      >
        <Container>
          <h2
            id="aplus-clients-heading"
            className="text-center font-display text-xl font-extrabold tracking-tight text-navy-950 sm:text-2xl"
          >
            {data.clientsSection.titleLead}{" "}
            <span className="text-brand-500">{data.clientsSection.titleAccent}</span>
          </h2>
        </Container>

        <div className="relative mt-8 overflow-hidden mask-fade-x py-2">
          <div className="flex w-max animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused] sm:gap-16 sm:pr-16">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                className="flex shrink-0 items-center gap-10 sm:gap-16"
              >
                {data.clientsSection.brands.map((brand) => (
                  <li
                    key={`${copy}-${brand}`}
                    className="rounded-2xl border border-navy-950/8 bg-surface/75 px-6 py-3 font-display text-lg font-extrabold tracking-tight whitespace-nowrap text-navy-800 transition-colors hover:border-brand-500/35 hover:bg-ice hover:text-navy-950 sm:text-xl"
                  >
                    {brand}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Why RankCanyon for Amazon A+ Content? — 3 Architectural Columns (image82) */}
      <section
        aria-labelledby="why-aplus-heading"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="why-aplus-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                Why <span className="text-brand-500">Rank</span>Canyon for{" "}
                <span className="text-brand-500">
                  {data.whyAplusSection.titleAccent}
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
                {data.whyAplusSection.intro}
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid items-stretch gap-6 sm:mt-16 lg:grid-cols-3 lg:gap-7">
            {data.whyAplusSection.cards.map((card, idx) => (
              <li key={card.number} className="flex">
                <Reveal delay={idx * 0.07} className="flex w-full">
                  <article className="group flex w-full flex-col justify-between rounded-3xl border border-navy-950/10 bg-ice/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-ice hover:shadow-[0_20px_48px_-18px_rgba(18,41,64,0.16)] sm:p-8">
                    <div>
                      <span className="inline-flex size-11 items-center justify-center rounded-full bg-navy-950 font-display text-sm font-extrabold text-white transition-colors group-hover:bg-brand-500">
                        {card.number}
                      </span>

                      <h3 className="mt-5 font-display text-2xl font-extrabold text-navy-950">
                        {card.title}
                      </h3>

                      <p className="mt-3 text-sm leading-[1.75] text-navy-800/85 sm:text-[15.5px]">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-7 pt-2">
                      <ButtonLink
                        href={card.buttonHref}
                        variant={idx === 2 ? "primary" : "secondary"}
                        size="md"
                        className="w-full sm:w-auto"
                      >
                        {card.buttonLabel}
                        <ArrowRight aria-hidden="true" className="size-4" />
                      </ButtonLink>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. The Specialists Behind Your A+ Content — 5 Circular Medallions (image83) */}
      <section
        aria-labelledby="aplus-specialists-heading"
        className="w-full bg-ice py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="aplus-specialists-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                {data.specialistsSection.titleLead}{" "}
                <span className="text-brand-500">
                  {data.specialistsSection.titleAccent}
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {data.specialistsSection.subtext}
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid gap-8 sm:mt-16 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {data.specialistsSection.roles.map((role, idx) => {
              const Icon = SPECIALIST_ICONS[role.iconKey];
              return (
                <li key={role.title}>
                  <Reveal delay={idx * 0.06}>
                    <div className="group flex flex-col items-center text-center">
                      <span className="inline-flex size-16 items-center justify-center rounded-full border-2 border-brand-500/30 bg-background text-brand-600 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white">
                        <Icon aria-hidden="true" className="size-6" />
                      </span>
                      <h3 className="mt-4 font-display text-lg font-extrabold text-navy-950">
                        {role.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-navy-800/85">
                        {role.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* 5. Our A+ Content Creation Process — 5 Hairline Cells + 6th Action CTA Box (image84) */}
      <section
        id="aplus-creation-process"
        aria-labelledby="aplus-creation-process-heading"
        className="scroll-mt-24 w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="max-w-4xl">
              <h2
                id="aplus-creation-process-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                {data.creationProcessSection.titleLead}{" "}
                <span className="text-brand-500">
                  {data.creationProcessSection.titleAccent}
                </span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="mt-12 overflow-hidden rounded-3xl border border-navy-950/12 bg-background shadow-[0_20px_50px_-20px_rgba(18,41,64,0.12)] sm:mt-14">
              <div className="grid grid-cols-1 md:grid-cols-2">
                {data.creationProcessSection.steps.map((step, idx) => (
                  <div
                    key={step.number}
                    className={cn(
                      "flex items-start gap-5 border-b border-navy-950/10 p-6 sm:p-8 lg:p-9",
                      idx % 2 === 0 && "md:border-r md:border-navy-950/10",
                      idx === 4 && "md:border-b-0",
                    )}
                  >
                    <span className="font-display text-2xl leading-none font-extrabold text-brand-500 sm:text-3xl">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-navy-950">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15.5px]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}

                {/* 6th Grid Cell: Highlighted CTA Card (matching image84 in RankCanyon palette) */}
                <div className="flex flex-col justify-between gap-6 bg-black p-6 text-white sm:p-8 lg:p-9">
                  <p className="font-display text-xl leading-snug font-extrabold text-white sm:text-2xl">
                    {data.creationProcessSection.ctaCard.headline}
                  </p>
                  <div>
                    <ButtonLink
                      href={data.creationProcessSection.ctaCard.buttonHref}
                      size="lg"
                      className="w-full sm:w-auto"
                    >
                      {data.creationProcessSection.ctaCard.buttonLabel}
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 6. A+ Content Designed to Answer Questions and Close Sales — Signature Charcoal Showcase */}
      <section
        id="aplus-modules"
        aria-labelledby="aplus-modules-heading"
        className="scroll-mt-24 w-full bg-[#4d4d4f] py-16 text-white sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="aplus-modules-heading"
                className="text-3xl leading-[1.08] font-extrabold tracking-tight text-wrap text-white sm:text-5xl lg:text-[3.25rem]"
              >
                {data.modulesSection.titleLead}{" "}
                <span className="text-brand-400">{data.modulesSection.titleAccent}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {data.modulesSection.subtext}
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {data.modulesSection.cards.map((card, idx) => {
              const Icon = MODULE_ICONS[card.iconKey];
              const num = String(idx + 1).padStart(2, "0");
              return (
                <li key={card.title} className="flex">
                  <Reveal delay={(idx % 3) * 0.06} className="flex w-full">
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

                        <h3 className="mt-5 font-display text-xl leading-snug font-extrabold tracking-tight text-navy-950 transition-colors group-hover:text-brand-600 sm:text-[1.3rem]">
                          {card.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-navy-800/85 sm:text-[15px]">
                          {card.description}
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

      {/* 7. An Amazon Brand Store That Works Like Your Own Website — 4-Column Hairline Matrix */}
      <section
        aria-labelledby="brand-store-heading"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="max-w-4xl">
              <h2
                id="brand-store-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                {data.brandStoreSection.titleLead}{" "}
                <span className="text-brand-500">
                  {data.brandStoreSection.titleAccent}
                </span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {data.brandStoreSection.subtext}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <InteractiveSpotlightList
              items={data.brandStoreSection.cards.map((card, idx) => {
                const Icon = STORE_ICONS[card.iconKey];
                return {
                  number: String(idx + 1).padStart(2, "0"),
                  title: card.title,
                  description: card.description,
                  icon: <Icon aria-hidden="true" className="size-5" />,
                };
              })}
            />
          </Reveal>
        </Container>
      </section>

      {/* 8. Basic or Premium A+ Content: Which Do You Need? — Responsive Comparison Table */}
      <section
        aria-labelledby="basic-vs-premium-heading"
        className="w-full bg-ice py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="basic-vs-premium-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                {data.basicVsPremiumSection.titleLead}{" "}
                <span className="text-brand-500">
                  {data.basicVsPremiumSection.titleAccent}
                </span>
              </h2>
            </div>
          </Reveal>

          {/* Desktop & Tablet Comparison Table (md+) */}
          <Reveal delay={0.07}>
            <div className="mx-auto mt-12 hidden max-w-5xl overflow-hidden rounded-3xl border border-navy-950/12 bg-background shadow-[0_22px_55px_-20px_rgba(18,41,64,0.14)] md:mt-16 md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-navy-950/12 bg-surface">
                    <th
                      scope="col"
                      className="w-[32%] px-6 py-5 font-display text-sm font-extrabold text-navy-950 lg:px-8"
                    >
                      <span className="sr-only">
                        {data.basicVsPremiumSection.columns.feature}
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="w-[34%] px-6 py-5 font-display text-base font-extrabold text-navy-950"
                    >
                      {data.basicVsPremiumSection.columns.basic}
                    </th>
                    <th
                      scope="col"
                      className="w-[34%] bg-black px-6 py-5 font-display text-base font-extrabold text-white lg:px-8"
                    >
                      <span className="text-brand-400">★</span>{" "}
                      {data.basicVsPremiumSection.columns.premium}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-950/10">
                  {data.basicVsPremiumSection.rows.map((row) => (
                    <tr
                      key={row.feature}
                      className="transition-colors hover:bg-surface/60"
                    >
                      <th
                        scope="row"
                        className="px-6 py-4.5 font-display text-sm font-bold text-navy-950 lg:px-8 lg:text-[15px]"
                      >
                        {row.feature === "RankCanyon price" ? (
                          <>
                            <span className="text-brand-500">Rank</span>Canyon price
                          </>
                        ) : (
                          row.feature
                        )}
                      </th>
                      <td className="px-6 py-4.5 text-sm font-medium text-navy-800 sm:text-[15px]">
                        {row.basic}
                      </td>
                      <td className="border-l border-brand-500/25 bg-ice/60 px-6 py-4.5 font-display text-sm font-extrabold text-navy-950 sm:text-[15px] lg:px-8">
                        {row.premium}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* Mobile Stacked Cards (< md) */}
          <ul className="mt-10 space-y-4 md:hidden">
            {data.basicVsPremiumSection.rows.map((row) => (
              <li
                key={row.feature}
                className="overflow-hidden rounded-2xl border border-navy-950/12 bg-background shadow-xs"
              >
                <div className="border-b border-navy-950/10 bg-surface px-4 py-3">
                  <p className="font-display text-sm font-extrabold text-navy-950">
                    {row.feature === "RankCanyon price" ? (
                      <>
                        <span className="text-brand-500">Rank</span>Canyon price
                      </>
                    ) : (
                      row.feature
                    )}
                  </p>
                </div>
                <dl className="divide-y divide-navy-950/8 text-xs">
                  <div className="flex items-center justify-between px-4 py-3">
                    <dt className="font-semibold text-muted">
                      {data.basicVsPremiumSection.columns.basic}
                    </dt>
                    <dd className="font-medium text-navy-900">{row.basic}</dd>
                  </div>
                  <div className="flex items-center justify-between bg-ice/75 px-4 py-3">
                    <dt className="font-display font-extrabold text-brand-700">
                      {data.basicVsPremiumSection.columns.premium}
                    </dt>
                    <dd className="font-display font-extrabold text-navy-950">
                      {row.premium}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 9. Rich Brand Content for Every Platform You Sell On — 3 Omnichannel Columns */}
      <section
        aria-labelledby="multi-platform-aplus-heading"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="multi-platform-aplus-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                {data.multiPlatformSection.titleLead}{" "}
                <span className="text-brand-500">
                  {data.multiPlatformSection.titleAccent}
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {data.multiPlatformSection.subtext}
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid items-stretch gap-6 sm:mt-16 lg:grid-cols-3 lg:gap-7">
            {data.multiPlatformSection.cards.map((card, idx) => (
              <li key={card.title} className="flex">
                <Reveal delay={idx * 0.07} className="flex w-full">
                  <Link
                    href={card.href}
                    className="group flex w-full flex-col justify-between rounded-3xl border border-navy-950/12 bg-background p-6 shadow-[0_16px_42px_-18px_rgba(18,41,64,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-[0_24px_52px_-16px_rgba(18,41,64,0.18)] sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <MarketplaceBrandLogo platform={card.platform} />
                        <span
                          aria-hidden="true"
                          className="inline-flex size-9 items-center justify-center rounded-full border border-navy-950/12 bg-surface text-navy-950 transition-all duration-200 group-hover:border-brand-500 group-hover:bg-brand-500 group-hover:text-white"
                        >
                          <ArrowUpRight className="size-4" />
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-extrabold text-navy-950 transition-colors group-hover:text-brand-600">
                        {card.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15.5px]">
                        {card.description}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 10. Our 5-Step A+ and Store Design Process — Open Curved-Arrow Flow (No Horizontal Bars) */}
      <section
        aria-labelledby="aplus-five-step-heading"
        className="w-full overflow-x-clip bg-ice py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="aplus-five-step-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                {data.fiveStepProcessSection.titleLead}{" "}
                <span className="text-brand-500">
                  {data.fiveStepProcessSection.titleAccent}
                </span>
              </h2>
            </div>
          </Reveal>

          <ol className="relative mt-14 grid gap-9 sm:mt-16 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {data.fiveStepProcessSection.steps.map((step, idx) => {
              const isLast =
                idx === data.fiveStepProcessSection.steps.length - 1;
              return (
                <li key={step.number} className="relative flex flex-col">
                  <Reveal delay={idx * 0.06}>
                    <div className="flex flex-col items-start">
                      <div className="flex w-full items-center gap-3">
                        <span className="font-display text-4xl leading-none font-extrabold tracking-tight text-brand-500 sm:text-5xl">
                          {step.number}
                        </span>
                        {!isLast && (
                          <svg
                            viewBox="0 0 96 28"
                            fill="none"
                            aria-hidden="true"
                            className="hidden h-6 flex-1 text-brand-500 lg:block"
                          >
                            <path
                              d="M 4 20 Q 48 2 88 16"
                              stroke="currentColor"
                              strokeWidth="2.1"
                              strokeDasharray="4 4"
                              strokeLinecap="round"
                            />
                            <path
                              d="M 81 10 L 90 17 L 79 21"
                              stroke="currentColor"
                              strokeWidth="2.1"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </div>
                      <h3 className="mt-4 font-display text-xl font-extrabold text-navy-950">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-navy-800/85">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* 11. A+ Content & Brand Store Pricing */}
      <section
        id="aplus-pricing"
        aria-labelledby="aplus-pricing-heading"
        className="scroll-mt-24 w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="aplus-pricing-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                {data.pricingSection.titleLead}{" "}
                <span className="text-brand-500">{data.pricingSection.titleAccent}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {data.pricingSection.subtext}
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid items-stretch gap-6 sm:mt-16 lg:grid-cols-3 lg:gap-7">
            {data.pricingSection.plans.map((plan, idx) => (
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
        </Container>
      </section>

      {/* 12. FAQs (10 Questions, 5 Initial + Highlighted Show More) */}
      <FaqSection
        faqs={data.faqSection.faqs}
        headingLead={data.faqSection.headingLead}
        headingAccent={data.faqSection.headingAccent}
        tone="ice"
        withSchema={true}
      />
    </>
  );
}
