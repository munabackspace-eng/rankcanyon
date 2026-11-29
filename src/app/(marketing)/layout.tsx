/**
 * Layout for all public marketing pages.
 *
 * `dynamic = "force-static"` guarantees every marketing route is statically
 * prerendered and cached cleanly in the client router without reload flashes.
 */
export const dynamic = "force-static";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return (
    <main id="main-content" className="flex-1">
      {children}
    </main>
  );
}
