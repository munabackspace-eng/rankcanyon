"use client";

import { m, useReducedMotion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

const stageVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const cardPopVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ---------------------------------------------------------------------------
 * 1. PRODUCT CREATIVE HERO STAGE (7-Image Stack + Video/UGC + Platform Rules)
 * ------------------------------------------------------------------------- */
export function CreativeHeroStage() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div className="relative mx-auto h-[430px] w-full max-w-[36rem] sm:h-[490px] lg:h-[520px] lg:max-w-none">
      {/* Top-Center: 7-Image Listing Gallery Manager (studio spread upward from center) */}
      <div className="absolute top-0 left-1/2 z-10 w-[15.5rem] -translate-x-1/2 sm:w-[17.5rem] xl:w-[19rem]">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0.2, y: 64 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            opacity: { duration: 0.2, ease: "easeOut" },
            y: { type: "spring", stiffness: 110, damping: 16, delay: 0.04 },
          }}
        >
          <div className="overflow-hidden rounded-2xl border border-navy-950/10 bg-background shadow-[0_18px_42px_-12px_rgba(16,32,56,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-12px_rgba(42,171,226,0.28)]">
            <Image
              src="/images/product-photography-video-ugc-production/Product Images & Videos 1.webp"
              alt="7-image marketplace product listing set designed to win clicks and close sales"
              width={1209}
              height={967}
              preload
              unoptimized
              className="block h-auto w-full"
            />
          </div>
        </m.div>
      </div>

      {/* Middle-Right: Listing Video + 9:16 UGC Player (studio spread right from center) */}
      <div className="absolute top-[41%] right-0 z-20 w-[14.75rem] sm:w-[16.75rem] xl:w-[18rem]">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0.2, x: -72, y: -24 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{
            opacity: { duration: 0.2, delay: 0.1, ease: "easeOut" },
            x: { type: "spring", stiffness: 105, damping: 16, delay: 0.1 },
            y: { type: "spring", stiffness: 105, damping: 16, delay: 0.1 },
          }}
        >
          <div className="overflow-hidden rounded-2xl border border-navy-950/10 bg-background shadow-[0_18px_42px_-12px_rgba(16,32,56,0.18)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-12px_rgba(42,171,226,0.28)]">
            <Image
              src="/images/product-photography-video-ugc-production/Product Images & Videos 2.webp"
              alt="16:9 product listing video and 9:16 TikTok UGC production showcase"
              width={1209}
              height={967}
              preload
              unoptimized
              className="block h-auto w-full"
            />
          </div>
        </m.div>
      </div>

      {/* Bottom-Left: Platform Rules & Commercial Rights (studio spread left from center) */}
      <div className="absolute bottom-1 left-0 z-20 w-[13.5rem] sm:bottom-2 sm:w-[14.75rem] xl:w-[15.5rem]">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0.2, x: 72, y: -36 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{
            opacity: { duration: 0.2, delay: 0.18, ease: "easeOut" },
            x: { type: "spring", stiffness: 105, damping: 16, delay: 0.18 },
            y: { type: "spring", stiffness: 105, damping: 16, delay: 0.18 },
          }}
        >
          <div className="rounded-2xl border border-navy-950/10 bg-background p-3.5 shadow-[0_18px_42px_-12px_rgba(16,32,56,0.15)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-12px_rgba(42,171,226,0.25)]">
            <svg
              viewBox="0 0 228 180"
              fill="none"
              shapeRendering="geometricPrecision"
              textRendering="geometricPrecision"
              aria-hidden="true"
              className="size-full"
            >
            <text
              x="114"
              y="19"
              textAnchor="middle"
              fill="#232020"
              fontSize="10"
              fontWeight="800"
              letterSpacing="0.05em"
            >
              MARKETPLACE READY
            </text>
            <rect x="8" y="28" width="212" height="104" rx="12" fill="#F4F4F4" />
            {[
              { label: "Pure White Hero", status: "Pass", y: 39 },
              { label: "Mobile-Readable Copy", status: "Pass", y: 68 },
              { label: "3D & Studio Ready", status: "Pass", y: 97 },
            ].map((row) => (
              <g key={row.label}>
                <rect x="16" y={row.y} width="196" height="23" rx="7.5" fill="#FFFFFF" />
                <circle cx="28" cy={row.y + 11.5} r="4" fill="#2AABE2" />
                <text
                  x="38"
                  y={row.y + 15}
                  fill="#232020"
                  fontSize="9"
                  fontWeight="700"
                >
                  {row.label}
                </text>
                <rect x="166" y={row.y + 3} width="38" height="17" rx="8.5" fill="#EBF5FB" />
                <text
                  x="185"
                  y={row.y + 14.5}
                  textAnchor="middle"
                  fill="#1E609E"
                  fontSize="8.5"
                  fontWeight="800"
                >
                  {row.status}
                </text>
              </g>
            ))}

            <rect
              x="8"
              y="140"
              width="212"
              height="30"
              rx="10"
              fill="#EBF5FB"
              stroke="#2AABE2"
              strokeWidth="1.5"
            />
            <text
              x="114"
              y="159"
              textAnchor="middle"
              fill="#1E609E"
              fontSize="10"
              fontWeight="800"
            >
              Full Commercial Rights
            </text>
            </svg>
          </div>
        </m.div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * 2. SINGLE-FRAME CREATIVE SLIDE VIEWER (No cut-off side slivers — image68)
 * ------------------------------------------------------------------------- */
const CREATIVE_SLIDES = [
  {
    id: "infographic",
    tab: "Infographic Callouts",
    image:
      "/images/product-photography-video-ugc-production/Infographic Callouts.webp",
    alt: "Marketplace product infographic with mobile-readable feature callouts",
    badge: "Slot 03 · Feature Infographic",
    caption: "Short, mobile-readable callouts that answer buyer objections fast",
  },
  {
    id: "lifestyle",
    tab: "Lifestyle Scene",
    image: "/images/product-photography-video-ugc-production/Lifestyle Scene.webp",
    alt: "Product lifestyle photography showing real-world daily use",
    badge: "Slot 04 · Lifestyle Photography",
    caption: "Real-world context so shoppers picture the product in their own life",
  },
  {
    id: "video",
    tab: "Listing Video & UGC",
    image:
      "/images/product-photography-video-ugc-production/Listing Video & UGC.webp",
    alt: "Product demonstration and vertical UGC video frame",
    badge: "Video · 16:9 Gallery & 9:16 UGC",
    caption: "Scripted hooks, sound-off captions and creator cuts for ads & PDPs",
    isVideo: true,
  },
] as const;

export function CreativeSlideConsole() {
  const [idx, setIdx] = useState(0);
  const active = CREATIVE_SLIDES[idx];

  const prev = () =>
    setIdx((cur) => (cur - 1 + CREATIVE_SLIDES.length) % CREATIVE_SLIDES.length);
  const next = () => setIdx((cur) => (cur + 1) % CREATIVE_SLIDES.length);

  return (
    <div className="overflow-hidden rounded-3xl border border-navy-950/10 bg-background p-4 shadow-[0_20px_50px_-16px_rgba(16,32,56,0.15)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="flex flex-wrap gap-1.5"
          role="tablist"
          aria-label="Creative asset formats"
        >
          {CREATIVE_SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={i === idx}
              onClick={() => setIdx(i)}
              className={cn(
                "cursor-pointer rounded-full px-3.5 py-1.5 font-display text-xs font-bold transition-all",
                i === idx
                  ? "bg-navy-950 text-white shadow-xs"
                  : "bg-surface text-navy-600 hover:bg-ice hover:text-brand-700",
              )}
            >
              {slide.tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous creative example"
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-navy-950/12 bg-surface text-navy-950 transition-colors hover:bg-brand-500 hover:text-white"
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next creative example"
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-navy-950/12 bg-surface text-navy-950 transition-colors hover:bg-brand-500 hover:text-white"
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>

      {/* Full clean single-frame stage (zero cut-off adjacent slides) */}
      <div className="relative mt-4 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-navy-950/10 bg-surface">
        <Image
          src={active.image}
          alt={active.alt}
          fill
          sizes="(min-width: 1024px) 540px, 100vw"
          unoptimized
          className="object-cover transition-all duration-500"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
        />

        {"isVideo" in active && active.isVideo && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <span className="inline-flex size-14 items-center justify-center rounded-full bg-brand-500 text-white shadow-lg ring-8 ring-white/25">
              <Play className="ml-0.5 size-6 fill-white" />
            </span>
          </div>
        )}

        <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-black/75 px-3.5 py-2 text-white backdrop-blur-xs">
          <span className="font-display text-xs font-extrabold text-brand-400">
            {active.badge}
          </span>
          <span className="text-[11px] text-white/85 sm:text-xs">
            {active.caption}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * 3. INTERACTIVE 7-IMAGE LISTING STACK EXPLORER
 * ------------------------------------------------------------------------- */
type StackSlot = {
  readonly slot: string;
  readonly title: string;
  readonly description: string;
  readonly tag: string;
};

export function SevenImageInteractiveStack({
  slots,
}: {
  slots: readonly StackSlot[];
}) {
  const [activeSlot, setActiveSlot] = useState(0);
  const current = slots[activeSlot];

  return (
    <div className="mt-12 grid items-start gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
      {/* Left Sticky Visual Preview of Selected Gallery Slot */}
      <div className="lg:sticky lg:top-28 lg:col-span-5">
        <div className="rounded-3xl border border-navy-950/12 bg-background p-6 shadow-[0_20px_50px_-18px_rgba(18,41,64,0.14)] sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-ice px-3.5 py-1 font-display text-xs font-extrabold text-brand-700">
              IMAGE {current.slot} OF 07
            </span>
            <span className="font-display text-xs font-extrabold tracking-wider text-navy-600 uppercase">
              {current.tag}
            </span>
          </div>

          <svg
            viewBox="0 0 320 230"
            fill="none"
            aria-label={`Gallery slot ${current.slot}: ${current.title}`}
            className="mt-5 h-auto w-full rounded-2xl bg-surface p-3"
          >
            <rect x="8" y="8" width="304" height="214" rx="14" fill="#FFFFFF" />
            {activeSlot === 0 && (
              <>
                <circle cx="160" cy="108" r="56" fill="#EBF5FB" />
                <rect x="136" y="66" width="48" height="84" rx="12" fill="#2AABE2" />
                <rect x="146" y="54" width="28" height="12" rx="4" fill="#111113" />
                <text x="160" y="194" textAnchor="middle" fill="#232020" fontSize="11" fontWeight="800">
                  Pure White RGB(255,255,255) · 85%+ Frame Fill
                </text>
              </>
            )}
            {activeSlot === 1 && (
              <>
                <rect x="24" y="24" width="272" height="44" rx="10" fill="#111113" />
                <text x="160" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
                  #1 Core Reason to Buy Headline
                </text>
                <rect x="24" y="80" width="272" height="124" rx="12" fill="#EBF5FB" />
                <circle cx="96" cy="142" r="34" fill="#2AABE2" />
                <rect x="148" y="118" width="124" height="14" rx="7" fill="#232020" />
                <rect x="148" y="142" width="96" height="10" rx="5" fill="#2674BC" />
                <rect x="148" y="160" width="110" height="10" rx="5" fill="#56B7E3" />
              </>
            )}
            {activeSlot === 2 && (
              <>
                {[0, 1, 2, 3].map((k) => {
                  const x = k % 2 === 0 ? 24 : 166;
                  const y = k < 2 ? 26 : 118;
                  return (
                    <g key={k}>
                      <rect x={x} y={y} width="130" height="80" rx="11" fill="#F4F4F4" />
                      <circle cx={x + 22} cy={y + 26} r="9" fill="#2AABE2" />
                      <rect x={x + 38} y={y + 20} width="74" height="8" rx="4" fill="#232020" />
                      <rect x={x + 22} y={y + 46} width="92" height="7" rx="3.5" fill="#232020" fillOpacity="0.35" />
                      <rect x={x + 22} y={y + 60} width="70" height="7" rx="3.5" fill="#2AABE2" />
                    </g>
                  );
                })}
              </>
            )}
            {activeSlot === 3 && (
              <>
                <rect x="24" y="24" width="272" height="182" rx="14" fill="#EBF5FB" />
                <circle cx="242" cy="62" r="22" fill="#2AABE2" fillOpacity="0.25" />
                <path d="M24 176 L108 118 L178 158 L236 112 L296 168 L296 206 L24 206 Z" fill="#56B7E3" fillOpacity="0.35" />
                <rect x="40" y="156" width="164" height="32" rx="16" fill="#111113" />
                <text x="122" y="176" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">
                  Real-Life Context &amp; Use
                </text>
              </>
            )}
            {activeSlot === 4 && (
              <>
                <rect x="92" y="42" width="136" height="132" rx="14" fill="#EBF5FB" stroke="#2AABE2" strokeWidth="2" />
                <line x1="70" y1="42" x2="70" y2="174" stroke="#111113" strokeWidth="2" strokeDasharray="4 3" />
                <text x="44" y="112" textAnchor="middle" fill="#232020" fontSize="10.5" fontWeight="800">
                  8.4 in
                </text>
                <line x1="92" y1="194" x2="228" y2="194" stroke="#111113" strokeWidth="2" strokeDasharray="4 3" />
                <text x="160" y="212" textAnchor="middle" fill="#232020" fontSize="10.5" fontWeight="800">
                  4.2 in · Exact Scale
                </text>
              </>
            )}
            {activeSlot === 5 && (
              <>
                <rect x="24" y="28" width="130" height="174" rx="12" fill="#EBF5FB" stroke="#2AABE2" strokeWidth="1.75" />
                <text x="89" y="52" textAnchor="middle" fill="#1E609E" fontSize="10.5" fontWeight="800">
                  YOUR PRODUCT
                </text>
                {[78, 108, 138, 168].map((y) => (
                  <g key={y}>
                    <circle cx="52" cy={y} r="7" fill="#2AABE2" />
                    <rect x="68" y={y - 4} width="68" height="8" rx="4" fill="#232020" />
                  </g>
                ))}
                <rect x="166" y="28" width="130" height="174" rx="12" fill="#F4F4F4" />
                <text x="231" y="52" textAnchor="middle" fill="#575555" fontSize="10.5" fontWeight="800">
                  GENERIC OPTION
                </text>
                {[78, 108, 138, 168].map((y) => (
                  <g key={y}>
                    <circle cx="194" cy={y} r="7" fill="#232020" fillOpacity="0.18" />
                    <rect x="210" y={y - 4} width="68" height="8" rx="4" fill="#232020" fillOpacity="0.25" />
                  </g>
                ))}
              </>
            )}
            {activeSlot === 6 && (
              <>
                <rect x="24" y="28" width="272" height="174" rx="14" fill="#111113" />
                <circle cx="160" cy="88" r="28" fill="#2AABE2" />
                <path d="M149 88L156.5 95.5L172 80" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                <text x="160" y="142" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="800">
                  Quality · Materials · Brand Guarantee
                </text>
                <text x="160" y="164" textAnchor="middle" fill="#A3DBF2" fontSize="10" fontWeight="700">
                  Closes Hesitation Before Add to Cart
                </text>
              </>
            )}
          </svg>

          <h3 className="mt-5 font-display text-2xl font-extrabold text-navy-950">
            {current.slot}. {current.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {current.description}
          </p>

          {/* 7 Mini Thumbnail Dots */}
          <div className="mt-5 grid grid-cols-7 gap-1.5">
            {slots.map((s, idx) => (
              <button
                key={s.slot}
                type="button"
                onClick={() => setActiveSlot(idx)}
                aria-label={`Select image ${s.slot}: ${s.title}`}
                className={cn(
                  "h-2 cursor-pointer rounded-full transition-all",
                  idx === activeSlot
                    ? "bg-brand-500"
                    : "bg-navy-950/14 hover:bg-brand-300",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right Interactive 7-Row Selector */}
      <ol className="divide-y divide-navy-950/12 border-t border-b border-navy-950/12 lg:col-span-7">
        {slots.map((item, idx) => {
          const isSelected = idx === activeSlot;
          return (
            <li key={item.slot}>
              <button
                type="button"
                onClick={() => setActiveSlot(idx)}
                onMouseEnter={() => setActiveSlot(idx)}
                className={cn(
                  "group flex w-full cursor-pointer items-start gap-4 px-3 py-5 text-left transition-colors sm:gap-6 sm:px-5 sm:py-5.5",
                  isSelected ? "bg-background shadow-2xs" : "hover:bg-background/55",
                )}
              >
                <span
                  className={cn(
                    "font-display text-2xl leading-none font-extrabold transition-colors sm:text-3xl",
                    isSelected
                      ? "text-brand-500"
                      : "text-navy-950/35 group-hover:text-brand-500",
                  )}
                >
                  {item.slot}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-lg font-extrabold text-navy-950 sm:text-xl">
                      {item.title}
                    </span>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 font-display text-[11px] font-extrabold transition-colors",
                        isSelected
                          ? "bg-brand-500 text-white"
                          : "bg-background text-brand-700",
                      )}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-navy-800/85">
                    {item.description}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * 4. A+ CONTENT & BRAND STORE HERO STAGE (Overlapping Browser Windows — image80)
 * ------------------------------------------------------------------------- */
export function APlusHeroStage() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <m.div
      className="relative mx-auto h-[420px] w-full max-w-[34rem] sm:h-[480px] lg:h-[505px] lg:max-w-none"
      variants={stageVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Back-Right Tall Browser Window: Multi-Page Brand Storefront */}
      <m.div
        variants={cardPopVariants}
        className="absolute top-0 right-0 z-10 w-[62%] overflow-hidden rounded-2xl border border-navy-950/12 bg-background shadow-[0_22px_50px_-14px_rgba(16,32,56,0.2)] sm:w-[60%]"
      >
        <div className="flex items-center justify-between border-b border-navy-950/10 bg-surface px-3 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-navy-950/25" />
            <span className="size-2.5 rounded-full bg-brand-400" />
            <span className="size-2.5 rounded-full bg-brand-500" />
          </div>
          <span className="font-display text-[10px] font-extrabold tracking-wider text-navy-700 uppercase">
            Amazon Brand Store
          </span>
        </div>
        <div className="relative h-[320px] w-full overflow-hidden sm:h-[375px]">
          <Image
            src="/images/storefronts/lumora.jpg"
            alt="Custom multi-page Amazon Brand Storefront design"
            width={768}
            height={1260}
            sizes="(min-width: 1024px) 320px, 60vw"
            className="h-auto w-full object-cover object-top"
          />
        </div>
      </m.div>

      {/* Front-Left Browser Window: Full Premium A+ Stack */}
      <m.div
        variants={cardPopVariants}
        className="absolute bottom-2 left-0 z-20 w-[60%] overflow-hidden rounded-2xl border-2 border-navy-950/12 bg-background shadow-[0_26px_60px_-14px_rgba(16,32,56,0.26)] sm:w-[58%]"
      >
        <m.div
          animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
          transition={{
            duration: 4.5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <div className="flex items-center justify-between border-b border-navy-950/10 bg-black px-3 py-2 text-white">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-white/35" />
              <span className="size-2 rounded-full bg-brand-400" />
              <span className="size-2 rounded-full bg-brand-500" />
            </div>
            <span className="font-display text-[10px] font-extrabold tracking-wider text-brand-400 uppercase">
              Premium A+ Modules
            </span>
          </div>
          <div className="relative h-[265px] w-full overflow-hidden sm:h-[305px]">
            <Image
              src="/images/transformation/owkar-aplus.jpg"
              alt="Custom Amazon Premium A+ Content module stack"
              width={415}
              height={1024}
              sizes="(min-width: 1024px) 300px, 58vw"
              className="h-auto w-full object-cover object-top"
            />
          </div>
        </m.div>
      </m.div>

      {/* Floating Conversion Lift Pill */}
      <m.div
        variants={cardPopVariants}
        className="absolute right-2 bottom-4 z-30 rounded-2xl border border-white/12 bg-black px-4 py-3 text-white shadow-xl sm:px-5 sm:py-3.5"
      >
        <p className="font-display text-lg leading-none font-extrabold text-brand-400 sm:text-xl">
          Up to +20%
        </p>
        <p className="mt-1 text-[11px] font-semibold text-white/85">
          Premium A+ sales lift
        </p>
      </m.div>
    </m.div>
  );
}
