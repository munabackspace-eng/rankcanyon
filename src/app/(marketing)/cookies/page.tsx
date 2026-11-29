import { LegalPage } from "@/components/shared/LegalPage";
import { CONTACT, SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description: `How ${SITE.name} uses essential cookies and privacy-conscious analytics on ${SITE.url}.`,
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      subtitle="Plain-English details on how cookies and local storage are used on the RankCanyon website."
      path="/cookies"
      updated={SITE.lastUpdated}
    >
      <h2>1. What Cookies Are</h2>
      <p>
        Cookies are small text files stored by your browser when you visit a website.
        They help pages load reliably, remember basic session preferences, and show us
        aggregate traffic patterns so we know which guides and service pages are useful.
      </p>

      <h2>2. Types of Cookies We Use</h2>
      <ul>
        <li>
          <strong>Essential Functional Cookies:</strong> Required for core navigation,
          security headers, and form submission protection. These do not track you
          across other websites.
        </li>
        <li>
          <strong>Aggregate Performance Analytics:</strong> Used to measure page load
          speed, device breakdowns, and which pages visitors read before requesting an
          audit.
        </li>
      </ul>

      <h2>3. Managing or Disabling Cookies</h2>
      <p>
        You can block or clear cookies at any time in your browser settings (Chrome,
        Safari, Firefox, or Edge). Blocking non-essential cookies will not prevent you
        from reading any page on {SITE.url} or submitting an audit request.
      </p>

      <h2>4. Contact</h2>
      <p>
        If you have questions about how cookies are used on this site, email{" "}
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
