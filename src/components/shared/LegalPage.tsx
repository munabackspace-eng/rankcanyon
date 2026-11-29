import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { CONTACT } from "@/lib/constants";
import { cn, formatDate } from "@/lib/utils";

type LegalPageProps = {
  title: string;
  subtitle: string;
  path: string;
  updated: string;
  children: ReactNode;
};

const policyNav = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Security & Access", href: "/security" },
  { label: "Cookie Policy", href: "/cookies" },
] as const;

/** Shared editorial layout for legal, security, and policy pages. */
export function LegalPage({
  title,
  subtitle,
  path,
  updated,
  children,
}: LegalPageProps) {
  return (
    <>
      <section className="relative isolate overflow-x-clip bg-ice pt-[calc(var(--header-height)+2.5rem)] pb-14 sm:pt-[calc(var(--header-height)+3.25rem)] sm:pb-18">
        <Container>
          <div className="max-w-3xl">
            <h1 className="text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-navy-950 sm:text-5xl lg:text-[3.4rem]">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              {subtitle}
            </p>
            <p className="mt-4 font-display text-xs font-extrabold tracking-wider text-brand-700 uppercase">
              Last updated {formatDate(updated)}
            </p>
          </div>
        </Container>
        <BreadcrumbSchema items={[{ name: title, href: path }]} />
      </section>

      <section className="w-full bg-background py-16 text-foreground sm:py-24">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            {/* Sticky Left Policy Switcher */}
            <aside
              aria-label="Legal policies"
              className="space-y-6 lg:sticky lg:top-28 lg:col-span-4"
            >
              <nav className="rounded-3xl border border-navy-950/10 bg-surface/75 p-5">
                <p className="px-3 font-display text-xs font-extrabold tracking-wider text-navy-600 uppercase">
                  Policies &amp; Standards
                </p>
                <ul className="mt-3 space-y-1">
                  {policyNav.map((item) => {
                    const active = item.href === path;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={cn(
                            "block rounded-xl px-3.5 py-2.5 font-display text-sm font-bold transition-colors",
                            active
                              ? "bg-navy-950 text-white"
                              : "text-navy-800 hover:bg-ice hover:text-brand-700",
                          )}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="rounded-3xl border border-navy-950/10 bg-ice/60 p-6">
                <p className="font-display text-sm font-extrabold text-navy-950">
                  Questions about your data or account access?
                </p>
                <p className="mt-2 text-xs leading-relaxed text-navy-800">
                  Email our operations team directly at{" "}
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="font-bold text-brand-700 underline underline-offset-4 hover:text-navy-950"
                  >
                    {CONTACT.email}
                  </a>{" "}
                  and we&apos;ll reply within one business day.
                </p>
              </div>
            </aside>

            {/* Right Policy Document */}
            <div className="lg:col-span-8">
              <div className="max-w-prose space-y-5 text-base leading-[1.8] text-navy-800 sm:text-[17px] [&_h2]:pt-6 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-navy-950 [&_h2:first-child]:pt-0 [&_li]:leading-relaxed [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                {children}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
