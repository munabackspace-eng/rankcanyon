import { cn } from "@/lib/utils";

type ServiceHeroMarqueeProps = {
  items: readonly string[];
  ariaLabel?: string;
  className?: string;
};

/**
 * Seamless horizontal text marquee placed directly beneath Hero CTA buttons
 * across all 6 service detail pages.
 */
export function ServiceHeroMarquee({
  items,
  ariaLabel = "Service highlights",
  className,
}: ServiceHeroMarqueeProps) {
  // Repeat short lists inside each half-track so each 50% loop segment always exceeds column width.
  const repeatCount = items.length <= 4 ? 3 : 2;
  const trackItems = Array.from({ length: repeatCount }, () => items).flat();

  return (
    <div
      className={cn(
        "relative mt-8 w-full max-w-2xl overflow-hidden mask-fade-x py-1.5",
        className,
      )}
    >
      {/* Screen-reader accessible static list (avoids reading duplicated marquee tracks) */}
      <ul aria-label={ariaLabel} className="sr-only">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div
        aria-hidden="true"
        className="flex w-max animate-marquee items-center gap-10 pr-10 [animation-duration:22s] hover:[animation-play-state:paused] sm:gap-12 sm:pr-12"
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-10 sm:gap-12"
          >
            {trackItems.map((item, idx) => (
              <span
                key={`${copy}-${idx}-${item}`}
                className="font-display text-sm font-bold tracking-tight whitespace-nowrap text-navy-700 sm:text-[15.5px]"
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
