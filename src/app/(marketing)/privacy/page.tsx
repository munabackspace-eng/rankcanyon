import { LegalPage } from "@/components/shared/LegalPage";
import { CONTACT, SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses, stores, and protects business and contact information.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="How RankCanyon collects, uses, and safeguards the contact and storefront information you share with us."
      path="/privacy"
      updated={SITE.lastUpdated}
    >
      <h2>1. Information We Collect</h2>
      <p>
        We collect only the information needed to respond to inquiries, prepare
        marketplace audits, and deliver contracted agency services:
      </p>
      <ul>
        <li>
          <strong>Contact &amp; Brand Details:</strong> Your name, work email, company
          name, storefront or ASIN URLs, revenue bracket, and project notes submitted
          through our audit or contact forms.
        </li>
        <li>
          <strong>Client Account Data:</strong> When you engage {SITE.legalName}, we
          access marketplace performance reports, catalog files, and advertising metrics
          strictly through role-based user permissions you grant in Seller Central,
          Walmart Seller Center, Shopify, or ad consoles.
        </li>
        <li>
          <strong>Basic Site Usage Data:</strong> Standard browser, device, and page-view
          logs used to keep this site fast, reliable, and secure.
        </li>
      </ul>

      <h2>2. How We Use Your Information</h2>
      <p>We use the information you provide to:</p>
      <ul>
        <li>Review your public listings and prepare your requested marketplace audit;</li>
        <li>Communicate scopes of work, weekly reports, and account updates;</li>
        <li>Manage billing, invoices, and contractual records; and</li>
        <li>Maintain site security and troubleshoot technical errors.</li>
      </ul>
      <p>
        We never sell, rent, or trade your contact list, SKU data, search term reports,
        supplier records, or margin figures to third parties or competing sellers.
      </p>

      <h2>3. Data Retention &amp; Access Controls</h2>
      <p>
        Inquiry records are retained only as long as needed to follow up on your audit
        or maintain active client documentation. Client marketplace access is governed
        by role-based invitations you control and can revoke at any time inside your
        own account settings.
      </p>

      <h2>4. Your Rights &amp; Choices</h2>
      <p>
        You may request a copy, correction, or deletion of the personal contact details
        we hold about you at any time by writing to{" "}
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
