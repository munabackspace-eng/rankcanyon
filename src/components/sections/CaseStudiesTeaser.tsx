"use client";

import { AnimatePresence, m, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import type { CaseStudy } from "@/types";

type CaseStudiesTeaserProps = {
  items?: CaseStudy[];
};

type StatDirection = "up" | "down";

type FeaturedStat = {
  label: string;
  trend?: StatDirection;
  /** Animated count-up number with optional prefix/suffix (e.g. +63%, $300K+). */
  value?: number;
  prefix?: string;
  suffix?: string;
  /** Static display text for non-numeric stats (e.g. 66% → 27%). */
  text?: string;
};

type FeaturedCaseSlide = {
  slug: string;
  shortBrand: string;
  bannerQuote: string;
  statPrimary: FeaturedStat;
  statSecondary: FeaturedStat;
  fullQuote: string;
  productImage: string;
  productWidth: number;
  productHeight: number;
  productAlt: string;
  productClassName: string;
  mobileProductClassName: string;
};

const featuredSlides: FeaturedCaseSlide[] = [
  {
    slug: "beauty-omnichannel-expansion",
    shortBrand: "OWKAR",
    bannerQuote:
      "“Sales are growing, and we’re seeing better control over our advertising costs.”",
    statPrimary: {
      prefix: "+",
      value: 63,
      suffix: "%",
      label: "Increase in Total Revenue",
      trend: "up",
    },
    statSecondary: { text: "66% → 27%", label: "ACoS Improvement", trend: "down" },
    fullQuote:
      "“RankCanyon helped us restructure our advertising campaigns and improve our product visibility. By focusing on relevant search terms and optimizing our campaigns, we’ve been able to grow sales while making our advertising more efficient.”",
    productImage: "/images/case-studies/owkar.webp",
    productWidth: 1000,
    productHeight: 1000,
    productAlt: "OWKAR marketplace growth product showcase",
    productClassName: "w-[15rem] translate-x-6 translate-y-16 -rotate-[70deg] xl:w-[16.5rem]",
    mobileProductClassName: "w-[9.5rem] -rotate-[70deg] sm:w-[10.5rem]",
  },
  {
    slug: "kitchenware-tacos-turnaround",
    shortBrand: "SPRING STEP",
    bannerQuote:
      "“RankCanyon understands our business and has helped us make smarter decisions.”",
    statPrimary: {
      prefix: "+",
      value: 32,
      suffix: "%",
      label: "Increase in Net Profit",
      trend: "up",
    },
    statSecondary: {
      prefix: "+",
      value: 18,
      suffix: " pts",
      label: "Organic Sales Share",
      trend: "up",
    },
    fullQuote:
      "“Working with RankCanyon has been a valuable experience for our brand. Their team is proactive, data-driven, and focused on what truly matters to our business. We appreciate their consistent support, clear communication, and commitment.”",
    productImage: "/images/case-studies/spring-step.webp",
    productWidth: 1000,
    productHeight: 1000,
    productAlt: "Spring Step marketplace growth product showcase",
    productClassName: "w-[15rem] translate-x-10 translate-y-12 -rotate-[8deg] xl:w-[16.5rem]",
    mobileProductClassName: "w-[9.5rem] -rotate-[8deg] sm:w-[10.5rem]",
  },
  {
    slug: "sleep-conversion-lift",
    shortBrand: "PROHEALTH",
    bannerQuote:
      "“Our brand is getting noticed by the right customers, and our listings are converting better than ever.”",
    statPrimary: {
      prefix: "+",
      value: 316,
      suffix: "%",
      label: "Click-Through Rate (CTR)",
      trend: "up",
    },
    statSecondary: {
      prefix: "+",
      value: 71,
      suffix: "%",
      label: "Conversion Rate (CVR)",
      trend: "up",
    },
    fullQuote:
      "“RankCanyon helped us improve the way our products are presented to customers. Their content optimization strategy made our listings more engaging and relevant, helping us improve click-through and conversion rates. Their attention to detail has made a meaningful difference to our brand’s growth.”",
    productImage: "/images/case-studies/prohealth.webp",
    productWidth: 1000,
    productHeight: 1000,
    productAlt: "ProHealth health product showcase",
    productClassName: "w-[15rem] -rotate-[4deg] xl:w-[16.5rem]",
    mobileProductClassName: "w-[9.5rem] -rotate-[4deg] sm:w-[10.5rem]",
  },
  {
    slug: "outdoor-category-leadership",
    shortBrand: "TEC TEC TEC",
    bannerQuote:
      "“RankCanyon helped us turn our top products into category leaders and build a stronger foundation for growth.”",
    statPrimary: {
      value: 3,
      suffix: " Products",
      label: "Ranked Among Top 3 Best Sellers",
    },
    statSecondary: {
      prefix: "$",
      value: 300,
      suffix: "K+",
      label: "Monthly Revenue from Top Products",
      trend: "up",
    },
    fullQuote:
      "“RankCanyon has helped us strengthen our product visibility, improve performance, and position three of our products among the top best sellers in their categories. These products now generate over $300K in monthly revenue, while our other products continue to maintain strong conversion rates.”",
    productImage: "/images/case-studies/tec-tec-tec.webp",
    productWidth: 1000,
    productHeight: 1000,
    productAlt: "Tec Tec Tec top-selling product showcase",
    productClassName: "w-[15rem] -rotate-[6deg] xl:w-[16.5rem]",
    mobileProductClassName: "w-[9.5rem] -rotate-[6deg] sm:w-[10.5rem]",
  },
];

function BrandLogoMark({ label }: { label: string }) {
  return (
    <div className="inline-flex items-start font-display text-navy-950">
      <span className="text-[1.65rem] leading-none font-extrabold tracking-tight uppercase sm:text-[1.9rem]">
        {label}
      </span>
      <span className="ml-0.5 font-sans text-[10px] leading-none font-bold text-navy-950/60">
        ®
      </span>
    </div>
  );
}

function StatTrendArrow({ direction }: { direction: StatDirection }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="ml-0.5 inline-block size-3.5 -translate-y-0.5 text-brand-500 sm:ml-1 sm:size-[1.3rem] sm:-translate-y-1.5"
    >
      <path
        d={
          direction === "down"
            ? "M10 3.5V16.5M10 16.5L4.75 11.25M10 16.5L15.25 11.25"
            : "M10 16.5V3.5M10 3.5L4.75 8.75M10 3.5L15.25 8.75"
        }
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AnimatedStatNumber({
  target,
  active,
  reducedMotion,
}: {
  target: number;
  active: boolean;
  reducedMotion: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (!active) return;

    let rafId = 0;
    const durationMs = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (reducedMotion) {
        setDisplayValue(target);
        return;
      }
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, active, reducedMotion]);

  return <>{reducedMotion ? target : displayValue}</>;
}

function FeaturedStatItem({
  stat,
  statKey,
  active,
  reducedMotion,
}: {
  stat: FeaturedStat;
  statKey: string;
  active: boolean;
  reducedMotion: boolean;
}) {
  const displayLength =
    stat.text?.length ??
    `${stat.prefix ?? ""}${stat.value ?? ""}${stat.suffix ?? ""}`.length;
  const isLong = displayLength > 6;

  return (
    <div className="min-w-0">
      <dd
        className={cn(
          "font-display leading-none font-extrabold tracking-tight whitespace-nowrap text-navy-950 tabular-nums",
          isLong
            ? "text-[1.25rem] min-[400px]:text-[1.45rem] sm:text-[2.1rem]"
            : "text-[1.75rem] min-[400px]:text-[2rem] sm:text-[2.85rem]",
        )}
      >
        {stat.text ?? (
          <>
            {stat.prefix}
            <AnimatedStatNumber
              key={statKey}
              target={stat.value ?? 0}
              active={active}
              reducedMotion={reducedMotion}
            />
            {stat.suffix}
          </>
        )}
        {stat.trend && <StatTrendArrow direction={stat.trend} />}
      </dd>
      <dt className="mt-2 font-sans text-xs font-semibold text-muted sm:text-[13px]">
        {stat.label}
      </dt>
    </div>
  );
}

const CASE_STUDY_AUTOPLAY_MS = 5000;

export function CaseStudiesTeaser(_props?: CaseStudiesTeaserProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isPaused, setIsPaused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const slide = featuredSlides[index] ?? featuredSlides[0];

  useEffect(() => {
    if (featuredSlides.length <= 1 || isPaused || prefersReducedMotion) return;

    const timerId = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % featuredSlides.length);
    }, CASE_STUDY_AUTOPLAY_MS);

    return () => window.clearInterval(timerId);
  }, [isPaused, prefersReducedMotion, interactionTick]);

  const goPrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + featuredSlides.length) % featuredSlides.length);
    setInteractionTick((prev) => prev + 1);
  };

  const goNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % featuredSlides.length);
    setInteractionTick((prev) => prev + 1);
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Featured client case studies"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative z-10 overflow-x-clip bg-background pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-8 xl:pt-6"
    >
      <Container>
        <div className="relative">
          {/* Rounded charcoal banner matching the navbar surface */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[34rem] overflow-hidden rounded-2xl border border-white/12 bg-[#4d4d4f] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] sm:h-[33rem] sm:rounded-[1.45rem] lg:h-[29.5rem]"
          />

          {/* Foreground 2-column composition */}
          <div className="relative z-10 lg:grid lg:grid-cols-12 lg:items-start">
            {/* Left column: Eyebrow + 3-line Quote + Bottom-left straddling product cutout */}
            <div className="px-6 pt-7 sm:px-12 sm:pt-12 lg:col-span-6 lg:pt-[3.75rem] lg:pr-6 lg:pl-16 xl:pl-20">
              <div className="lg:max-w-[28rem]">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-medium tracking-[0.06em] text-white/85 uppercase sm:text-xs">
                    FEATURED CASE STUDY /{" "}
                    <span className="font-extrabold text-brand-400">
                      {slide.shortBrand}
                    </span>
                  </p>

                  {/* Mobile/tablet Prev & Next buttons (< lg) */}
                  <div className="flex shrink-0 items-center gap-2 lg:hidden">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous case study"
                      className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-black/30 text-white shadow-md transition-all duration-200 hover:border-brand-500 hover:bg-brand-500 active:scale-95 sm:size-10"
                    >
                      <ArrowLeft className="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next case study"
                      className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-black/30 text-white shadow-md transition-all duration-200 hover:border-brand-500 hover:bg-brand-500 active:scale-95 sm:size-10"
                    >
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={slide.slug}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 12 * direction }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, y: -10 * direction }
                    }
                    transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h2 className="mt-3.5 text-[1.45rem] leading-[1.22] font-bold tracking-[-0.02em] text-white sm:mt-3 sm:text-[1.95rem] lg:text-[2.05rem]">
                      {slide.bannerQuote}
                    </h2>
                  </m.div>
                </AnimatePresence>
              </div>

              {/* Mobile/tablet floating product cutout inside banner (< lg) */}
              <div className="my-6 flex h-44 items-center justify-center lg:hidden">
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={slide.slug}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, scale: 0.9, y: 14 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, scale: 0.92, y: -10 }
                    }
                    transition={{ duration: 0.25 }}
                    className="pointer-events-none select-none"
                  >
                    <Image
                      src={slide.productImage}
                      alt={slide.productAlt}
                      width={slide.productWidth}
                      height={slide.productHeight}
                      sizes="290px"
                      className={cn(
                        "h-auto object-contain drop-shadow-[0_22px_22px_rgba(11,24,42,0.34)]",
                        slide.mobileProductClassName,
                      )}
                    />
                  </m.div>
                </AnimatePresence>
              </div>

              {/* Desktop floating angled product cutout straddling bottom-left edge of banner */}
              <div className="mt-3 -ml-8 hidden h-[16rem] items-center justify-start lg:flex xl:-ml-12">
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={slide.slug}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, scale: 0.88, y: 24, rotate: -5 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, scale: 0.9, y: -16, rotate: 4 }
                    }
                    transition={{ type: "spring", stiffness: 250, damping: 22 }}
                    className="pointer-events-none select-none"
                  >
                    <m.div
                      animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : {
                              duration: 4.4,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "easeInOut",
                            }
                      }
                    >
                      <Image
                        src={slide.productImage}
                        alt={slide.productAlt}
                        width={slide.productWidth}
                        height={slide.productHeight}
                        sizes="(min-width: 1024px) 410px, 280px"
                        className={cn(
                          "h-auto object-contain drop-shadow-[0_26px_22px_rgba(12,26,44,0.28)]",
                          slide.productClassName,
                        )}
                      />
                    </m.div>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right column: Desktop Prev/Next buttons + Overlapping white case study card */}
            <div className="px-4 sm:px-10 lg:col-span-6 lg:pt-7 lg:pr-16 lg:pl-4 xl:pr-20">
              {/* Desktop Prev / Next circular controls aligned with card right edge */}
              <div className="hidden items-center justify-end gap-3.5 lg:flex">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous case study"
                  className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-black/30 text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-500 active:scale-95"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next case study"
                  className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/18 bg-black/30 text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500 hover:bg-brand-500 active:scale-95"
                >
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>

              {/* White overlapping card */}
              <div className="mx-auto max-w-[32rem] overflow-hidden rounded-[1.75rem] border-2 border-[#111113] bg-background p-5 shadow-[7px_8px_0_0_#111113] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[9px_10px_0_0_#111113] sm:p-9 lg:mt-5 lg:mr-0 lg:ml-auto lg:p-10">
                <AnimatePresence mode="wait" initial={false}>
                  <m.div
                    key={slide.slug}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: 16 * direction }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, x: -16 * direction }
                    }
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Geometric brand wordmark */}
                    <BrandLogoMark label={slide.shortBrand} />

                    {/* Animated count-up KPI row */}
                    <dl className="mt-6 grid grid-cols-2 items-start gap-3.5 sm:gap-8">
                      <FeaturedStatItem
                        stat={slide.statPrimary}
                        statKey={`${slide.slug}-primary`}
                        active={isInView}
                        reducedMotion={prefersReducedMotion}
                      />
                      <FeaturedStatItem
                        stat={slide.statSecondary}
                        statKey={`${slide.slug}-secondary`}
                        active={isInView}
                        reducedMotion={prefersReducedMotion}
                      />
                    </dl>

                    <hr className="my-6 border-navy-950/[0.07]" />

                    {/* Client testimonial paragraph */}
                    <blockquote className="text-sm leading-[1.72] text-muted sm:text-[15px]">
                      {slide.fullQuote}
                    </blockquote>

                    {/* Full-width solid #2AABE2 CTA button */}
                    <Link
                      href={`/case-studies#${slide.slug}`}
                      className="mt-7 flex h-12 w-full items-center justify-center rounded-[7px] bg-brand-500 px-6 font-display text-sm font-extrabold tracking-tight text-white shadow-[0_10px_24px_-6px_rgba(42,171,226,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-600 sm:text-base"
                    >
                      Read the Case Study
                    </Link>
                  </m.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
