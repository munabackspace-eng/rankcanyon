import { ArrowUpRight, Briefcase, Check, Clock, Globe } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { Reveal } from "@/components/shared/Reveal";
import { CONTACT } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Careers at RankCanyon — Join Our Marketplace Team",
  description:
    "Work with senior Amazon, Walmart, paid media, SEO, and e-commerce creative specialists. Explore open roles and how we work at RankCanyon.",
  path: "/careers",
});

const workPrinciples = [
  {
    title: "Capped Account Loads",
    description:
      "Nobody does good work juggling thirty accounts. We cap client ratios so you have time to read search term reports, check variations, and think clearly.",
  },
  {
    title: "Real P&L Literacy",
    description:
      "Every strategist, writer, and designer learns landed cost, FBA/WFS fees, and break-even ACoS so our teams make decisions that hold up on a client's income statement.",
  },
  {
    title: "Async-First, Low-Meeting Weeks",
    description:
      "We protect deep work blocks for campaign builds, catalog troubleshooting, and studio creative instead of filling calendars with internal status calls.",
  },
  {
    title: "Direct Client Trust",
    description:
      "Specialists speak directly with brand founders and e-commerce directors, backed by senior leads when a tricky escalation or launch arises.",
  },
] as const;

const openRoles = [
  {
    title: "Senior Marketplace PPC Strategist",
    team: "Paid Media",
    location: "Remote (US / Americas overlap)",
    type: "Full-time",
    summary:
      "Own Sponsored Products, Sponsored Brands, Sponsored Display, and Walmart Connect strategy for 6–8 established consumer brands.",
    requirements: [
      "3+ years managing $30k–$150k/month Amazon Ads budgets hands-on",
      "Fluent in break-even ACoS, TACoS modeling, and bulk-sheet campaign builds",
      "Clear written reporting without hiding behind automated bid software",
    ],
  },
  {
    title: "Marketplace Account Manager",
    team: "Account Operations",
    location: "Remote (US / UK / EU overlap)",
    type: "Full-time",
    summary:
      "Run day-to-day Seller Central and Walmart Seller Center operations: catalog health, FBA/WFS shipments, flat-file fixes, and case resolution.",
    requirements: [
      "2+ years solving parent-child variation, suppression, and Brand Registry issues",
      "Organized communicator who keeps founders ahead of stockouts and policy changes",
      "Experience with Shopify or TikTok Shop catalog sync is a strong plus",
    ],
  },
  {
    title: "Marketplace SEO & Listing Copywriter",
    team: "Organic Ranking",
    location: "Remote",
    type: "Full-time / Contract",
    summary:
      "Turn Search Query Performance and competitor keyword data into clear, natural product titles, bullets, backend attributes, and A+ module copy.",
    requirements: [
      "Portfolio of live Amazon or Walmart listings that read cleanly to real buyers",
      "Strong command of keyword indexing, buyer intent, and marketplace compliance rules",
      "Collaborates closely with designers on 7-image infographic callout text",
    ],
  },
  {
    title: "E-Commerce Infographic & 3D Designer",
    team: "Creative Studio",
    location: "Remote",
    type: "Full-time / Contract",
    summary:
      "Design mobile-first 7-image listing sets, Premium A+ modules, Brand Stores, and photorealistic 3D product renders.",
    requirements: [
      "Sharp typography and layout instincts tested at mobile screen scale",
      "Proficiency in Figma/Adobe Suite; Blender, Cinema 4D, or KeyShot is a plus",
      "Understands Amazon main-image rules and A+ Content Manager specs",
    ],
  },
] as const;

export default function CareersPage() {
  return (
    <>
      {/* 1. Editorial Careers Header */}
      <section className="relative isolate overflow-x-clip bg-ice pt-[calc(var(--header-height)+2.5rem)] pb-16 sm:pt-[calc(var(--header-height)+3.25rem)] sm:pb-20">
        <Container>
          <div className="max-w-4xl">
            <h1 className="text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] text-pretty text-navy-950 sm:text-5xl lg:text-[3.6rem]">
              Do Careful Work With{" "}
              <span className="text-brand-500">Experienced Operators</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-[1.125rem]">
              We hire people who like the craft of marketplace growth — clean campaign
              structures, honest numbers, listings that convert on a phone screen, and
              calm execution when peak season hits.
            </p>
          </div>
        </Container>
        <BreadcrumbSchema items={[{ name: "Careers", href: "/careers" }]} />
      </section>

      {/* 2. How We Work — Sticky Left + Hairline Rows */}
      <section
        aria-labelledby="careers-culture-heading"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
              <div>
                <h2
                  id="careers-culture-heading"
                  className="text-3xl leading-[1.1] font-extrabold tracking-tight text-navy-950 sm:text-4xl lg:text-[2.75rem]"
                >
                  What Working at{" "}
                  <span className="text-brand-500">Rank</span>Canyon Looks Like
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
                  No agency burnout factory. Reasonable account loads, clear SOPs, and
                  teammates who actually know how Seller Central works.
                </p>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <ul className="divide-y divide-navy-950/12 border-t border-navy-950/12">
                {workPrinciples.map((item, idx) => (
                  <li key={item.title}>
                    <Reveal delay={idx * 0.05}>
                      <div className="flex items-start gap-5 py-6 sm:gap-6 sm:py-7">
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

      {/* 3. Open Positions — Charcoal Showcase */}
      <section
        aria-labelledby="open-roles-heading"
        className="w-full bg-[#4d4d4f] py-16 text-white sm:py-24"
      >
        <Container>
          <Reveal>
            <div className="max-w-3xl">
              <h2
                id="open-roles-heading"
                className="text-3xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]"
              >
                Open <span className="text-brand-400">Positions</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
                Send a short note, relevant work samples or case results, and your
                resume — skip the generic cover letter.
              </p>
            </div>
          </Reveal>

          <ul className="mt-12 grid gap-6 sm:mt-14 lg:grid-cols-2">
            {openRoles.map((role, idx) => (
              <li key={role.title} className="flex">
                <Reveal delay={(idx % 2) * 0.06} className="flex w-full">
                  <article className="flex w-full flex-col justify-between gap-6 rounded-2xl border-2 border-navy-950 bg-surface p-6 text-navy-950 shadow-[5px_6px_0_0_#2aabe2] sm:rounded-[1.35rem] sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-navy-700">
                        <span className="inline-flex items-center gap-1 rounded-full bg-ice px-3 py-1 font-display font-extrabold text-brand-700">
                          <Briefcase aria-hidden="true" className="size-3.5" />
                          {role.team}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-background px-3 py-1">
                          <Globe aria-hidden="true" className="size-3.5 text-brand-600" />
                          {role.location}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-background px-3 py-1">
                          <Clock aria-hidden="true" className="size-3.5 text-brand-600" />
                          {role.type}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-extrabold text-navy-950">
                        {role.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-navy-800/90 sm:text-[15px]">
                        {role.summary}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-navy-950/10 pt-4">
                        {role.requirements.map((req) => (
                          <li
                            key={req}
                            className="flex items-start gap-2 text-xs leading-relaxed text-navy-800 sm:text-[13.5px]"
                          >
                            <Check
                              aria-hidden="true"
                              className="mt-0.5 size-3.5 shrink-0 stroke-[2.75] text-brand-600"
                            />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <a
                        href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                        className="inline-flex items-center gap-2 rounded-[7px] bg-brand-500 px-5 py-2.5 font-display text-xs font-extrabold text-white shadow-[0_8px_18px_-5px_rgba(42,171,226,0.55)] transition-all hover:-translate-y-0.5 hover:bg-brand-600 sm:text-sm"
                      >
                        Apply via Email
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
