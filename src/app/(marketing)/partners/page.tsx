import { ArrowRight, Boxes, Handshake, Layers } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { Reveal } from "@/components/shared/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { CONTACT } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Agency & Ecosystem Partners — RankCanyon",
  description:
    "Partner with RankCanyon across 3PL fulfillment, DTC performance agencies, sourcing firms, and e-commerce software providers.",
  path: "/partners",
});

const partnerTracks = [
  {
    icon: Handshake,
    title: "DTC & Paid Social Agencies",
    description:
      "Running Meta, Google, or Shopify retention for consumer brands whose Amazon or TikTok Shop listings aren't converting your halo traffic? We co-manage the marketplace side without competing for your DTC retainer.",
  },
  {
    icon: Boxes,
    title: "3PL, Prep & Sourcing Firms",
    description:
      "Help your manufacturing and fulfillment clients launch compliant listings, avoid FBA/WFS inbound errors, and move inventory steadily after containers land.",
  },
  {
    icon: Layers,
    title: "SaaS, Brokers & Fractional CFOs",
    description:
      "Refer portfolio brands for pre-exit TACoS cleanup, catalog audits, or multi-marketplace expansion backed by clean margin reporting.",
  },
] as const;

const partnerBenefits = [
  {
    title: "Zero Channel Overlap Promises",
    description:
      "When a DTC, PR, or email agency brings us into an account, we sign non-compete scope boundaries so your core retainer stays protected.",
  },
  {
    title: "Free Pre-Referral Account Audits",
    description:
      "Want to add value for a client before making an introduction? Our senior leads will prepare a complimentary marketplace teardown you can share together.",
  },
  {
    title: "Revenue-Share or Reciprocal Referrals",
    description:
      "Choose straightforward referral commissions on active retainers or reciprocal introductions when our marketplace clients need 3PL, legal, or DTC support.",
  },
] as const;

export default function PartnersPage() {
  return (
    <>
      <section className="relative isolate overflow-x-clip bg-ice pt-[calc(var(--header-height)+2.5rem)] pb-16 sm:pt-[calc(var(--header-height)+3.25rem)] sm:pb-20">
        <Container>
          <div className="max-w-4xl">
            <h1 className="text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-pretty text-navy-950 sm:text-5xl lg:text-[3.6rem]">
              Partner With <span className="text-brand-500">Rank</span>Canyon
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-[1.125rem]">
              We team up with DTC agencies, 3PL operators, sourcing specialists, and
              advisors who want a reliable marketplace partner for their clients across
              Amazon, Walmart, and TikTok Shop.
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact?service=partnership" size="lg">
                Start a Partner Conversation
                <ArrowRight aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </Container>
        <BreadcrumbSchema items={[{ name: "Partners", href: "/partners" }]} />
      </section>

      <section
        aria-labelledby="partner-tracks-heading"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <h2
              id="partner-tracks-heading"
              className="text-3xl leading-[1.1] font-extrabold tracking-tight text-navy-950 sm:text-5xl lg:text-[3.1rem]"
            >
              Who We <span className="text-brand-500">Work Alongside</span>
            </h2>
          </Reveal>

          <ul className="mt-12 grid items-stretch gap-6 sm:mt-14 lg:grid-cols-3 lg:gap-7">
            {partnerTracks.map((track, idx) => {
              const Icon = track.icon;
              return (
                <li key={track.title} className="flex">
                  <Reveal delay={idx * 0.07} className="flex w-full">
                    <article className="flex w-full flex-col rounded-3xl border border-navy-950/10 bg-ice/55 p-7 sm:p-8">
                      <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-background text-brand-600 shadow-2xs">
                        <Icon aria-hidden="true" className="size-5.5" />
                      </span>
                      <h3 className="mt-5 font-display text-2xl font-extrabold text-navy-950">
                        {track.title}
                      </h3>
                      <p className="mt-3 text-sm leading-[1.75] text-navy-800/90 sm:text-[15.5px]">
                        {track.description}
                      </p>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section
        aria-labelledby="partner-how-heading"
        className="w-full bg-ice py-16 text-foreground sm:py-24"
      >
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <h2
                id="partner-how-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-navy-950 sm:text-4xl lg:text-[2.75rem]"
              >
                How Our Partnerships <span className="text-brand-500">Stay Simple</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Reach our partnership lead directly at{" "}
                <a
                  href={`mailto:${CONTACT.email}?subject=Partnership%20Inquiry`}
                  className="font-bold text-brand-700 underline underline-offset-4 hover:text-navy-950"
                >
                  {CONTACT.email}
                </a>
                .
              </p>
            </Reveal>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-navy-950/12 border-t border-navy-950/12">
                {partnerBenefits.map((item, idx) => (
                  <li key={item.title}>
                    <Reveal delay={idx * 0.05}>
                      <div className="flex items-start gap-5 py-6 sm:py-7">
                        <span className="font-display text-2xl leading-none font-extrabold text-brand-500 sm:text-3xl">
                          0{idx + 1}
                        </span>
                        <div>
                          <h3 className="font-display text-xl font-extrabold text-navy-950">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-navy-800/85 sm:text-[15.5px]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
