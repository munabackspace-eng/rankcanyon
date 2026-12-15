import type { CaseStudy } from "@/types";

export type EnrichedCaseStudy = CaseStudy & {
  timeframe?: string;
  marketplace: string;
  serviceLinks: { label: string; href: string }[];
};

export const caseStudies: EnrichedCaseStudy[] = [
  {
    slug: "kitchenware-tacos-turnaround",
    client: "SPRING STEP",
    category: "Clothing, Shoes & Jewelry",
    marketplace: "Amazon US & CA",
    timeframe: "4-Month Turnaround",
    image: "/images/case-studies/category-clothing-shoes-jewelry.webp",
    headline: "Cutting TACoS from 26.3% to 15.9% while lifting total sales 62%",
    summary:
      "A footwear brand was doubling ad spend every year just to hold its top-ten positions, watching net margin shrink each quarter.",
    challenge:
      "Broad and auto campaigns were bidding against each other on the same high-volume search terms, while the top 14 SKUs converted poorly on mobile because sizing, width, and fit details were buried in plain-text descriptions.",
    solution:
      "We split campaigns by product margin tier and match type, cut wasted non-converting search terms weekly, and rebuilt the gallery infographics and size and fit charts on the core SKU line so paid clicks turned into organic rank.",
    services: [
      "Marketplace PPC & Advertising",
      "Organic Ranking & Sales Growth",
    ],
    serviceLinks: [
      {
        label: "Marketplace PPC & Advertising",
        href: "/services/marketplace-ppc-advertising-management",
      },
      {
        label: "Organic Ranking & Sales Growth",
        href: "/services/organic-ranking-sales-growth",
      },
    ],
    highlight: { value: "-40%", label: "Blended TACoS reduction" },
    metrics: [
      { value: "+62%", label: "Total revenue" },
      { value: "3.8×", label: "Campaign ROAS" },
      { value: "+44%", label: "Organic unit share" },
    ],
  },
  {
    slug: "outdoor-category-leadership",
    client: "TEC TEC TEC",
    category: "Electronics",
    marketplace: "Amazon US",
    image: "/images/case-studies/category-electronics.webp",
    headline:
      "Putting three electronics gadgets in the top 3 best sellers and past $300K a month",
    summary:
      "A consumer electronics brand needed its core products to win crowded category searches against established names without buying rank at the expense of margin.",
    challenge:
      "Ad spend was spread across broad category terms, with the hero products competing against each other for the same clicks. Listings also failed to show specs, compatibility, and use cases fast enough to convert shoppers on mobile.",
    solution:
      "We rebuilt campaign structure around the three hero products and separated ranking campaigns from profit campaigns. We then reworked main images, A+ Content, and comparison charts around specs and compatibility, so paid clicks converted and turned into organic rank.",
    services: [
      "Marketplace PPC & Advertising",
      "Organic Ranking & Sales Growth",
      "A+ Content & Listing Optimization",
    ],
    serviceLinks: [
      {
        label: "Marketplace PPC & Advertising",
        href: "/services/marketplace-ppc-advertising-management",
      },
      {
        label: "Organic Ranking & Sales Growth",
        href: "/services/organic-ranking-sales-growth",
      },
      {
        label: "A+ Content & Listing Optimization",
        href: "/services/a-plus-content-brand-store",
      },
    ],
    highlight: { value: "Top 3", label: "Best-seller rank across 3 products" },
    metrics: [
      { value: "3", label: "Products in best sellers" },
      { value: "$300K+", label: "Monthly revenue from top products" },
      { value: "4.3×", label: "Full-funnel ROAS" },
    ],
  },
  {
    slug: "sleep-conversion-lift",
    client: "PROHEALTH",
    category: "Health & Supplements",
    marketplace: "Amazon UK",
    image: "/images/case-studies/category-health-supplements.webp",
    headline:
      "Lifting click-through rate 316% and conversion 71% with a rebuilt creative stack",
    summary:
      "A UK supplement brand had steady search traffic, but shoppers scrolled past its listings to look-alike competitors and hesitated over ingredients, dosage, and quality.",
    challenge:
      "Main images blended in with every other supplement tub on the results page, and the gallery buried key details like serving size, ingredient sourcing, and certifications in small text that mobile shoppers couldn't read.",
    solution:
      "We redesigned the main image to stand out in search and rebuilt the gallery for mobile, with clear ingredient breakdowns, dosage and usage guidance, and trust badges. We paired it with A+ Content that answers common pre-purchase questions and a comparison chart, so more clicks turned into orders.",
    services: [
      "Photography, Video & UGC",
      "A+ Content & Listing Optimisation",
    ],
    serviceLinks: [
      {
        label: "Photography, Video & UGC",
        href: "/services/product-photography-video-ugc-production",
      },
      {
        label: "A+ Content & Listing Optimisation",
        href: "/services/a-plus-content-brand-store",
      },
    ],
    highlight: { value: "+316%", label: "Click-through rate (CTR)" },
    metrics: [
      { value: "+71%", label: "Conversion rate" },
      { value: "+316%", label: "Main image CTR" },
      { value: "-18%", label: "Ad cost per order" },
    ],
  },
  {
    slug: "beauty-omnichannel-expansion",
    client: "OWKAR",
    category: "Home & Kitchen",
    marketplace: "Amazon US, CA & EU",
    image: "/images/case-studies/category-home-kitchen.webp",
    headline: "Expanding into 5 new marketplaces while cutting ACoS from 66% to 27%",
    summary:
      "A brand wanted to grow beyond its core marketplace without letting ad costs eat the margin, and without building an internal operations team to do it.",
    challenge:
      "Nearly two-thirds of ad revenue was going back into advertising, and spend was scattered across broad, overlapping campaigns. Expansion to new marketplaces had stalled because listings, account setup, and ad structure couldn't be replicated profitably.",
    solution:
      "We restructured campaigns by intent and match type, cut wasted spend, and tied bids to margin targets. In parallel, our account management team handled onboarding, listing localization, and catalog setup across Amazon CA, UK, DE, FR and ES applying the same ad structure from day one.",
    services: [
      "Marketplace Account Management",
      "Marketplace PPC & Advertising",
      "Organic Ranking & Sales Growth",
    ],
    serviceLinks: [
      {
        label: "Marketplace Account Management",
        href: "/services/marketplace-account-management",
      },
      {
        label: "Marketplace PPC & Advertising",
        href: "/services/marketplace-ppc-advertising-management",
      },
      {
        label: "Organic Ranking & Sales Growth",
        href: "/services/organic-ranking-sales-growth",
      },
    ],
    highlight: { value: "+63%", label: "Increase in total revenue" },
    metrics: [
      { value: "5", label: "Marketplaces launched" },
      { value: "66% → 27%", label: "ACoS improvement" },
      { value: "+63%", label: "Total revenue" },
    ],
  },
  {
    slug: "pet-supplement-90-day-launch",
    client: "PAWSGUARD",
    category: "Pet Supplies",
    marketplace: "Amazon & TikTok Shop",
    timeframe: "First 90 Days",
    image: "/images/case-studies/category-pet-suplies.webp",
    headline: "Taking a new pet wellness SKU from zero reviews to page one in 90 days",
    summary:
      "Launching into a crowded pet supplement category required tight coordination across compliance, early reviews, and keyword-focused launch ads.",
    challenge:
      "Previous launches by the brand had stalled in month two due to variation setup errors, slow initial review velocity, and broad launch campaigns burning budget on low-intent terms.",
    solution:
      "We validated margin after FBA fees, built the full listing and Brand Store before day one, enrolled in Amazon Vine for compliant early reviews, and ran targeted exact-match launch PPC plus creator UGC on TikTok Shop.",
    services: [
      "Product Launch & Growth",
      "Photography, Video & UGC",
    ],
    serviceLinks: [
      {
        label: "Product Launch & Growth",
        href: "/services/product-launch-growth",
      },
      {
        label: "Photography, Video & UGC",
        href: "/services/product-photography-video-ugc-production",
      },
    ],
    highlight: { value: "Top 5", label: "Organic keyword positions by Day 90" },
    metrics: [
      { value: "30", label: "Vine reviews in 45 days" },
      { value: "14.6%", label: "Day-90 TACoS" },
      { value: "100%", label: "In-stock & compliant" },
    ],
  },
];
