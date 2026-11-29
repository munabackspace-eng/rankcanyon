import { LegalPage } from "@/components/shared/LegalPage";
import { CONTACT, SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description: `Terms governing use of the ${SITE.name} website, audits, creative assets, and marketplace services.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      subtitle="Straightforward terms governing use of our website, free marketplace audits, and client engagements."
      path="/terms"
      updated={SITE.lastUpdated}
    >
      <h2>1. Website &amp; Audit Information</h2>
      <p>
        Materials published on {SITE.url} — including blog studies, checklists, and
        free audit observations — are provided for general business evaluation. Every
        marketplace engagement is governed by a written Statement of Work (SOW) signed
        by both parties specifying exact SKU counts, channels, deliverables, and fees.
      </p>

      <h2>2. Account Ownership &amp; Ad Spend</h2>
      <p>
        You retain 100% ownership of your marketplace seller accounts, Brand Registry
        enrollments, ad consoles, campaign history, and customer records. Advertising
        budgets are billed directly by Amazon, Walmart, eBay, Etsy, Shopify, or TikTok
        Shop to your own payment method on file and are separate from {SITE.name}&apos;s
        agency fees.
      </p>

      <h2>3. Commercial Rights on Creative Deliverables</h2>
      <p>
        Upon full payment for a creative, video, A+ Content, or Brand Store project,
        you receive full commercial rights to use the final exported images, renders,
        and videos across any marketplace, website, social channel, or ad platform with
        no ongoing licensing fees.
      </p>

      <h2>4. No Guaranteed Rankings or Revenue</h2>
      <p>
        Marketplace search algorithms, category competition, buyer demand, and platform
        policies change continuously and remain outside any agency&apos;s control. We
        guarantee the agreed scope of work, marketplace policy compliance, and weekly
        execution — never a specific search rank or sales figure.
      </p>

      <h2>5. Independent Agency Notice</h2>
      <p>
        Amazon, Walmart, eBay, Shopify, TikTok Shop, Etsy, and Target Plus are
        trademarks of their respective owners. {SITE.legalName} operates as an
        independent e-commerce agency and is not endorsed by or affiliated with those
        marketplace operators.
      </p>

      <h2>6. Contact</h2>
      <p>
        Questions regarding these terms can be directed to{" "}
        <a
          href={`mailto:${CONTACT.email}`}
          className="font-semibold text-brand-700 underline underline-offset-4 hover:text-navy-950"
        >
          {CONTACT.email}
        </a>
        .
      </p>
    </LegalPage>
  );
}
