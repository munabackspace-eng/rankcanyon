import type { CaseStudy } from "@/types";

export type EnrichedCaseStudy = CaseStudy & {
  timeframe: string;
  marketplace: string;
  serviceLinks: { label: string; href: string }[];
};

export const caseStudies: EnrichedCaseStudy[] = [
  {
    slug: "kitchenware-tacos-turnaround",
    client: "Kindred Kitchen",
    category: "Home & Kitchen",
    marketplace: "Amazon US & CA",
    timeframe: "4-Month Turnaround",
    image: "/images/case-studies/kindred-product.png",
    headline: "Cutting TACoS from 18.4% to 11.2% while lifting total sales 62%",
    summary:
      "A cookware brand was doubling ad spend every year just to hold its top-ten positions, watching net margin shrink each quarter.",
    challenge:
      "Broad and auto campaigns were bidding against each other on the same high-volume search terms, while the top 14 SKUs converted poorly on mobile because dimensions and induction compatibility were buried in plain-text descriptions.",
    solution:
      "We split campaigns by product margin tier and match type, cut wasted non-converting search terms weekly, and rebuilt the gallery infographics and comparison charts on the core SKU line so paid clicks turned into organic rank.",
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
    highlight: { value: "-39%", label: "Blended TACoS reduction" },
    metrics: [
      { value: "+62%", label: "Total revenue" },
      { value: "4.9×", label: "Campaign ROAS" },
      { value: "+44%", label: "Organic unit share" },
    ],
  },
  {
    slug: "outdoor-category-leadership",
    client: "Atlas Outdoor",
    category: "Sports & Outdoors",
    marketplace: "Amazon US",
    timeframe: "90-Day Peak Prep",
    image: "/images/case-studies/atlas-product.png",
    headline: "Moving a challenger drinkware line to #1 in subcategory ahead of Prime Day",
    summary:
      "An insulated drinkware brand wanted to win category search terms dominated by legacy incumbents without giving away its margin on deep discounts.",
    challenge:
      "Shoppers searching non-branded terms scrolled past the main image, and over 65% of ad spend went to broad category clicks that bounced before viewing the full color and size lineup.",
    solution:
      "We produced Sponsored Brands Video hooks, redesigned the multi-page Amazon Brand Store for color-and-lid cross-selling, and paired exact-match ranking campaigns with DSP remarketing for detail-page visitors.",
    services: [
      "Marketplace PPC & Advertising",
      "A+ Content & Brand Store Design",
      "Photography, Video & UGC",
    ],
    serviceLinks: [
      {
        label: "Marketplace PPC & Advertising",
        href: "/services/marketplace-ppc-advertising-management",
      },
      {
        label: "A+ Content & Brand Store Design",
        href: "/services/a-plus-content-brand-store",
      },
      {
        label: "Photography, Video & UGC",
        href: "/services/product-photography-video-ugc-production",
      },
    ],
    highlight: { value: "#1", label: "Subcategory best-seller rank" },
    metrics: [
      { value: "+138%", label: "Prime event revenue" },
      { value: "+71%", label: "New-to-brand buyers" },
      { value: "3.8×", label: "Full-funnel ROAS" },
    ],
  },
  {
    slug: "sleep-conversion-lift",
    client: "Solace Sleep",
    category: "Home & Bedding",
    marketplace: "Amazon & Walmart",
    timeframe: "60-Day Creative Rebuild",
    image: "/images/case-studies/solace-product.png",
    headline: "Lifting detail-page conversion 31% with a 7-image stack and Premium A+",
    summary:
      "A cooling bedding brand had steady search traffic, but shoppers were hesitating over fabric feel, weave depth, and mattress pocket sizing.",
    challenge:
      "Studio photos looked nearly identical to lower-priced microfiber competitors, and mobile shoppers couldn't read the tiny callout text inside the old gallery images.",
    solution:
      "We planned and shot a mobile-first 7-image stack showing macro fabric texture, pocket depth measurements, and box contents, paired with Premium A+ hotspots and a cross-sell sheet comparison chart.",
    services: [
      "Photography, Video & UGC",
      "A+ Content & Brand Store Design",
    ],
    serviceLinks: [
      {
        label: "Photography, Video & UGC",
        href: "/services/product-photography-video-ugc-production",
      },
      {
        label: "A+ Content & Brand Store Design",
        href: "/services/a-plus-content-brand-store",
      },
    ],
    highlight: { value: "+31%", label: "Detail-page conversion rate" },
    metrics: [
      { value: "+24%", label: "Main-image CTR" },
      { value: "+47%", label: "Monthly sales" },
      { value: "-18%", label: "Ad cost per order" },
    ],
  },
  {
    slug: "beauty-omnichannel-expansion",
    client: "Glow Theory",
    category: "Beauty & Personal Care",
    marketplace: "Amazon UK, EU & Shopify",
    timeframe: "5-Month Rollout",
    image: "/images/case-studies/glow-product.png",
    headline: "Expanding a US skincare catalog across five European marketplaces",
    summary:
      "A clinical skincare founder wanted international marketplace revenue without hiring an internal operations and compliance team.",
    challenge:
      "Cosmetic documentation, VAT and FBA stock allocation, localized keyword research, and price parity with their DTC Shopify store had stalled expansion for over a year.",
    solution:
      "Our account management and SEO teams handled compliance onboarding, native-language listing localization, FBA inbound planning, and Brand Registry sync across the UK, Germany, France, Italy, and Spain.",
    services: [
      "Marketplace Account Management",
      "Organic Ranking & Sales Growth",
    ],
    serviceLinks: [
      {
        label: "Marketplace Account Management",
        href: "/services/marketplace-account-management",
      },
      {
        label: "Organic Ranking & Sales Growth",
        href: "/services/organic-ranking-sales-growth",
      },
    ],
    highlight: { value: "34%", label: "New revenue from EU channels" },
    metrics: [
      { value: "5", label: "Marketplaces launched" },
      { value: "2.1×", label: "Total catalog revenue" },
      { value: "90 days", label: "To positive margin" },
    ],
  },
  {
    slug: "pet-supplement-90-day-launch",
    client: "Bravo Pets",
    category: "Pet Supplies",
    marketplace: "Amazon & TikTok Shop",
    timeframe: "First 90 Days",
    image: "/images/storefronts/bravo-pets.jpg",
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
