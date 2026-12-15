import type { Faq } from "@/types";

export const fullServicePlans = [
  {
    badge: "STARTER",
    price: "$1,499/month",
    bestFor: "Best for: new or single-channel sellers with up to 15 SKUs",
    features: [
      "1 marketplace (Amazon, Walmart, eBay, TikTok Shop or Etsy)",
      "Daily account monitoring, 5 days a week",
      "Account health + policy alerts",
      "Up to 5 listing updates or fixes per month",
      "Inventory and FBA/WFS shipment tracking",
      "Seller Support case management",
      "Monthly performance report (including weekly updates)",
    ],
    ctaLabel: "Get Started →",
    ctaHref: "https://go.rankcanyon.com/pricing-plan-starter",
    featured: false,
  },
  {
    badge: "GROWTH · ★ MOST POPULAR",
    price: "$2,299/month",
    bestFor: "Best for: growing brands with up to 50 SKUs on 1–2 channels",
    features: [
      "Everything in Starter, for up to 2 marketplaces",
      "Up to 15 listing optimizations or new listings per month",
      "PPC campaign management (up to $15k/mo ad spend)",
      "Pricing, Buy Box and suppressed listing monitoring",
      "Customer review + return rate monitoring",
      "Dedicated account manager",
      "Bi-weekly reports + monthly strategy call",
    ],
    ctaLabel: "Get Started →",
    ctaHref: "https://go.rankcanyon.com/pricing-plan-growth",
    featured: true,
  },
  {
    badge: "SCALE",
    price: "$3,299/month",
    bestFor: "Best for: multi-channel brands with up to 150 SKUs",
    features: [
      "Everything in Growth, for up to 4 marketplaces + Shopify sync",
      "Up to 35 listing optimizations or new listings per month",
      "PPC + DSP ad management (up to $40k/mo ad spend)",
      "Brand Registry protection + hijacker monitoring",
      "A+ Content or storefront updates (2 per month)",
      "Priority case escalation + appeal writing",
      "Weekly reports + bi-weekly strategy calls",
    ],
    ctaLabel: "Get Started →",
    ctaHref: "https://go.rankcanyon.com/pricing-plan-scale",
    featured: false,
  },
] as const;

export const focusedServiceRates = [
  {
    number: "01",
    service: "Marketplace PPC & Advertising",
    price: "From $750/month",
    unit: "Tiered by monthly ad spend — zero % markup",
    highlights: [
      "Starter ($750/mo): up to $10k/mo spend on 1 channel",
      "Growth (From $1,000/mo): $10k–$30k/mo spend + SB & SD",
      "Scale (From $1,500/mo): $30k–$75k/mo multi-marketplace & DSP",
    ],
    href: "/services/marketplace-ppc-advertising-management",
  },
  {
    number: "02",
    service: "Organic Ranking & Sales Growth",
    price: "From $500/month",
    unit: "Or $250/product for a one-time Keyword Strategy",
    highlights: [
      "Keyword Strategy ($250/product): research, mapping & written plan",
      "Amazon Organic Ranking (From $500/mo): monthly SEO + weekly tracking",
      "Multi-Marketplace Ranking (From $1,000/mo): Amazon, Walmart, eBay & Etsy",
    ],
    href: "/services/organic-ranking-sales-growth",
  },
  {
    number: "03",
    service: "Product Launch & Growth",
    price: "Custom 90-Day Scope",
    unit: "End-to-end from research to day-90 review",
    highlights: [
      "Demand, margin-after-fees & compliance validation",
      "Full SEO listing, 7-image stack & A+ Content build",
      "Targeted launch PPC, Amazon Vine & 90-day weekly tracking",
    ],
    href: "/services/product-launch-growth",
  },
  {
    number: "04",
    service: "Product Photography & 3D Creative",
    price: "From $350/product",
    unit: "Individual images from $40 · Full commercial rights",
    highlights: [
      "Premium Listing Images ($350/product): planned 7-image set",
      "Full Product Creative ($500/product): 7 images + chart + 3D/retouching",
      "Sized and formatted to Amazon, Walmart, Shopify & TikTok rules",
    ],
    href: "/services/product-photography-video-ugc-production",
  },
  {
    number: "05",
    service: "Product Video & UGC Production",
    price: "From $750/product",
    unit: "Listing videos, demos & 9:16 vertical cuts",
    highlights: [
      "Amazon listing video + product demo or lifestyle cut",
      "Short vertical edits for TikTok Shop, Reels & Shorts",
      "Includes concept, script, captions & motion graphics",
    ],
    href: "/services/product-photography-video-ugc-production",
  },
  {
    number: "06",
    service: "A+ Content & Brand Store Design",
    price: "From $150/product",
    unit: "Brand Stores from $500 · Includes upload support",
    highlights: [
      "Basic A+ Content (From $150/product): copy, design & upload",
      "Premium A+ + Brand Story (From $350/product): hotspots, video & carousels",
      "Amazon Brand Store (From $500): custom multi-page storefront",
    ],
    href: "/services/a-plus-content-brand-store",
  },
] as const;

export const billingStandards = [
  {
    title: "No Percentage-of-Spend Traps",
    description:
      "We don't take a commission when you raise your ad budget for Q4 or Prime Day. PPC fees step up only by clear, published spend brackets.",
  },
  {
    title: "Ad Spend Paid Directly by You",
    description:
      "Your credit card stays on file inside your own Amazon, Walmart, eBay, Etsy, or TikTok ad console. Ad dollars never pass through our bank account.",
  },
  {
    title: "Hire One Service or Combine Several",
    description:
      "Need a single $350 image stack or $500/month organic SEO before committing to full account management? Start with what moves your P&L fastest.",
  },
  {
    title: "You Own Every Account and Creative File",
    description:
      "Campaign structures, keyword maps, Brand Stores, and final design assets belong 100% to your company from the day they're delivered.",
  },
  {
    title: "Clear Monthly Allowances, No Hidden Extras",
    description:
      "Every retainer spells out SKU counts, marketplaces, and monthly deliverables in plain English before we start — extra scope is always quoted upfront.",
  },
] as const;

export const pricingFaqs: Faq[] = [
  {
    question: "Do you charge a percentage of my ad spend or revenue?",
    answer:
      "No. Our retainers are flat monthly fees set by SKU count, number of marketplaces, or ad spend bracket — never a percentage of your revenue or a hidden markup on ad spend.",
  },
  {
    question: "Can I hire RankCanyon for a one-time project instead of a monthly plan?",
    answer:
      "Yes. Keyword strategies (from $250/product), 7-image listing sets (from $350/product), video packages (from $750/product), A+ Content (from $150/product), and Brand Stores (from $500) can all be ordered as standalone projects.",
  },
  {
    question: "Is there a long-term contract?",
    answer:
      "Full-service account management starts with a 3-month onboarding window so we have time to audit, fix catalog issues, and compound rankings, then rolls month-to-month. Standalone creative and A+ projects have no recurring commitment.",
  },
  {
    question: "Are marketplace ad budgets included in your monthly fee?",
    answer:
      "No. You pay Amazon, Walmart, eBay, Etsy, or TikTok Shop directly from your own ad console, giving you complete control over daily spend caps and billing.",
  },
  {
    question: "What if our catalog has more than 150 SKUs or over $75k/month in ad spend?",
    answer:
      "We build custom Enterprise scopes for larger catalogs, Vendor Central (1P) operations, and multi-country portfolios. Request a free audit and we'll price the exact team hours required.",
  },
  {
    question: "Can we start with PPC or SEO and upgrade to Full Account Management later?",
    answer:
      "Yes — many partners start with PPC management ($750/month) or Organic Ranking ($500/month) and roll that work into a Growth or Scale account management plan once revenue expands.",
  },
  {
    question: "Do creative and A+ prices include revisions and upload?",
    answer:
      "Yes. Every creative and A+ order includes concept planning before design starts, revision rounds, full commercial usage rights, and direct upload support for A+ Content and Brand Stores.",
  },
  {
    question: "What happens during the free audit before we pick a plan?",
    answer:
      "A senior strategist reviews your current listings, wasted ad spend, keyword rankings, and account health, then walks you through the clearest profit opportunities on a 30-minute call — with zero obligation.",
  },
];
