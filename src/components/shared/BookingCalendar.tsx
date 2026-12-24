"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const CALENDAR_ID = "E5QGjhZsdS6CSxyRQ2sW";
const IFRAME_ID = `${CALENDAR_ID}_1796701420063`;

const BRAND_LETTERS = [
  { char: "R", accent: true },
  { char: "a", accent: true },
  { char: "n", accent: true },
  { char: "k", accent: true },
  { char: "c", accent: false },
  { char: "a", accent: false },
  { char: "n", accent: false },
  { char: "y", accent: false },
  { char: "o", accent: false },
  { char: "n", accent: false },
] as const;

/**
 * LeadConnector "Discovery Call" booking calendar with an animated
 * RankCanyon wave-wordmark loader that stays visible until the calendar
 * widget actually renders and resizes the iframe.
 */
export function BookingCalendar() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isReady, setIsReady] = useState(false);
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    let revealTimer: number | null = null;

    const markReady = (delayMs = 350) => {
      if (revealTimer !== null) return;
      revealTimer = window.setTimeout(() => {
        setIsReady(true);
      }, delayMs);
    };

    // 1. LeadConnector's booking SPA posts height updates once the calendar UI renders.
    const handleMessage = (event: MessageEvent) => {
      if (
        typeof event.origin === "string" &&
        !event.origin.includes("leadconnectorhq.com") &&
        !event.origin.includes("msgsndr.com")
      ) {
        return;
      }

      const data = event.data;
      if (Array.isArray(data)) {
        const numericHeight = Number(data[1] ?? data[2] ?? 0);
        if (numericHeight >= 320) {
          markReady(450);
        }
      } else if (typeof data === "object" && data !== null) {
        const height = Number(
          (data as Record<string, unknown>).height ??
            (data as Record<string, unknown>).frameHeight ??
            0,
        );
        if (height >= 320) {
          markReady(450);
        }
      }
    };

    window.addEventListener("message", handleMessage);

    // 2. Also watch form_embed.js setting the iframe's inline style height.
    const iframe = iframeRef.current;
    let observer: MutationObserver | null = null;
    if (iframe) {
      observer = new MutationObserver(() => {
        const parsedHeight = Number.parseInt(iframe.style.height, 10);
        if (!Number.isNaN(parsedHeight) && parsedHeight >= 320) {
          markReady(450);
        }
      });
      observer.observe(iframe, { attributes: true, attributeFilter: ["style"] });
    }

    // 3. Safety fallback so the calendar is always revealed even if resize messages are blocked.
    const fallbackTimer = window.setTimeout(() => setIsReady(true), 9000);

    return () => {
      window.removeEventListener("message", handleMessage);
      observer?.disconnect();
      if (revealTimer !== null) window.clearTimeout(revealTimer);
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <div className="relative min-h-[540px] w-full sm:min-h-[640px]">
      <AnimatePresence>
        {!isReady && (
          <m.div
            key="calendar-loader"
            role="status"
            aria-live="polite"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl bg-background px-6 text-center"
          >
            <div
              className="flex items-center gap-2.5"
              aria-label="Loading RankCanyon booking calendar"
            >
              {/* RankCanyon rising mark */}
              <m.svg
                viewBox="0 0 36 28"
                fill="none"
                aria-hidden="true"
                className="h-7 w-9 shrink-0 sm:h-8 sm:w-10"
                animate={prefersReducedMotion ? undefined : { y: [0, -8, 0] }}
                transition={{
                  duration: 1.15,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              >
                <path
                  d="M3 22L12.5 13L18.5 18L32 5"
                  stroke="#232020"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M23 5H32V14"
                  stroke="#2AABE2"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </m.svg>

              {/* Animated Rankcanyon letters moving up & down in a smooth wave */}
              <span className="inline-flex items-baseline font-display text-3xl tracking-tight sm:text-4xl">
                {BRAND_LETTERS.map((item, idx) => (
                  <m.span
                    key={`${item.char}-${idx}`}
                    animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
                    transition={{
                      duration: 1.15,
                      delay: idx * 0.075,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                    className={cn(
                      "inline-block",
                      item.accent
                        ? "font-extrabold text-brand-500"
                        : "font-medium text-navy-950",
                    )}
                  >
                    {item.char}
                  </m.span>
                ))}
              </span>
            </div>

            <p className="mt-4 text-xs font-medium tracking-wide text-muted sm:text-sm">
              Loading available times…
            </p>
          </m.div>
        )}
      </AnimatePresence>

      <iframe
        ref={iframeRef}
        src={`https://api.leadconnectorhq.com/widget/booking/${CALENDAR_ID}`}
        id={IFRAME_ID}
        title="Book a Discovery Call with RankCanyon"
        allow="payment"
        scrolling="no"
        className={cn(
          "block min-h-[640px] w-full overflow-hidden border-0 transition-opacity duration-400",
          isReady ? "opacity-100" : "opacity-0",
        )}
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </div>
  );
}
