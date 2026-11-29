"use client";

import { m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type SpotlightListItem = {
  number: string;
  title: string;
  description: string;
  icon: ReactNode;
  href?: string;
};

type InteractiveSpotlightListProps = {
  items: SpotlightListItem[];
  className?: string;
};

/**
 * Horizontal editorial rows with a fluid Framer Motion dark spotlight bar.
 * Replaces repetitive 3x2 / 4x2 icon-card matrices with a tactile, scannable layout.
 */
export function InteractiveSpotlightList({
  items,
  className,
}: InteractiveSpotlightListProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const layoutGroupId = useId();

  return (
    <ol
      className={cn(
        "mt-12 divide-y divide-navy-950/10 border-t border-b border-navy-950/10 sm:mt-14",
        className,
      )}
    >
      {items.map((item, idx) => {
        const isActive = idx === activeIdx;

        const innerContent = (
          <>
            {/* Sliding Dark Spotlight Pill */}
            {isActive && (
              <m.span
                layoutId={`spotlight-pill-${layoutGroupId}`}
                aria-hidden="true"
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 34 }
                }
                className="pointer-events-none absolute inset-x-0 inset-y-1 -z-10 rounded-2xl bg-[#111113] shadow-[0_20px_45px_-15px_rgba(18,41,64,0.34)] sm:rounded-3xl"
              />
            )}

            {/* Left Number + Icon + Title */}
            <div className="flex items-center gap-4 lg:col-span-5 lg:gap-5">
              <span
                className={cn(
                  "w-8 shrink-0 font-display text-base font-extrabold tracking-wider transition-colors duration-200 sm:text-lg",
                  isActive ? "text-brand-400" : "text-brand-600",
                )}
              >
                {item.number}
              </span>

              <span
                className={cn(
                  "inline-flex size-11 shrink-0 items-center justify-center rounded-2xl transition-colors duration-200",
                  isActive
                    ? "bg-brand-500 text-white shadow-[0_8px_20px_-4px_rgba(42,171,226,0.55)]"
                    : "border border-navy-950/10 bg-background text-brand-600",
                )}
              >
                {item.icon}
              </span>

              <h3
                className={cn(
                  "font-display text-lg leading-snug font-extrabold tracking-tight transition-colors duration-200 sm:text-xl",
                  isActive ? "text-white" : "text-navy-950",
                )}
              >
                {item.title}
              </h3>
            </div>

            {/* Middle Description */}
            <p
              className={cn(
                "pl-12 text-sm leading-relaxed transition-colors duration-200 sm:text-[15px] lg:col-span-6 lg:pl-0",
                isActive ? "text-white/82" : "text-navy-800/85",
              )}
            >
              {item.description}
            </p>

            {/* Right Action / Indicator */}
            <div className="hidden justify-end lg:col-span-1 lg:flex">
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex size-10 items-center justify-center rounded-full border transition-all duration-200",
                  isActive
                    ? "border-brand-500 bg-brand-500 text-white translate-x-0.5"
                    : "border-navy-950/14 bg-background text-navy-700",
                )}
              >
                {item.href ? (
                  <ArrowUpRight className="size-4.5 stroke-[2.5]" />
                ) : (
                  <Check className="size-4 stroke-[2.75]" />
                )}
              </span>
            </div>
          </>
        );

        const rowClassName =
          "group relative isolate grid w-full grid-cols-1 items-center gap-3 px-4 py-5 text-left transition-colors sm:px-7 sm:py-6 lg:grid-cols-12 lg:gap-8";

        return (
          <li
            key={item.number}
            onMouseEnter={() => setActiveIdx(idx)}
            onFocus={() => setActiveIdx(idx)}
            className="border-transparent"
          >
            {item.href ? (
              <Link href={item.href} className={rowClassName}>
                {innerContent}
              </Link>
            ) : (
              <div
                tabIndex={0}
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                className={cn(rowClassName, "cursor-pointer focus-visible:outline-none")}
              >
                {innerContent}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
