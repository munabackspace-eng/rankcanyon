import { Container } from "@/components/layout/Container";

/**
 * Skeleton matching the page hero + card grid layout. Used by
 * `loading.tsx` files so client navigations render an instant placeholder.
 */
export function PageSkeleton() {
  return (
    <div aria-busy="true" className="min-h-[85dvh] bg-background">
      <div className="bg-ice pt-[calc(var(--header-height)+2.5rem)] pb-20">
        <Container>
          <div role="status" className="max-w-3xl animate-pulse">
            <span className="sr-only">Loading…</span>
            <div className="h-12 w-full rounded-xl bg-white/80" />
            <div className="mt-3 h-12 w-2/3 rounded-xl bg-white/80" />
            <div className="mt-6 h-5 w-5/6 rounded-lg bg-white/70" />
            <div className="mt-8 flex gap-3.5">
              <div className="h-13 w-44 rounded-[7px] bg-brand-500/25" />
              <div className="h-13 w-36 rounded-[7px] bg-white/85" />
            </div>
          </div>
        </Container>
      </div>
      <Container className="grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <div key={i} className="h-56 animate-pulse rounded-3xl bg-surface" />
        ))}
      </Container>
    </div>
  );
}
