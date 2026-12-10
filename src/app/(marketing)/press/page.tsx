import { Mail } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { BreadcrumbSchema } from "@/components/shared/BreadcrumbSchema";
import { Reveal } from "@/components/shared/Reveal";
import { CONTACT, SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Press & Media Kit — RankCanyon",
  description:
    "Press inquiries, marketplace research commentary, company fact sheet, and official brand marks for RankCanyon.",
  path: "/press",
});

const commentaryTopics = [
  {
    title: "Marketplace Advertising & Margin Economics",
    description:
      "Data-backed commentary on CPC inflation, break-even ACoS, TACoS benchmarks, Amazon DSP attribution, and Walmart Connect adoption.",
  },
  {
    title: "AI Search & Conversational Shopping",
    description:
      "How Rufus, structured catalog attributes, and visual mobile search change organic ranking across Amazon and emerging retail channels.",
  },
  {
    title: "Multi-Marketplace Diversification",
    description:
      "Operational realities of expanding from Amazon-only into Walmart Marketplace, TikTok Shop, Shopify, eBay, and European channels.",
  },
  {
    title: "Conversion Creative & Shopper Behavior",
    description:
      "Findings from mobile 7-image gallery tests, creator UGC vs. studio video performance, and Premium A+ conversion studies.",
  },
] as const;

export default function PressPage() {
  return (
    <>
      <section className="relative isolate overflow-x-clip bg-ice pt-[calc(var(--header-height)+2.5rem)] pb-16 sm:pt-[calc(var(--header-height)+3.25rem)] sm:pb-20">
        <Container>
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-[65px] leading-[1.08] font-extrabold tracking-[-0.03em] text-pretty text-navy-950">
              Press, Research &amp;{" "}
              <span className="text-brand-500">Brand Resources</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:text-[1.125rem]">
              Journalists, podcast hosts, and industry researchers can reach our
              leadership team for marketplace data, category benchmarks, and operator
              commentary.
            </p>
            <div className="mt-7">
              <a
                href={`mailto:${CONTACT.email}?subject=Press%20Inquiry`}
                className="inline-flex h-12 items-center gap-2.5 rounded-[7px] bg-brand-500 px-6 font-display text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-brand-600"
              >
                <Mail aria-hidden="true" className="size-4" />
                Media Inquiries: {CONTACT.email}
              </a>
            </div>
          </div>
        </Container>
        <BreadcrumbSchema items={[{ name: "Press", href: "/press" }]} />
      </section>

      {/* Company Boilerplate & Fact Sheet */}
      <section
        aria-labelledby="boilerplate-heading"
        className="w-full bg-background py-16 text-foreground sm:py-24"
      >
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <h2
                id="boilerplate-heading"
                className="text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-extrabold tracking-tight text-navy-950"
              >
                About <span className="text-brand-500">Rank</span>Canyon
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Official company description for articles, event bios, and partner
                directories.
              </p>
            </Reveal>

            <Reveal delay={0.06} className="lg:col-span-7">
              <div className="space-y-4 border-l-2 border-brand-500 pl-6 sm:pl-8">
                <p className="text-base leading-[1.8] text-navy-800 sm:text-lg">
                  {SITE.name} ({SITE.legalName}) is a full-funnel e-commerce marketplace
                  agency headquartered in Austin, Texas. The firm manages daily seller
                  operations, margin-led PPC and DSP advertising, organic ranking,
                  90-day product launches, studio photography and UGC video, and A+
                  Content and Brand Stores across Amazon, Walmart, Shopify, eBay,
                  TikTok Shop, and Etsy.
                </p>
              </div>

              {/* Official Logo Previews */}
              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col items-center justify-between gap-5 rounded-3xl border border-navy-950/12 bg-background p-8">
                  <Image
                    src="/logo-light-bg.png"
                    alt="RankCanyon wordmark for light backgrounds"
                    width={1248}
                    height={174}
                    sizes="220px"
                    className="h-8 w-auto object-contain"
                  />
                  <span className="font-display text-xs font-bold text-muted">
                    Primary Wordmark (Light Surface)
                  </span>
                </div>

                <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-black p-8 text-white">
                  <Image
                    src="/logo-dark-bg.png"
                    alt="RankCanyon wordmark for dark backgrounds"
                    width={1248}
                    height={174}
                    sizes="220px"
                    className="h-8 w-auto object-contain"
                  />
                  <span className="font-display text-xs font-bold text-white/75">
                    Inverse Wordmark (Dark Surface)
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Research & Commentary Topics */}
      <section
        aria-labelledby="press-topics-heading"
        className="w-full bg-ice py-16 text-foreground sm:py-24"
      >
        <Container>
          <Reveal>
            <h2
              id="press-topics-heading"
              className="text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-extrabold tracking-tight text-navy-950"
            >
              Commentary &amp; <span className="text-brand-500">Data Topics</span>
            </h2>
          </Reveal>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {commentaryTopics.map((topic, idx) => (
              <li key={topic.title} className="flex">
                <Reveal delay={(idx % 2) * 0.06} className="flex w-full">
                  <article className="flex w-full flex-col rounded-3xl border border-navy-950/10 bg-background p-7 shadow-2xs">
                    <h3 className="font-display text-xl font-extrabold text-navy-950">
                      {topic.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15.5px]">
                      {topic.description}
                    </p>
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
