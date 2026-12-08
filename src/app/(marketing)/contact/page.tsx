import { Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { BookingCalendar } from "@/components/shared/BookingCalendar";
import { ContactForm } from "@/components/shared/ContactForm";
import { Reveal } from "@/components/shared/Reveal";
import { CONTACT } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact RankCanyon — Request a Free Marketplace Audit",
  description:
    "Talk directly with RankCanyon's marketplace specialists. Request a free, no-obligation audit of your Amazon, Walmart, Shopify or TikTok Shop account — response within one business day.",
  path: "/contact",
});

const auditChecklist = [
  "Wasted search terms, campaign structure & break-even ACoS check",
  "Keyword indexing gaps & page-one organic ranking opportunities",
  "Main-image CTR, mobile 7-image stack & A+ conversion blockers",
  "Catalog health, suppressed variations & multi-marketplace readiness",
] as const;

const nextSteps = [
  {
    number: "01",
    title: "Manual Account Review",
    description:
      "A senior channel specialist inspects your live storefront, search rankings, and ad setup — never an automated PDF scraper.",
  },
  {
    number: "02",
    title: "30-Minute Audit Call",
    description:
      "We walk you screen-by-screen through where margin is leaking and where the fastest profitable sales can come from.",
  },
  {
    number: "03",
    title: "Written Scope & Pricing",
    description:
      "You get a clear 90-day priority plan with published monthly or project fees. Take it to your team — zero pressure.",
  },
] as const;

export default function ContactPage() {
  const { address } = CONTACT;
  const details = [
    { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: Phone, label: "Phone", value: CONTACT.phone, href: CONTACT.phoneHref },
    {
      icon: MapPin,
      label: "Office",
      value: `${address.street}, ${address.city}, ${address.region} ${address.postalCode}`,
    },
    { icon: Clock, label: "Hours", value: CONTACT.hours },
  ];

  return (
    <>
      {/* 1. Direct Above-the-Fold Split: Audit Brief on Left + Form on Right */}
      <section className="relative isolate overflow-x-clip bg-ice pt-[calc(var(--header-height)+2.25rem)] pb-16 sm:pt-[calc(var(--header-height)+3rem)] sm:pb-24">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12 xl:gap-16">
            <div className="lg:col-span-5">
              <h1 className="text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-pretty text-navy-950 sm:text-5xl lg:text-[3.2rem]">
                Get a Clear, Honest Audit of{" "}
                <span className="text-brand-500">Your Marketplace Account</span>
              </h1>

              <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
                Share your storefront or product details and a senior specialist will
                follow up within one business day — no sales script, just a practical
                look at your numbers.
              </p>

              <div className="mt-7 rounded-3xl border border-navy-950/10 bg-background p-6 shadow-2xs">
                <h2 className="font-display text-base font-extrabold text-navy-950">
                  What We Check Before Our Call
                </h2>
                <ul className="mt-4 space-y-3">
                  {auditChecklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-snug text-navy-800"
                    >
                      <span className="mt-0.5 inline-flex size-4.5 shrink-0 items-center justify-center rounded-full bg-ice text-brand-600">
                        <Check aria-hidden="true" className="size-3 stroke-[3]" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct Contact Channels */}
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3.5 rounded-2xl border border-navy-950/8 bg-background/85 px-4 py-3.5"
                  >
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-ice text-brand-600">
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <div className="min-w-0 text-sm">
                      <p className="font-display text-[11px] font-extrabold tracking-wider text-navy-500 uppercase">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="truncate font-semibold text-navy-950 transition-colors hover:text-brand-600"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="font-semibold text-navy-950">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>

        <BreadcrumbSchema items={[{ name: "Contact", href: "/contact" }]} />
      </section>

      {/* 2. Discovery Call booking calendar */}
      <section
        id="book-a-call"
        aria-labelledby="book-a-call-heading"
        className="w-full bg-background pt-16 pb-6 text-foreground sm:pt-22"
      >
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id="book-a-call-heading"
              className="text-3xl leading-[1.1] font-extrabold tracking-tight text-navy-950 sm:text-4xl lg:text-[2.75rem]"
            >
              Prefer to Talk? <span className="text-brand-500">Book a Discovery Call</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Pick a time that suits you and speak with a senior specialist about your
              marketplace goals.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border border-navy-950/10 bg-background p-2 shadow-[0_24px_60px_-18px_rgba(18,41,64,0.16)] sm:p-4">
            <BookingCalendar />
          </div>
        </Container>
      </section>

      {/* 3. What Happens Next — Open 3-Step Curved-Arrow Flow (No Horizontal Bars) */}
      <section
        aria-labelledby="contact-next-heading"
        className="w-full bg-background py-16 text-foreground sm:py-22"
      >
        <Container>
          <Reveal>
            <div className="max-w-3xl">
              <h2
                id="contact-next-heading"
                className="text-3xl leading-[1.1] font-extrabold tracking-tight text-navy-950 sm:text-4xl lg:text-[2.75rem]"
              >
                What Happens <span className="text-brand-500">After You Submit</span>
              </h2>
            </div>
          </Reveal>

          <ol className="mt-12 grid gap-9 sm:mt-14 lg:grid-cols-3 lg:gap-10">
            {nextSteps.map((step, idx) => {
              const isLast = idx === nextSteps.length - 1;
              return (
                <li key={step.number} className="flex flex-col">
                  <Reveal delay={idx * 0.07}>
                    <div className="flex items-center gap-4">
                      <span className="font-display text-4xl leading-none font-extrabold text-brand-500 sm:text-5xl">
                        {step.number}
                      </span>
                      {!isLast && (
                        <svg
                          viewBox="0 0 180 28"
                          fill="none"
                          aria-hidden="true"
                          className="hidden h-7 flex-1 text-brand-500 lg:block"
                        >
                          <path
                            d="M 4 18 Q 90 2 170 16"
                            stroke="currentColor"
                            strokeWidth="2.1"
                            strokeDasharray="4 4"
                            strokeLinecap="round"
                          />
                          <path
                            d="M 162 10 L 172 17 L 160 22"
                            stroke="currentColor"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                    <h3 className="mt-4 font-display text-xl font-extrabold text-navy-950 sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15.5px]">
                      {step.description}
                    </p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>
    </>
  );
}
