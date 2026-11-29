import { LegalPage } from "@/components/shared/LegalPage";
import { CONTACT, SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Security & Account Access Standards",
  description: `How ${SITE.name} protects Seller Central permissions, ad accounts, supplier files, and product margin data.`,
  path: "/security",
});

export default function SecurityPage() {
  return (
    <LegalPage
      title="Security & Access"
      subtitle="How we protect your Seller Central permissions, ad accounts, supplier lists, and product margin data."
      path="/security"
      updated={SITE.lastUpdated}
    >
      <h2>1. Never Share Root Passwords</h2>
      <p>
        We never ask for your primary Seller Central, Walmart Seller Center, Shopify, or
        bank login credentials. All work is performed through delegated secondary user
        invitations inside each platform&apos;s official permission settings, protected
        by hardware or authenticator two-factor authentication (2FA).
      </p>

      <h2>2. Least-Privilege Permissions</h2>
      <p>
        You grant access only to the sections required for your engagement — for
        example, Campaign Manager and Brand Analytics for PPC engagements, or Catalog
        and A+ Content Manager for listing and storefront projects. Banking, tax, and
        payout settings remain restricted to your internal owners.
      </p>

      <h2>3. Confidentiality of Margin &amp; Supplier Data</h2>
      <p>
        Break-even ACoS sheets, COGS figures, CAD files, supplier invoices, and
        upcoming product launch plans are stored in encrypted, client-isolated
        workspaces accessible only to the specialists assigned to your account. We sign
        mutual NDAs prior to reviewing unreleased products or private financials.
      </p>

      <h2>4. Policy-Compliant Operations</h2>
      <p>
        Account security also means protecting your selling privileges. We never use
        unauthorized review manipulation, rebate rings, black-hat competitor attacks, or
        unverified third-party scripts that violate marketplace Terms of Service.
      </p>

      <h2>5. Instant Access Revocation &amp; Offboarding</h2>
      <p>
        Because every campaign, listing, and Storefront is built directly inside your
        own account, you can audit user logs or revoke agency access in seconds at the
        end of an engagement without losing historical data. Report any security
        question to{" "}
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
