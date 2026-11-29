import {
  Image as ImageIcon,
  LayoutGrid,
  Megaphone,
  Rocket,
  Search,
  Store,
} from "lucide-react";
import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "marketplace-account-management",
    title: "Marketplace Account Management",
    shortTitle: "Marketplace Account Management",
    icon: LayoutGrid,
    summary:
      "End-to-end marketplace operations across Amazon, eBay, Walmart, Etsy, Target, and other leading platforms. We manage listings, catalogs, inventory, orders, and account performance to support your multi-channel growth.",
    metaDescription:
      "Full-service Amazon and multi-marketplace account management for Seller Central, Vendor Central and Walmart. Catalog operations, inventory planning, compliance and growth strategy.",
    overview: [
      "Scaling across Amazon and leading retail marketplaces means juggling flat-file catalog syncs, FBA capacity limits, Buy Box suppression, pricing parity and Seller Support escalations — on top of daily growth execution.",
      "Our marketplace operations team acts as your dedicated in-house operator across Seller Central, Vendor Central and expansion channels, keeping every SKU healthy, in stock and positioned to win.",
    ],
    features: [
      {
        title: "1P, 3P & omnichannel operations",
        description:
          "Unified management across Amazon Seller Central, Vendor Central, Walmart Marketplace and Target Plus.",
      },
      {
        title: "Catalog & Buy Box defense",
        description:
          "Clean parent-child variations, flat-file troubleshooting, unauthorized reseller monitoring and fast suppression fixes.",
      },
      {
        title: "Demand & FBA forecasting",
        description:
          "SKU-level replenishment planning that protects organic rank while avoiding stockouts and aged-inventory surcharges.",
      },
      {
        title: "Account health & reimbursements",
        description:
          "Proactive policy compliance, case escalation and ongoing FBA discrepancy and fee reimbursement recovery.",
      },
    ],
    outcomes: [
      { value: "99.4%", label: "In-stock & Buy Box win rate" },
      { value: "+48%", label: "Year-over-year marketplace revenue" },
      { value: "-41%", label: "Storage & aged-inventory fees" },
    ],
    deliverables: [
      "Dedicated senior marketplace strategist",
      "Daily account health, Buy Box and suppression monitoring",
      "SKU-level inventory & FBA replenishment schedule",
      "Catalog flat-file hygiene, case management & reimbursements",
      "Executive monthly & quarterly business reviews",
    ],
    faqs: [
      {
        question: "Do you manage both Amazon Seller Central and Vendor Central?",
        answer:
          "Yes. We run 3P Seller Central, 1P Vendor Central, hybrid models and omnichannel marketplace expansion across Walmart and Target.",
      },
      {
        question: "Who will we work with day to day?",
        answer:
          "You get a dedicated senior account strategist backed by specialists in PPC, SEO, creative and catalog operations working from one shared roadmap.",
      },
    ],
  },
  {
    slug: "marketplace-ppc-advertising-management",
    title: "Marketplace PPC & Advertising Management",
    shortTitle: "Marketplace PPC & Advertising Management",
    icon: Megaphone,
    summary:
      "Drive more sales with strategic marketplace advertising across Amazon, Walmart, eBay, and other platforms. We manage PPC campaigns, optimize ad performance, control spending, and improve advertising efficiency to support profitable growth.",
    metaDescription:
      "Data-driven Amazon and marketplace PPC management across Sponsored Products, Sponsored Brands, Sponsored Display and DSP. Lower TACoS and scale profitable sales.",
    overview: [
      "Marketplace advertising is the fastest growth lever on Amazon and Walmart — and the fastest way to burn contribution margin when campaigns mix branded, conquest and discovery traffic together.",
      "We build granular, intent-segmented campaign architectures paired with algorithmic bid pacing and senior strategist oversight so every ad dollar compounds organic rank and net profit.",
    ],
    features: [
      {
        title: "Intent-segmented architecture",
        description:
          "Sponsored Products, Brands and Display separated by match type, SKU margin tier and branded vs. non-branded intent.",
      },
      {
        title: "Weekly search-term harvesting",
        description:
          "Systematic query isolation and negative keyword pruning to scale high-converting terms and eliminate bleed.",
      },
      {
        title: "Dayparting & placement bidding",
        description:
          "Hourly budget pacing and Top-of-Search placement multipliers tuned to conversion probability.",
      },
      {
        title: "TACoS & margin reporting",
        description:
          "Transparent weekly dashboards tracking total ad cost of sales, new-to-brand lift and ASIN-level profitability.",
      },
    ],
    outcomes: [
      { value: "-32%", label: "Average TACoS reduction" },
      { value: "4.6x", label: "Average blended ROAS" },
      { value: "+71%", label: "Ad-attributed revenue lift" },
    ],
    deliverables: [
      "Full ad-account audit & wasted-spend teardown",
      "Granular campaign rebuild & naming taxonomy",
      "Competitor ASIN & keyword conquest matrix",
      "Weekly bid, placement and negative keyword optimization",
      "Live TACoS, ROAS and organic-lift reporting",
    ],
    faqs: [
      {
        question: "How quickly do brands see efficiency gains from PPC management?",
        answer:
          "Most accounts see measurable wasted-spend reduction within the first 21–30 days, followed by compounding scale in months two and three as clean campaign structures mature.",
      },
      {
        question: "Do we retain full ownership of our ad accounts?",
        answer:
          "Always. You own every ad console and historical dataset — we operate as authorized partners inside your existing accounts.",
      },
    ],
  },
  {
    slug: "organic-ranking-sales-growth",
    title: "Organic Ranking & Sales Growth",
    shortTitle: "Organic Ranking & Sales Growth",
    icon: Search,
    summary:
      "Improve marketplace visibility with keyword-driven listing content, strategic SEO, and conversion-focused optimization designed to attract shoppers and increase organic sales.",
    metaDescription:
      "Amazon listing optimization and marketplace SEO services. Search Query Performance research, conversion copywriting, backend indexing and split testing.",
    overview: [
      "Ranking on page one requires pairing how shoppers actually search with persuasion that converts the click. If your listing indexes poorly, you miss traffic; if it reads like keyword stuffing, shoppers bounce.",
      "We engineer titles, bullets, attributes and backend search terms using Search Query Performance data, competitor teardowns and continuous split testing.",
    ],
    features: [
      {
        title: "Search Query Performance mapping",
        description:
          "First-party search volume, click-share and conversion-share analysis across root and long-tail keywords.",
      },
      {
        title: "Conversion-first copywriting",
        description:
          "Benefit-led titles and bullet points crafted to overcome shopper objections while hitting exact-match priority.",
      },
      {
        title: "Backend & Rufus AI readiness",
        description:
          "Complete structured attributes, subject matter fields and semantic Q&A optimization for modern marketplace search.",
      },
      {
        title: "Manage Your Experiments testing",
        description:
          "Statistical A/B split tests on titles and hero copy to lock in proven conversion gains.",
      },
    ],
    outcomes: [
      { value: "+38%", label: "Average detail-page CVR lift" },
      { value: "2.4x", label: "Page-one organic keywords" },
      { value: "+56%", label: "Organic revenue growth" },
    ],
    deliverables: [
      "Master keyword universe & competitor gap analysis",
      "SEO-engineered title, 5 bullets and product description",
      "Backend search terms & structured catalog attributes",
      "24/7 keyword indexing & organic rank tracker",
      "Ongoing seasonal & split-test copy refreshes",
    ],
    faqs: [
      {
        question: "How soon do listing SEO updates impact organic rankings?",
        answer:
          "Keyword indexing updates typically register within 48–72 hours, while sustained page-one ranking momentum compounds over 4–8 weeks as click-through and conversion velocity climb.",
      },
      {
        question: "Do you localize listings for international marketplaces?",
        answer:
          "Yes. Native marketplace copywriters localize keyword research and idioms across North America, UK, EU and APAC.",
      },
    ],
  },
  {
    slug: "product-launch-growth",
    title: "Product Launch & Growth",
    shortTitle: "Product Launch & Growth",
    icon: Rocket,
    summary:
      "Your product's first 90 days decide whether it climbs or gets buried. RankCanyon's Product Launch Services take you from first idea to steady sales across Amazon, Walmart, Shopify and TikTok Shop.",
    metaDescription:
      "End-to-end marketplace product launch services from first idea to day 90: product research, sourcing, compliance, listings, launch PPC, Amazon Vine reviews and 90-day tracking.",
    overview: [
      "An end-to-end product launch service takes a product from idea to steady sales across Amazon, Walmart, Shopify and TikTok Shop.",
      "With RankCanyon, one team plans and runs research, listings, launch PPC, Vine reviews and 90-day post-launch optimization.",
    ],
    features: [
      {
        title: "Market & competitor research",
        description:
          "Demand validation, keyword mapping and post-fee profit modeling before launch day.",
      },
      {
        title: "Conversion-ready listings",
        description:
          "Keyword-rich copy, gallery visuals and A+ Content built to convert early traffic.",
      },
      {
        title: "Targeted launch PPC & Vine",
        description:
          "Focused ranking campaigns paired with compliant Amazon Vine early review enrollment.",
      },
      {
        title: "90-day momentum tracking",
        description:
          "Weekly sales, ranking and conversion optimization from launch day through day 90.",
      },
    ],
    outcomes: [
      { value: "90 days", label: "End-to-end post-launch tracking" },
      { value: "50+", label: "High-intent launch keywords mapped" },
      { value: "100%", label: "Marketplace policy compliant" },
    ],
    deliverables: [
      "Market, competitor & margin validation",
      "Full SEO listing, image stack & A+ Content",
      "Variation, catalog & compliance setup",
      "Launch PPC campaigns & Amazon Vine enrollment",
      "Weekly tracking & 90-day scale roadmap",
    ],
    faqs: [
      {
        question: "Do you stay with us after launch day?",
        answer:
          "Yes. For 90 days after launch, we track sales, rankings and conversion every week and adjust pricing, listings and ads based on live data.",
      },
    ],
  },
  {
    slug: "product-photography-video-ugc-production",
    title: "Product Photography, Video & UGC Production",
    shortTitle: "Photography, Video & UGC",
    icon: ImageIcon,
    summary:
      "On a marketplace, your images do the selling before shoppers read a word. RankCanyon designs main images, infographics, lifestyle images, listing videos and UGC content for Amazon, Walmart, Shopify and TikTok Shop, all built to each platform's rules and focused on one goal: more clicks and more sales.",
    metaDescription:
      "Marketplace product photography, 7-image listing sets, 3D rendering, listing videos and UGC creator content for Amazon, Walmart, Shopify and TikTok Shop.",
    overview: [
      "Your product images are your sales pitch. On a marketplace, shoppers decide in seconds whether to click and whether to buy, and average visuals mean lost sales.",
      "RankCanyon designs conversion-focused main images, infographics, lifestyle images, listing videos and UGC content built to Amazon, Walmart, Shopify and TikTok Shop rules, sized for mobile shoppers, and delivered with full commercial rights.",
    ],
    features: [
      {
        title: "7-image conversion stacks",
        description:
          "White-background hero images, mobile-readable infographics, lifestyle scenes, dimension guides and comparison charts.",
      },
      {
        title: "Listing & demo videos",
        description:
          "Scripted, edited and captioned product videos for detail pages and Sponsored Brands campaigns.",
      },
      {
        title: "UGC & vertical short-form",
        description:
          "Creator-led videos and scroll-stopping vertical edits formatted for TikTok Shop, Reels and Shorts.",
      },
      {
        title: "3D rendering & retouching",
        description:
          "Photorealistic 3D product renders from CAD or reference photos, plus studio retouching and platform sizing.",
      },
    ],
    outcomes: [
      { value: "7-Slot", label: "Planned conversion image stack" },
      { value: "100%", label: "Platform rule compliant" },
      { value: "Full", label: "Commercial usage rights" },
    ],
    deliverables: [
      "Competitor creative review & image-by-image plan",
      "Compliant main hero image, infographics & lifestyle scenes",
      "3D product rendering or studio retouching",
      "Scripted listing, demo & vertical UGC videos",
      "Platform-ready exports with full commercial rights",
    ],
    faqs: [
      {
        question: "How much do Amazon listing images cost?",
        answer:
          "Individual images start at $40 for a main image and $50 for an infographic. A full 7-image listing set starts at $350 per product.",
      },
      {
        question: "Do I own the images and videos?",
        answer:
          "Yes. You get full commercial rights to use every final file on any marketplace, website, ad or social channel.",
      },
    ],
  },
  {
    slug: "a-plus-content-brand-store",
    title: "A+ Content & Brand Store Design",
    shortTitle: "A+ & Brand Stores",
    icon: Store,
    summary:
      "Your A+ Content and Brand Store are where shoppers decide whether to trust your brand. RankCanyon designs Basic and Premium A+ Content, Brand Story modules and Amazon Brand Stores that tell your story, answer questions and lead shoppers to buy.",
    metaDescription:
      "Amazon Basic and Premium A+ Content, Brand Story carousels, custom multi-page Brand Stores, Walmart Rich Media and Shopify landing pages.",
    overview: [
      "New to A+ Content? You don't need to learn it. We handle everything: the layout, the copy, the design and the upload. All you see is a product page that does a better job of selling.",
      "Every module and Brand Store page is mobile-first, built to Amazon's rules, and delivered with full commercial rights.",
    ],
    features: [
      {
        title: "Basic & Premium A+ Content",
        description:
          "Full-width visuals, video modules, interactive hotspots, carousels and clickable comparison charts.",
      },
      {
        title: "Brand Story carousels",
        description:
          "Scrolling brand modules that introduce your range, build trust and cross-link shoppers to your Store.",
      },
      {
        title: "Multi-page Brand Stores",
        description:
          "Custom homepages, category navigation and traffic-ready landing pages for Sponsored Brands ads.",
      },
      {
        title: "Copywriting & Seller Central upload",
        description:
          "Keyword-aware module copy, alt text, formatting and direct upload through to Amazon approval.",
      },
    ],
    outcomes: [
      { value: "Up to 20%", label: "Sales lift reported by Amazon for Premium A+" },
      { value: "100%", label: "Mobile-first & guideline compliant" },
      { value: "Done-for-you", label: "Direct upload & approval support" },
    ],
    deliverables: [
      "Module-by-module A+ plan or Brand Store sitemap",
      "Benefit-driven copywriting & keyword alt text",
      "Custom Basic/Premium A+ graphics & comparison charts",
      "Desktop & mobile multi-page Amazon Brand Store",
      "Direct upload to A+ Content Manager through approval",
    ],
    faqs: [
      {
        question: "How much does A+ Content cost?",
        answer:
          "Basic A+ Content starts at $150 per product, Premium A+ at $350 per product, and Amazon Brand Store design at $500.",
      },
      {
        question: "Do you upload the content for me?",
        answer:
          "Yes. With access to your Seller Central account, we upload your A+ Content or Store and follow it through to Amazon's approval.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
