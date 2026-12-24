import { Mail } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Logo } from "@/components/shared/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
  YouTubeIcon,
} from "@/components/shared/SocialIcons";
import { footerLegalLinks, footerNav } from "@/data/navigation";
import { CONTACT, SITE, SOCIAL } from "@/lib/constants";

const socials = [
  { label: "X (Twitter)", href: SOCIAL.x, icon: XIcon },
  { label: "Instagram", href: SOCIAL.instagram, icon: InstagramIcon },
  { label: "LinkedIn", href: SOCIAL.linkedin, icon: LinkedInIcon },
  { label: "Facebook", href: SOCIAL.facebook, icon: FacebookIcon },
  { label: "YouTube", href: SOCIAL.youtube, icon: YouTubeIcon },
];

export function Footer() {
  return (
    <footer className="w-full bg-black pt-16 pb-12 text-white sm:pt-20 sm:pb-14">
      <Container>
        {/* Top 4-column desktop grid matching exact proportional column widths & equalized bottom baseline */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-[1.85fr_1fr_1fr] lg:grid-cols-[minmax(0,2.25fr)_minmax(0,1.75fr)_minmax(0,0.75fr)_auto] lg:items-stretch lg:gap-10 xl:gap-14">
          {/* Left column: Wide brand column (~40% width) with 4-line copy & bottom-aligned socials */}
          <div className="col-span-2 flex flex-col sm:col-span-3 lg:col-span-1 lg:justify-between lg:pr-4">
            <div>
              <Logo tone="dark" size="lg" />

              <p className="mt-5 text-lg leading-[1.65] text-white/95 sm:text-[1.125rem] lg:text-[1.15rem]">
                The full-funnel marketplace growth partner brands trust to scale
                profitably across Amazon, Walmart, eBay, Shopify, TikTok Shop, and Etsy —
                from product launch to category leadership.
              </p>

              <a
                href={`mailto:${CONTACT.email}`}
                className="mt-4 inline-flex items-center gap-2.5 text-base font-medium text-white transition-colors duration-200 hover:text-brand-400"
              >
                <Mail className="size-4 shrink-0 text-brand-400" aria-hidden="true" />
                <span>{CONTACT.email}</span>
              </a>
            </div>

            <ul
              className="mt-6 flex flex-wrap items-center gap-5 lg:mt-auto lg:pt-5"
              aria-label="Social media"
            >
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SITE.name} on ${label}`}
                    className="inline-flex items-center justify-center text-white transition-colors duration-200 hover:text-brand-400"
                  >
                    <Icon className="size-6" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nav columns: Wide Services (~31% width) + Company + edge-aligned Resources */}
          {footerNav.map((group, idx) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className={idx === 0 ? "col-span-2 sm:col-span-1" : undefined}
            >
              <h2 className="font-display text-lg font-extrabold text-white [-webkit-text-stroke:0.25px_currentColor]">
                {group.title}
              </h2>

              <ul className="mt-4 space-y-3">
                {group.links.map((link) => {
                  const isHash = link.href.startsWith("#");
                  const linkClass =
                    "inline-block text-base text-white transition-colors duration-200 hover:text-brand-400";

                  return (
                    <li key={link.label}>
                      {isHash ? (
                        <a href={link.href} className={linkClass}>
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} prefetch={true} className={linkClass}>
                          {link.label}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom hairline divider + copyright (left) & legal links (right) */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base text-white">
            © {SITE.copyrightYear} {SITE.legalName}. All rights reserved.
          </p>

          <nav aria-label="Legal">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {footerLegalLinks.map((link) => {
                const isHash = link.href.startsWith("#");
                const linkClass =
                  "inline-block text-base text-white transition-colors duration-200 hover:text-brand-400";

                return (
                  <li key={link.label}>
                    {isHash ? (
                      <a href={link.href} className={linkClass}>
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className={linkClass}>
                        {link.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
