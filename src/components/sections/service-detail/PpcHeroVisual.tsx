"use client";

import { m, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function PpcHeroStage() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div
      style={{ perspective: "1100px" }}
      className="relative mx-auto h-[410px] w-full max-w-[34rem] sm:h-[470px] lg:h-[495px] lg:max-w-none"
    >
      {/* Top-Center: Margin-Driven ROAS & ACoS Card (3D tilt-in from top) */}
      <div className="absolute top-0 left-1/2 z-10 w-[14.5rem] -translate-x-1/2 sm:w-[16.25rem] xl:w-[17rem]">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0.2, y: -32, rotateX: -28 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            opacity: { duration: 0.2, ease: "easeOut" },
            y: { duration: 0.95, ease: [0.16, 1, 0.3, 1] },
            rotateX: { duration: 1.05, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          <m.div
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: [-0.8, 0.8, -0.8], y: [0, -5, 0] }
            }
            transition={{
              duration: 5.2,
              delay: 1.1,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            style={{ backfaceVisibility: "hidden" }}
            className="overflow-hidden rounded-2xl border border-navy-950/10 bg-background shadow-[0_16px_38px_-12px_rgba(16,32,56,0.15)]"
          >
            <Image
              src="/images/marketplace-ppc-advertising-management/Marketplace PPC Management Built Around-1.webp"
              alt="Marketplace PPC margin, ROAS, and TACoS performance card"
              width={1209}
              height={967}
              preload
              unoptimized
              className="block h-auto w-full"
            />
          </m.div>
        </m.div>
      </div>

      {/* Middle-Right: Multi-Channel Ad Control (3D panel swing from center-left) */}
      <div className="absolute top-[40%] right-0 z-20 w-[13.75rem] sm:w-[15.5rem] xl:w-[16.25rem]">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0.2, x: -40, rotateY: -32 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{
            opacity: { duration: 0.2, delay: 0.08, ease: "easeOut" },
            x: { duration: 0.95, delay: 0.08, ease: [0.16, 1, 0.3, 1] },
            rotateY: { duration: 1.05, delay: 0.08, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          <m.div
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: [0.8, -0.8, 0.8], y: [0, 5, 0] }
            }
            transition={{
              duration: 5.6,
              delay: 1.3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            style={{ backfaceVisibility: "hidden" }}
            className="overflow-hidden rounded-2xl border border-navy-950/10 bg-background shadow-[0_16px_38px_-12px_rgba(16,32,56,0.16)]"
          >
            <Image
              src="/images/marketplace-ppc-advertising-management/Marketplace PPC Management Built Around-2.webp"
              alt="Weekly PPC bid operations across Amazon, Walmart, eBay, Etsy, and TikTok Shop"
              width={1209}
              height={967}
              preload
              unoptimized
              className="block h-auto w-full"
            />
          </m.div>
        </m.div>
      </div>

      {/* Bottom-Left: Ad Spend Accountability (3D panel swing from center-right) */}
      <div className="absolute bottom-2 left-0 z-20 w-[13rem] sm:bottom-3 sm:w-[14.5rem] xl:w-[15.25rem]">
        <m.div
          initial={prefersReducedMotion ? false : { opacity: 0.2, x: 40, rotateY: 32 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{
            opacity: { duration: 0.2, delay: 0.16, ease: "easeOut" },
            x: { duration: 0.95, delay: 0.16, ease: [0.16, 1, 0.3, 1] },
            rotateY: { duration: 1.05, delay: 0.16, ease: [0.16, 1, 0.3, 1] },
          }}
        >
          <m.div
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: [-0.7, 0.7, -0.7], y: [0, -4, 0] }
            }
            transition={{
              duration: 4.8,
              delay: 1.5,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            style={{ backfaceVisibility: "hidden" }}
            className="overflow-hidden rounded-2xl border border-navy-950/10 bg-background shadow-[0_16px_38px_-12px_rgba(16,32,56,0.14)]"
          >
            <Image
              src="/images/marketplace-ppc-advertising-management/Marketplace PPC Management Built Around-3.webp"
              alt="Ad format mix across Sponsored Products, Sponsored Brands Video, Sponsored Display, and DSP"
              width={1209}
              height={967}
              preload
              unoptimized
              className="block h-auto w-full"
            />
          </m.div>
        </m.div>
      </div>
    </div>
  );
}

const PPC_TABS = [
  {
    id: "acos",
    label: "Break-Even ACoS",
    value: "-32%",
    headline: "Wasted Ad Spend Cut Early",
    sub: "Bids & negatives tuned around each SKU's real margin",
    leftPill: "Bleed Paused",
    rightPill: "Margin Safe",
    bars: [86, 68, 51, 38],
  },
  {
    id: "roas",
    label: "Channel ROAS",
    value: "4.6x",
    headline: "Higher Return Across Ad Types",
    sub: "Sponsored Search, Video, Display & DSP tracked together",
    leftPill: "Intent Split",
    rightPill: "4.6x Blended",
    bars: [48, 64, 80, 94],
  },
  {
    id: "tacos",
    label: "TACoS & Organic",
    value: "8.9%",
    headline: "Paid Velocity Lifts Organic Rank",
    sub: "PPC and listing SEO aligned so paid clicks compound",
    leftPill: "Organic Share ↑",
    rightPill: "TACoS 8.9% ↓",
    bars: [76, 63, 52, 42],
  },
] as const;

const PPC_CONSOLE_AUTOPLAY_MS = 3800;

export function PpcInteractiveConsole() {
  const [idx, setIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const current = PPC_TABS[idx];

  useEffect(() => {
    if (PPC_TABS.length <= 1 || isPaused || prefersReducedMotion) return;

    const timerId = window.setInterval(() => {
      setIdx((cur) => (cur + 1) % PPC_TABS.length);
    }, PPC_CONSOLE_AUTOPLAY_MS);

    return () => window.clearInterval(timerId);
  }, [isPaused, prefersReducedMotion, interactionTick]);

  const handleSelect = (i: number) => {
    setIdx(i);
    setInteractionTick((t) => t + 1);
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="flex h-full flex-col justify-between rounded-2xl border border-navy-950/10 bg-background p-5 shadow-[0_18px_42px_-14px_rgba(16,32,56,0.14)] sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="PPC metrics">
          {PPC_TABS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={i === idx}
              onClick={() => handleSelect(i)}
              onMouseEnter={() => handleSelect(i)}
              className={cn(
                "cursor-pointer rounded-full px-3.5 py-1.5 font-display text-xs font-bold transition-all",
                i === idx
                  ? "bg-navy-950 text-white shadow-xs"
                  : "bg-surface text-navy-600 hover:bg-ice hover:text-brand-700",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="hidden rounded-full bg-ice px-3 py-1 font-display text-[11px] font-extrabold text-brand-700 sm:inline-block">
          Margin-Led PPC
        </span>
      </div>

      <svg
        viewBox="0 0 420 184"
        fill="none"
        shapeRendering="geometricPrecision"
        aria-label={current.headline}
        className="mt-4 h-auto w-full select-none"
      >
        <rect x="4" y="8" width="142" height="168" rx="14" fill="#111113" />
        <text x="75" y="36" textAnchor="middle" fill="#A3DBF2" fontSize="9.5" fontWeight="700" letterSpacing="0.05em">
          TARGET IMPACT
        </text>
        <text x="75" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="800">
          {current.value}
        </text>
        <rect x="22" y="134" width="106" height="24" rx="12" fill="#2AABE2" />
        <text x="75" y="149.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">
          Weekly Review
        </text>

        <rect
          x="158"
          y="8"
          width="258"
          height="168"
          rx="14"
          fill="#FFFFFF"
          stroke="#232020"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />
        <circle cx="176" cy="29" r="4.5" fill="#2AABE2" />
        <text x="187" y="33" fill="#232020" fontSize="11.5" fontWeight="800">
          {current.headline}
        </text>
        <text x="176" y="50" fill="#575555" fontSize="9.8" fontWeight="600">
          {current.sub}
        </text>

        {current.bars.map((val, i) => {
          const barX = 178 + i * 56;
          const barH = Math.round((val / 100) * 66);
          const barY = 134 - barH;
          return (
            <g key={i}>
              <rect x={barX} y="68" width="36" height="66" rx="7" fill="#EBF5FB" />
              <rect
                x={barX}
                y={barY}
                width="36"
                height={barH}
                rx="7"
                fill={i === 3 ? "#2AABE2" : i % 2 === 0 ? "#2674BC" : "#56B7E3"}
                className="transition-all duration-400 ease-out"
              />
              <text x={barX + 18} y={barY - 5} textAnchor="middle" fill="#232020" fontSize="9.5" fontWeight="800">
                W{i + 1}
              </text>
            </g>
          );
        })}

        <rect x="176" y="144" width="108" height="22" rx="11" fill="#F4F4F4" />
        <text x="230" y="158.5" textAnchor="middle" fill="#575555" fontSize="9.5" fontWeight="700">
          {current.leftPill}
        </text>
        <rect x="292" y="144" width="108" height="22" rx="11" fill="#2AABE2" />
        <text x="346" y="158.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800">
          {current.rightPill}
        </text>
      </svg>
    </div>
  );
}

export function PpcFlywheelDiagram() {
  return (
    <div className="rounded-2xl border border-navy-950/10 bg-ice/60 p-5 sm:p-7">
      <svg
        viewBox="0 0 440 280"
        fill="none"
        shapeRendering="geometricPrecision"
        aria-label="Break-even ACoS and paid-to-organic flywheel architecture"
        className="h-auto w-full select-none"
      >
        {/* Left input stack */}
        {[
          { y: 26, title: "Break-Even ACoS Floor", sub: "Calculated per SKU margin", accent: "#2AABE2" },
          { y: 108, title: "Winning Terms Scaled", sub: "Top-of-Search & exact bids", accent: "#2674BC" },
          { y: 190, title: "Bleed Terms Paused", sub: "Weekly negative pruning", accent: "#111113" },
        ].map((node) => (
          <g key={node.title}>
            <path
              d={`M 188 ${node.y + 32} C 216 ${node.y + 32}, 220 140, 246 140`}
              stroke={node.accent}
              strokeWidth="2.2"
              strokeOpacity="0.7"
            />
            <rect
              x="12"
              y={node.y}
              width="176"
              height="64"
              rx="13"
              fill="#FFFFFF"
              stroke="#232020"
              strokeOpacity="0.1"
            />
            <circle cx="30" cy={node.y + 24} r="5" fill={node.accent} />
            <text x="42" y={node.y + 27.5} fill="#232020" fontSize="11" fontWeight="800">
              {node.title}
            </text>
            <text x="30" y={node.y + 46} fill="#575555" fontSize="9.5" fontWeight="600">
              {node.sub}
            </text>
          </g>
        ))}

        {/* Center Flywheel Hub */}
        <circle cx="268" cy="140" r="28" fill="#FFFFFF" stroke="#2AABE2" strokeWidth="2" />
        <circle cx="268" cy="140" r="20" fill="#111113" />
        <text x="268" y="143.5" textAnchor="middle" fill="#2AABE2" fontSize="9.5" fontWeight="800">
          PPC+SEO
        </text>

        <line x1="296" y1="140" x2="314" y2="140" stroke="#2AABE2" strokeWidth="2.5" />

        {/* Right Compounding Outcome Card */}
        <rect x="314" y="42" width="114" height="196" rx="16" fill="#111113" />
        <text x="371" y="72" textAnchor="middle" fill="#A3DBF2" fontSize="9" fontWeight="800" letterSpacing="0.06em">
          COMPOUNDING
        </text>
        <rect x="328" y="88" width="86" height="40" rx="10" fill="#2AABE2" />
        <text x="371" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="700">
          ORGANIC RANK
        </text>
        <text x="371" y="120" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
          Climbs ↑
        </text>

        <rect x="328" y="138" width="86" height="40" rx="10" fill="#1C3F63" />
        <text x="371" y="156" textAnchor="middle" fill="#A3DBF2" fontSize="9" fontWeight="700">
          BLENDED TACOS
        </text>
        <text x="371" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">
          Drops ↓
        </text>

        <text x="371" y="210" textAnchor="middle" fill="#FFFFFF" fillOpacity="0.8" fontSize="9.5" fontWeight="700">
          Net Profit Grows
        </text>
      </svg>
    </div>
  );
}
