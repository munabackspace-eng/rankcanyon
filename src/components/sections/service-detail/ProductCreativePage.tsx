import {
  ArrowRight,
  Award,
  Box,
  Camera,
  Check,
  Clapperboard,
  ClipboardCheck,
  Columns2,
  Film,
  Layers,
  LayoutGrid,
  Phone,
  Play,
  Receipt,
  Ruler,
  Scissors,
  ShieldCheck,
  Smartphone,
  Sun,
  Users,
  Wand2,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { FaqSection } from "@/components/sections/FaqSection";
import {
  CreativeHeroStage,
  CreativeSlideConsole,
  SevenImageInteractiveStack,
} from "@/components/sections/service-detail/CreativeAndStoreVisuals";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { InteractiveSpotlightList } from "@/components/shared/InteractiveSpotlightList";
import { MarketplaceBrandLogo } from "@/components/shared/MarketplaceBrandLogos";
import { Reveal } from "@/components/shared/Reveal";
import { ServiceHeroMarquee } from "@/components/shared/ServiceHeroMarquee";
import { ButtonLink } from "@/components/ui/Button";
import { productCreativePageData } from "@/data/product-creative";
import { cn } from "@/lib/utils";

const IMAGE_ICONS = {
  camera: Camera,
  layout: LayoutGrid,
  sun: Sun,
  ruler: Ruler,
  columns: Columns2,
  box: Box,
  wand: Wand2,
  layers: Layers,
} as const;

const VIDEO_ICONS = {
  play: Play,
  clapperboard: Clapperboard,
  film: Film,
  users: Users,
  scissors: Scissors,
  smartphone: Smartphone,
} as const;

const WHY_ICONS = {
  award: Award,
  clipboard: ClipboardCheck,
  smartphone: Smartphone,
  layers: Layers,
  shield: ShieldCheck,
  receipt: Receipt,
} as const;

export function ProductCreativePage() {
  const data = productCreativePageData;

  return (
    <>
      {/* 1. Hero Section — Ice-blue canvas + floating 7-image & video/UGC stage */}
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
              items={data.hero.supportedMarketplaces}
              ariaLabel={data.hero.supportedLabel}
            />
          </div>

          <div className="min-w-0 lg:col-span-5">
            <CreativeHeroStage />
          </div>
        </Container>

        <BreadcrumbSchema
          items={[
            { name: "Services", href: "/services" },
            { name: data.seoTitle, href: `/services/${data.slug}` },
          ]}
        />
      </section>

      {/* 2. Visuals That Turn Browsers Into Buyers + Interactive Callout Viewer */}
      <section
        aria-labelledby="creative-visuals-heading"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div>
                <h2
                  id="creative-visuals-heading"
                  className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-4xl lg:text-[2.75rem]"
                >
                  {data.visualsIntroSection.titleLead}{" "}
                  <span className="text-brand-500">
                    {data.visualsIntroSection.titleAccent}
                  </span>
                </h2>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
                  {data.visualsIntroSection.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8">
                  <ButtonLink
                    href={data.visualsIntroSection.ctaHref}
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {data.visualsIntroSection.ctaLabel}
                  </ButtonLink>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <CreativeSlideConsole />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3. Why Marketplace Creative Can't Be an Afterthought in 2026 + The Visual Journey */}
      <section
        aria-labelledby="visual-journey-heading"
        className="w-full bg-ice py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <h2
                  id="visual-journey-heading"
                  className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-4xl lg:text-[2.85rem]"
                >
                  {data.visualJourneySection.titleLead}{" "}
                  <span className="text-brand-500">
                    {data.visualJourneySection.titleHighlight}
                  </span>{" "}
                  {data.visualJourneySection.titleTail}
                </h2>
              </div>

              <div className="space-y-4 border-l-2 border-brand-500 pl-6 sm:pl-8 lg:col-span-6 lg:pl-10">
                {data.visualJourneySection.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-[1.75] text-navy-800/90 sm:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h3 className="mt-12 font-display text-xl font-extrabold text-navy-950 sm:mt-14 sm:text-2xl">
              {data.visualJourneySection.subheading}
            </h3>

            <ol className="mt-6 grid grid-cols-1 overflow-hidden rounded-3xl border border-navy-950/12 bg-background sm:grid-cols-2 lg:grid-cols-3">
              {data.visualJourneySection.cards.map((card, idx) => (
                <li
                  key={card.number}
                  className={cn(
                    "group relative flex flex-col justify-between border-b border-navy-950/10 p-6 transition-colors duration-200 hover:bg-ice/45 sm:p-8",
                    idx % 2 === 0 && "sm:border-r sm:border-navy-950/10",
                    idx % 3 !== 2
                      ? "lg:border-r lg:border-navy-950/10"
                      : "lg:border-r-0",
                    idx >= 3 && "lg:border-b-0",
                    idx >= 4 && "sm:border-b-0",
                    idx === 5 && "border-b-0",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none font-display text-5xl leading-none font-extrabold text-brand-500/20 transition-colors duration-200 group-hover:text-brand-500 sm:text-6xl"
                  >
                    {card.number}
                  </span>
                  <div className="mt-4">
                    <h4 className="font-display text-xl font-extrabold text-navy-950">
                      {card.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                      {card.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* 4. Listing Images Designed to Win the Click and the Sale — 4x2 Architectural Hairline Matrix */}
      <section
        aria-labelledby="listing-images-heading"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="max-w-4xl">
              <h2
                id="listing-images-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                {data.listingImagesSection.titleLead}{" "}
                <span className="text-brand-500">
                  {data.listingImagesSection.titleAccent}
                </span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {data.listingImagesSection.subtext}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <InteractiveSpotlightList
              items={data.listingImagesSection.cards.map((card, idx) => {
                const Icon = IMAGE_ICONS[card.iconKey];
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

      {/* 5. Product Videos That Show What Images Can't — Signature Charcoal Showcase */}
      <section
        aria-labelledby="product-videos-heading"
        className="w-full bg-[#4d4d4f] py-16 text-white sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="product-videos-heading"
                className="text-3xl leading-[1.08] font-extrabold tracking-tight text-wrap text-white sm:text-5xl lg:text-[3.25rem]"
              >
                {data.videoSection.titleLead}{" "}
                <span className="text-brand-400">{data.videoSection.titleAccent}</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {data.videoSection.subtext}
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {data.videoSection.cards.map((card, idx) => {
              const Icon = VIDEO_ICONS[card.iconKey];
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

          <Reveal delay={0.1}>
            <p className="mx-auto mt-10 max-w-3xl text-center font-display text-sm font-semibold text-white/90 sm:text-base">
              {data.videoSection.footerNote}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* 6. Compact Centered Callout Strip (image72) */}
      <section
        aria-labelledby="creative-mid-callout-heading"
        className="w-full bg-background py-14 text-foreground sm:py-18"
      >
        <Container>
          <Reveal>
            <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
              <h2
                id="creative-mid-callout-heading"
                className="text-2xl leading-snug font-extrabold tracking-tight text-wrap text-navy-950 sm:text-3xl lg:text-[2.15rem]"
              >
                {data.midCallout.lead}{" "}
                <span className="rounded-lg bg-ice px-2.5 py-0.5 text-brand-600">
                  {data.midCallout.highlight}
                </span>
                {data.midCallout.tail}
              </h2>

              <div className="mt-6">
                <ButtonLink href={data.midCallout.buttonHref} size="lg">
                  <Phone aria-hidden="true" className="size-4" />
                  {data.midCallout.buttonLabel}
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 7. Every Image Has a Job: Our 7-Image Listing Stack — Interactive PDP Stack */}
      <section
        aria-labelledby="seven-image-stack-heading"
        className="w-full bg-ice py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="max-w-4xl">
              <h2
                id="seven-image-stack-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                {data.sevenImageStackSection.titleLead}{" "}
                <span className="text-brand-500">
                  {data.sevenImageStackSection.titleAccent}
                </span>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {data.sevenImageStackSection.subtext}
              </p>
            </div>
          </Reveal>

          <SevenImageInteractiveStack slots={data.sevenImageStackSection.slots} />
        </Container>
      </section>

      {/* 8. Creative That Meets Every Marketplace's Rules — Responsive Spec Table */}
      <section
        aria-labelledby="marketplace-rules-heading"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="marketplace-rules-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                {data.marketplaceRulesSection.titleLead}{" "}
                <span className="text-brand-500">
                  {data.marketplaceRulesSection.titleAccent}
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {data.marketplaceRulesSection.subtext}
              </p>
            </div>
          </Reveal>

          {/* Desktop & Tablet Table (md+) */}
          <Reveal delay={0.07}>
            <div className="mt-12 hidden overflow-hidden rounded-3xl border border-navy-950/12 shadow-[0_20px_50px_-20px_rgba(18,41,64,0.14)] md:mt-16 md:block">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-black text-white">
                    <th
                      scope="col"
                      className="w-[22%] px-6 py-5 font-display text-sm font-extrabold lg:px-8"
                    >
                      {data.marketplaceRulesSection.columns.platform}
                    </th>
                    <th
                      scope="col"
                      className="w-[36%] px-6 py-5 font-display text-sm font-extrabold"
                    >
                      {data.marketplaceRulesSection.columns.whatWeDesign}
                    </th>
                    <th
                      scope="col"
                      className="w-[42%] px-6 py-5 font-display text-sm font-extrabold lg:px-8"
                    >
                      {data.marketplaceRulesSection.columns.rulesWeFollow}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-950/10 bg-background">
                  {data.marketplaceRulesSection.rows.map((row) => (
                    <tr
                      key={row.platform}
                      className="transition-colors hover:bg-ice/45"
                    >
                      <th scope="row" className="px-6 py-5 lg:px-8">
                        <div className="flex items-center gap-3">
                          <MarketplaceBrandLogo
                            platform={row.logoKey}
                            className="h-10 min-w-[2.75rem] px-2.5 sm:h-10 sm:px-2.5"
                          />
                          <span className="font-display text-base font-extrabold text-navy-950">
                            {row.platform}
                          </span>
                        </div>
                      </th>
                      <td className="px-6 py-5 text-sm leading-relaxed font-medium text-navy-900">
                        {row.whatWeDesign}
                      </td>
                      <td className="px-6 py-5 text-sm leading-relaxed text-muted lg:px-8">
                        {row.rulesWeFollow}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* Mobile Stacked Platform Rule Cards (< md) */}
          <ul className="mt-10 space-y-4 md:hidden">
            {data.marketplaceRulesSection.rows.map((row) => (
              <li
                key={row.platform}
                className="rounded-2xl border border-navy-950/12 bg-background p-5 shadow-xs"
              >
                <div className="flex items-center gap-3 border-b border-navy-950/10 pb-3.5">
                  <MarketplaceBrandLogo
                    platform={row.logoKey}
                    className="h-9 min-w-[2.5rem] px-2"
                  />
                  <h3 className="font-display text-lg font-extrabold text-navy-950">
                    {row.platform}
                  </h3>
                </div>
                <dl className="mt-3.5 space-y-3 text-sm">
                  <div>
                    <dt className="font-display text-xs font-extrabold tracking-wider text-brand-600 uppercase">
                      {data.marketplaceRulesSection.columns.whatWeDesign}
                    </dt>
                    <dd className="mt-1 font-medium text-navy-900">
                      {row.whatWeDesign}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-xs font-extrabold tracking-wider text-navy-600 uppercase">
                      {data.marketplaceRulesSection.columns.rulesWeFollow}
                    </dt>
                    <dd className="mt-1 leading-relaxed text-muted">
                      {row.rulesWeFollow}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 9. Our 5-Step Creative Process — Open Curved-Arrow Flow (No Horizontal Bars) */}
      <section
        aria-labelledby="creative-process-heading"
        className="w-full overflow-x-clip bg-ice py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="creative-process-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-5xl lg:text-[3.25rem]"
              >
                {data.processSection.titleLead}{" "}
                <span className="text-brand-500">{data.processSection.titleAccent}</span>
              </h2>
            </div>
          </Reveal>

          <ol className="relative mt-14 grid gap-9 sm:mt-16 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {data.processSection.steps.map((step, idx) => {
              const isLast = idx === data.processSection.steps.length - 1;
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

      {/* 10. Product Image & Video Pricing */}
      <section
        id="creative-pricing"
        aria-labelledby="creative-pricing-heading"
        className="scroll-mt-24 w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2
                id="creative-pricing-heading"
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

      {/* 11. Why Brands Choose RankCanyon for Product Creative + Dark Elevate Creative Banner */}
      <section
        aria-labelledby="creative-why-heading"
        className="w-full bg-ice py-16 text-foreground sm:py-24"
      >
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
              <div>
                <h2
                  id="creative-why-heading"
                  className="text-3xl leading-[1.1] font-extrabold tracking-tight text-wrap text-navy-950 sm:text-4xl lg:text-[2.85rem]"
                >
                  Why Brands Choose{" "}
                  <span className="text-brand-500">Rank</span>Canyon{" "}
                  <span className="text-brand-500">
                    {data.whyChooseSection.titleAccent}
                  </span>
                </h2>

                <div className="mt-8">
                  <ButtonLink href={data.hero.primaryCta.href} size="lg">
                    {data.hero.primaryCta.label}
                  </ButtonLink>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-navy-950/12 border-t border-navy-950/12">
                {data.whyChooseSection.cards.map((item, idx) => {
                  const Icon = WHY_ICONS[item.iconKey];
                  return (
                    <li key={item.title}>
                      <Reveal delay={idx * 0.05}>
                        <div className="group flex items-start gap-5 py-6 sm:gap-6 sm:py-7">
                          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl border border-brand-500/25 bg-background text-brand-600 shadow-2xs transition-colors duration-200 group-hover:bg-brand-500 group-hover:text-white">
                            <Icon aria-hidden="true" className="size-5" />
                          </span>
                          <div>
                            <h3 className="font-display text-xl leading-snug font-extrabold text-navy-950 transition-colors group-hover:text-brand-600">
                              {item.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-navy-800/85 sm:text-[15.5px]">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Dark Elevate Banner */}
          <Reveal delay={0.1}>
            <div className="mt-16 overflow-hidden rounded-3xl border border-white/10 bg-black px-6 py-10 text-white shadow-[0_24px_60px_-18px_rgba(18,41,64,0.28),inset_0_1px_0_rgba(255,255,255,0.08)] sm:mt-20 sm:rounded-[2rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
              <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center lg:gap-12">
                <div className="max-w-2xl">
                  <h2 className="text-2xl leading-[1.12] font-extrabold tracking-tight text-wrap text-white sm:text-4xl lg:text-[2.5rem]">
                    Let <span className="text-brand-400">Rank</span>Canyon{" "}
                    <span className="text-brand-400">
                      {data.elevateBanner.titleAccent}
                    </span>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">
                    {data.elevateBanner.subtext}
                  </p>
                </div>

                <div className="w-full shrink-0 sm:w-auto">
                  <ButtonLink
                    href={data.elevateBanner.buttonHref}
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    {data.elevateBanner.buttonLabel}
                    <ArrowRight aria-hidden="true" />
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 12. FAQs (10 Questions, 5 Initial + Highlighted Show More) */}
      <FaqSection
        faqs={data.faqSection.faqs}
        headingLead={data.faqSection.headingLead}
        headingAccent={data.faqSection.headingAccent}
        tone="light"
        withSchema={true}
      />
    </>
  );
}
