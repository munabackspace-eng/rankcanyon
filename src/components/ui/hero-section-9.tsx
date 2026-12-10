"use client";

import { m, useReducedMotion, type Variants } from "framer-motion";
import Image from "next/image";
import type React from "react";
import { Container } from "@/components/layout/Container";
import { Button, ButtonLink, type ButtonProps } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export interface StatProps {
  value: string;
  label: string;
  icon: React.ReactNode;
}

export interface ActionProps {
  text: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ButtonProps["variant"];
  className?: string;
}

export interface HeroSectionProps {
  title: React.ReactNode;
  subtitle: string;
  actions: ActionProps[];
  stats?: StatProps[];
  /** Optional photo URLs; when omitted, renders the animated Amazon service SVG stage. */
  images?: string[];
  imageAlts?: [string, string, string];
  /** Optional brand wordmarks rendered along the bottom of the 100vh hero. */
  brands?: string[];
  className?: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardPopVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function AmazonServiceSvgStage() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <m.div
      className="relative mx-auto h-[430px] w-full max-w-[36rem] sm:h-[490px] lg:h-[510px] lg:max-w-none"
      variants={containerVariants}
      initial={false}
      animate="visible"
    >
      {/* Card 1 (Top-Center): Amazon PPC, DSP & TACoS */}
      <m.div
        variants={cardPopVariants}
        className="absolute top-0 left-1/2 z-10 w-[14.5rem] -translate-x-1/2 sm:w-[16.25rem] xl:w-[17rem]"
      >
        <m.div
          animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
          transition={{
            duration: 4.2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="overflow-hidden rounded-2xl border border-navy-950/10 bg-background shadow-[0_16px_38px_-12px_rgba(16,32,56,0.14)]"
        >
          <Image
            src="/images/hero/top-1.webp"
            alt="Amazon PPC, DSP and TACoS campaign performance showing 4.2x ROAS and +62% sales"
            width={1209}
            height={967}
            preload
            unoptimized
            className="block h-auto w-full"
          />
        </m.div>
      </m.div>

      {/* Card 2 (Middle-Right): #1 Bestseller Listing Optimization & CRO */}
      <m.div
        variants={cardPopVariants}
        className="absolute top-[40%] right-0 z-20 w-[13.75rem] sm:w-[15.5rem] xl:w-[16.25rem]"
      >
        <m.div
          animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
          transition={{
            duration: 4.6,
            delay: 0.35,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="overflow-hidden rounded-2xl border border-navy-950/10 bg-background shadow-[0_16px_38px_-12px_rgba(16,32,56,0.16)]"
        >
          <Image
            src="/images/hero/top-2.webp"
            alt="#1 Bestseller Amazon product listing showing +31% CVR lift and SQP Rank #1"
            width={1209}
            height={967}
            preload
            unoptimized
            className="block h-auto w-full"
          />
        </m.div>
      </m.div>

      {/* Card 3 (Bottom-Left): 1P/3P FBA Global Inventory Operations */}
      <m.div
        variants={cardPopVariants}
        className="absolute bottom-2 left-0 z-20 w-[13rem] sm:bottom-3 sm:w-[14.5rem] xl:w-[15.25rem]"
      >
        <m.div
          animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
          transition={{
            duration: 4.0,
            delay: 0.7,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="overflow-hidden rounded-2xl border border-navy-950/10 bg-background shadow-[0_16px_38px_-12px_rgba(16,32,56,0.14)]"
        >
          <Image
            src="/images/hero/top-3.webp"
            alt="1P/3P FBA global operations across US, EU, UK and CA with 99.6% in-stock IPI protection"
            width={1209}
            height={967}
            preload
            unoptimized
            className="block h-auto w-full"
          />
        </m.div>
      </m.div>
    </m.div>
  );
}

const HeroSection = ({
  title,
  subtitle,
  actions,
  stats,
  images,
  imageAlts = [
    "Brand founders reviewing packaging and marketplace analytics",
    "Consumer brand founder in product design studio",
    "Outdoor gear founder scaling category share on Amazon",
  ],
  brands,
  className,
}: HeroSectionProps) => {
  const hasPhotoCollage = Boolean(images && images.length >= 3);

  const hasBrands = Boolean(brands && brands.length > 0);

  return (
    <section
      className={cn(
        "relative isolate flex w-full flex-col overflow-x-clip bg-ice",
        hasBrands
          ? "min-h-dvh pt-[calc(var(--header-height)+1.5rem)] pb-12 sm:pt-[calc(var(--header-height)+2rem)] sm:pb-14 lg:pt-[calc(var(--header-height)+2.5rem)] lg:pb-16"
          : "justify-center pt-[calc(var(--header-height)+1.75rem)] pb-14 sm:pt-[calc(var(--header-height)+2.25rem)] sm:pb-16 lg:min-h-[88dvh] lg:pt-[var(--header-height)] lg:pb-12",
        className,
      )}
    >
      {/* Subtle luminous radial highlights across the ice-blue hero backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(52% 60% at 78% 46%, rgba(42,171,226,0.12) 0%, rgba(235,245,251,0) 72%), radial-gradient(45% 50% at 16% 22%, rgba(255,255,255,0.65) 0%, rgba(235,245,251,0) 70%)",
        }}
      />

      {hasBrands && (
        <div aria-hidden="true" className="max-h-4 flex-1 sm:max-h-6 lg:max-h-8" />
      )}

      <div className="py-2 sm:py-3">
        <Container className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16 2xl:gap-20">
          {/* Left Column: Wider Content Column (7/12 = ~58%) */}
          <m.div
            className="flex min-w-0 flex-col items-center text-center lg:col-span-7 lg:items-start lg:pr-4 lg:text-left xl:pr-6"
            variants={containerVariants}
            initial={false}
            animate="visible"
          >
            <m.h1
              className="text-4xl sm:text-5xl lg:text-[65px] w-full leading-[1.08] font-extrabold tracking-[-0.035em] text-pretty text-navy-950"
              variants={itemVariants}
            >
              {title}
            </m.h1>

            <m.p
              className="mt-7 max-w-2xl text-base leading-relaxed text-muted sm:mt-8 sm:text-lg lg:text-[1.15rem]"
              variants={itemVariants}
            >
              {subtitle}
            </m.p>

            <m.div
              className="mt-8 flex flex-wrap justify-center gap-4 sm:mt-9 lg:justify-start"
              variants={itemVariants}
            >
              {actions.map((action, index) =>
                action.href ? (
                  <ButtonLink
                    key={index}
                    href={action.href}
                    variant={action.variant}
                    size="lg"
                    className={action.className}
                  >
                    {action.text}
                  </ButtonLink>
                ) : (
                  <Button
                    key={index}
                    onClick={action.onClick}
                    variant={action.variant}
                    size="lg"
                    className={action.className}
                  >
                    {action.text}
                  </Button>
                ),
              )}
            </m.div>

            {stats && stats.length > 0 ? (
              <m.div
                className="mt-10 flex flex-wrap justify-center gap-8 sm:mt-12 sm:gap-10 lg:justify-start"
                variants={itemVariants}
              >
                {stats.map((stat, index) => (
                  <div key={index} className="flex items-center gap-3.5 text-left">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-brand-500/20 bg-ice text-brand-600">
                      {stat.icon}
                    </div>
                    <div>
                      <p className="font-display text-xl leading-tight font-extrabold text-navy-950">
                        {stat.value}
                      </p>
                      {stat.label ? (
                        <p className="text-xs font-medium text-muted sm:text-sm">
                          {stat.label}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ))}
              </m.div>
            ) : null}
          </m.div>

          {/* Right Column: Animated Amazon Service SVG Constellation (5/12 = ~42%) */}
          <div className="min-w-0 lg:col-span-5">
            {hasPhotoCollage && images ? (
              <m.div
                className="relative mx-auto h-[400px] w-full max-w-[34rem] sm:h-[470px] lg:max-w-none"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <div className="absolute top-0 left-1/2 z-10 h-48 w-48 -translate-x-1/2 rounded-2xl border border-navy-950/[0.06] bg-background p-2 shadow-premium sm:h-64 sm:w-64">
                  <div className="relative size-full overflow-hidden rounded-xl">
                    <Image
                      src={images[0]}
                      alt={imageAlts[0]}
                      fill
                      preload
                      sizes="(min-width: 640px) 256px, 192px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="absolute top-1/3 right-0 z-20 h-40 w-40 rounded-2xl border border-navy-950/[0.06] bg-background p-2 shadow-premium sm:h-56 sm:w-56">
                  <div className="relative size-full overflow-hidden rounded-xl">
                    <Image
                      src={images[1]}
                      alt={imageAlts[1]}
                      fill
                      loading="eager"
                      sizes="(min-width: 640px) 224px, 160px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 z-20 h-32 w-32 rounded-2xl border border-navy-950/[0.06] bg-background p-2 shadow-premium sm:h-48 sm:w-48">
                  <div className="relative size-full overflow-hidden rounded-xl">
                    <Image
                      src={images[2]}
                      alt={imageAlts[2]}
                      fill
                      loading="eager"
                      sizes="(min-width: 640px) 192px, 128px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </m.div>
            ) : (
              <AmazonServiceSvgStage />
            )}
          </div>
        </Container>
      </div>

      {/* Clean Transparent Bottom Brand Marquee */}
      {hasBrands && brands ? (
        <>
          <div aria-hidden="true" className="min-h-6 flex-1" />
          <div className="relative z-10 w-full overflow-hidden mask-fade-x py-2">
            <div className="flex w-max animate-marquee gap-14 pr-14 hover:[animation-play-state:paused]">
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  aria-hidden={copy === 1 ? true : undefined}
                  className="flex shrink-0 items-center gap-14"
                >
                  {brands.map((brand) => (
                    <li
                      key={brand}
                      className="font-display text-lg font-bold tracking-tight whitespace-nowrap text-navy-400 transition-colors hover:text-navy-950 sm:text-2xl"
                    >
                      {brand}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </>
      ) : null}
    </section>
  );
};

export default HeroSection;
