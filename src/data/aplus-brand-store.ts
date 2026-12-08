import type { Faq } from "@/types";

export const aplusBrandStorePageData = {
  slug: "a-plus-content-brand-store",
  seoTitle: "A+ Content & Brand Store Design",
  seoDescription:
    "Your A+ Content and Brand Store are where shoppers decide whether to trust your brand. RankCanyon designs Basic and Premium A+ Content, Brand Story modules and Amazon Brand Stores that tell your story, answer questions and lead shoppers to buy. Every design is mobile-first and built to Amazon's rules.",

  hero: {
    titleLead: "A+ Content and Brand Stores That Turn",
    titleAccent: "Shoppers Into Loyal Buyers",
    subtitle:
      "Your A+ Content and Brand Store are where shoppers decide whether to trust your brand. RankCanyon designs Basic and Premium A+ Content, Brand Story modules and Amazon Brand Stores that tell your story, answer questions and lead shoppers to buy. Every design is mobile-first and built to Amazon's rules.",
    primaryCta: {
      label: "Get a Free A+ Content Review →",
      href: "/contact?service=aplus-review",
    },
    secondaryCta: {
      label: "View Pricing",
      href: "#aplus-pricing",
    },
    trustChecks: [
      "Built to Amazon A+ guidelines",
      "Mobile-first layouts",
      "Full commercial rights on every file",
    ],
  },

  clientsSection: {
    titleLead: "Clients We Have",
    titleAccent: "Worked With",
    brands: [
      "Bravo Pets",
      "Northpeak",
      "OWKAR",
      "Solace Sleep",
      "Atlas Outdoor",
      "Lumora",
      "Verdant Co.",
      "Kindred Kitchen",
    ],
  },

  whyAplusSection: {
    titleAccent: "Amazon A+ Content?",
    intro:
      "New to A+ Content? You don't need to learn it. We handle everything: the layout, the copy, the design and the upload. All you see is a product page that does a better job of selling.",
    cards: [
      {
        number: "01",
        title: "Layout Planning",
        description:
          "Great A+ Content starts with the right structure. We plan which modules to use, how your story flows, and where each visual goes, so shoppers move naturally from curiosity to confidence to purchase.",
        buttonLabel: "See How We Plan",
        buttonHref: "#aplus-creation-process",
      },
      {
        number: "02",
        title: "Copy & Design",
        description:
          "Good-looking modules aren't enough on their own. Our writers and designers work together on clear, benefit-driven copy and visuals that answer buyer questions and remove the doubts that stop a sale.",
        buttonLabel: "View Our A+ Work",
        buttonHref: "#aplus-modules",
      },
      {
        number: "03",
        title: "Upload & Approval",
        description:
          "A+ Content Manager has strict image sizes, text limits and module rules. We format everything correctly, upload it for you, and fix any issues until your A+ Content is live.",
        buttonLabel: "Get Your Free A+ Review",
        buttonHref: "/contact?service=aplus-review",
      },
    ],
  },

  specialistsSection: {
    titleLead: "The Specialists Behind",
    titleAccent: "Your A+ Content",
    subtext:
      "Marketplace design know-how and conversion strategy in one team, so your A+ Content doesn't just look good. It helps you sell.",
    roles: [
      {
        title: "Brand Strategist",
        description:
          "Plan your module flow and brand message around what your buyers need to know.",
        iconKey: "compass" as const,
      },
      {
        title: "Creative Designer",
        description:
          "Designs mobile-first modules, comparison charts and Store pages in your brand style.",
        iconKey: "palette" as const,
      },
      {
        title: "Copywriter",
        description:
          "Write clear, benefit-driven copy that answers questions and works in your keywords naturally.",
        iconKey: "pen" as const,
      },
      {
        title: "Storefront Specialist",
        description:
          "Build your Brand Store pages and navigation so shoppers find the right product fast.",
        iconKey: "store" as const,
      },
      {
        title: "Account Manager",
        description:
          "Your single point of contact: manages timelines, revisions, uploads and Amazon approval.",
        iconKey: "userCheck" as const,
      },
    ],
  },

  creationProcessSection: {
    titleLead: "Our A+ Content",
    titleAccent: "Creation Process",
    steps: [
      {
        number: "01",
        title: "Product & Competitor Research",
        description:
          "We study your product, current listing, customer reviews, competitors' A+ Content and brand positioning, to find what your buyers care about most.",
      },
      {
        number: "02",
        title: "Content Strategy",
        description:
          "We decide the key messages, buyer questions and benefits your A+ Content needs to cover, and which module will carry each one.",
      },
      {
        number: "03",
        title: "Copywriting & Module Plan",
        description:
          "Our writers create the A+ copy and arrange it into a clear module flow that shoppers can scan in seconds, on mobile or desktop.",
      },
      {
        number: "04",
        title: "Visual Design",
        description:
          "Our designers create the A+ graphics, comparison charts and brand visuals that present your message clearly and keep your brand consistent.",
      },
      {
        number: "05",
        title: "Review, Upload & Approval",
        description:
          "We check everything for accuracy, formatting and Amazon's A+ guidelines, upload it to A+ Content Manager, and follow it through to approval.",
      },
    ],
    ctaCard: {
      headline:
        "Copy, structure and design built together, then checked and uploaded for you.",
      buttonLabel: "Schedule a Call →",
      buttonHref: "/contact#book-a-call",
    },
  },

  modulesSection: {
    titleLead: "A+ Content Designed to Answer",
    titleAccent: "Questions and Close Sales",
    subtext:
      'Every module is planned around what your buyers need to know before they click "Add to Cart".',
    cards: [
      {
        title: "Basic A+ Content",
        description:
          "Up to five modules of images and text that show benefits, features and use cases in place of a plain description.",
        iconKey: "layout" as const,
      },
      {
        title: "Premium A+ Content",
        description:
          "Full-width visuals, video, hotspots and carousels for eligible brands that want a more immersive product page.",
        iconKey: "sparkles" as const,
      },
      {
        title: "Comparison Charts",
        description:
          "Clickable charts that compare your own products side by side, keep shoppers inside your brand and support cross-selling.",
        iconKey: "columns" as const,
      },
      {
        title: "Brand Story",
        description:
          "A scrolling carousel that introduces your brand, builds trust, and links shoppers to more of your products and your Store.",
        iconKey: "bookOpen" as const,
      },
      {
        title: "Module Strategy & Copywriting",
        description:
          "We plan the order and message of every module and write clear, keyword-aware copy, not just graphics.",
        iconKey: "pen" as const,
      },
      {
        title: "Mobile-First Layouts",
        description:
          "Every module is checked on a phone screen, with readable text, clear images and no tiny details lost.",
        iconKey: "smartphone" as const,
      },
    ],
  },

  brandStoreSection: {
    titleLead: "An Amazon Brand Store That Works",
    titleAccent: "Like Your Own Website",
    subtext:
      "Your Store is the one place on Amazon where shoppers see only your brand. We design it to showcase your range and guide visitors to the right product.",
    cards: [
      {
        title: "Brand Store Design",
        description:
          "A custom homepage and category pages designed around your brand, products and best-sellers.",
        iconKey: "store" as const,
      },
      {
        title: "Multi-Page Storefronts",
        description:
          "Clear category pages and navigation, so shoppers can browse your full range without getting lost.",
        iconKey: "layers" as const,
      },
      {
        title: "Store Optimization",
        description:
          "Already have a Store? We redesign weak pages, fix navigation and feature the products that matter most.",
        iconKey: "sliders" as const,
      },
      {
        title: "Traffic-Ready Landing Pages",
        description:
          "Store pages built to receive traffic from Sponsored Brands ads, social media and email campaigns.",
        iconKey: "megaphone" as const,
      },
    ],
  },

  basicVsPremiumSection: {
    titleLead: "Basic or Premium A+ Content:",
    titleAccent: "Which Do You Need?",
    columns: {
      feature: "Feature",
      basic: "Basic A+ Content",
      premium: "Premium A+ Content",
    },
    rows: [
      {
        feature: "Who can use it",
        basic: "All Brand Registry sellers",
        premium: "Brands Amazon makes eligible",
      },
      {
        feature: "Layout",
        basic: "Standard image and text modules",
        premium: "Larger, full-width modules",
      },
      {
        feature: "Video",
        basic: "No",
        premium: "Yes",
      },
      {
        feature: "Interactive features",
        basic: "Comparison charts",
        premium: "Hotspots, carousels, Q&A modules",
      },
      {
        feature: "Sales lift reported by Amazon",
        basic: "Up to 8%",
        premium: "Up to 20%",
      },
      {
        feature: "RankCanyon price",
        basic: "From $150/product",
        premium: "From $350/product",
      },
    ],
  },

  multiPlatformSection: {
    titleLead: "Rich Brand Content for Every",
    titleAccent: "Platform You Sell On",
    subtext:
      "The same brand look across every channel, so shoppers recognize you wherever they find you.",
    cards: [
      {
        platform: "Walmart",
        title: "Walmart Rich Media",
        description:
          "Enhanced product content for Walmart listings: feature images, comparison sections and brand visuals that lift listing quality.",
        href: "/contact?service=walmart-rich-media",
      },
      {
        platform: "eBay",
        title: "eBay Store Design",
        description:
          "A branded eBay store with a custom banner, clear categories and a consistent look across your listings.",
        href: "/contact?service=ebay-store-design",
      },
      {
        platform: "Shopify",
        title: "Shopify Landing Pages",
        description:
          "Conversion-focused landing pages for product launches, promotions and ad traffic on your own Shopify store.",
        href: "/contact?service=shopify-landing-pages",
      },
    ],
  },

  fiveStepProcessSection: {
    titleLead: "Our 5-Step A+ and",
    titleAccent: "Store Design Process",
    steps: [
      {
        number: "01",
        title: "Brand & product brief",
        description:
          "We learn your brand, buyers, products and goals, and review your competitors' A+ and Stores.",
      },
      {
        number: "02",
        title: "Module & page plan",
        description:
          "You get a module-by-module A+ plan, or a Store sitemap, with the message for each section, to approve before design.",
      },
      {
        number: "03",
        title: "Copy & design",
        description:
          "Our writers and designers create the copy and visuals to your brand guidelines, mobile-first.",
      },
      {
        number: "04",
        title: "Review & revise",
        description:
          "You review the drafts, and we refine them within the included revision rounds.",
      },
      {
        number: "05",
        title: "Upload & approval",
        description:
          "We upload the content to A+ Content Manager or the Store builder and follow it through to Amazon's approval.",
      },
    ],
  },

  pricingSection: {
    titleLead: "A+ Content & Brand Store",
    titleAccent: "Pricing",
    subtext:
      "Clear prices for each product and each Store. Every order includes copywriting, design, revisions and full commercial rights.",
    plans: [
      {
        badge: "BASIC A+ CONTENT",
        price: "From $150/product",
        bestFor: "Best for: brands upgrading plain product descriptions",
        features: [
          "Module plan and copywriting",
          "Custom graphics for every module",
          "Comparison chart included",
          "Mobile-first layout",
          "Upload to A+ Content Manager",
        ],
        ctaLabel: "Get Started →",
        ctaHref: "https://go.rankcanyon.com/basic-a-plus-content",
        featured: false,
      },
      {
        badge: "PREMIUM A+ + BRAND STORY · ★ MOST POPULAR",
        price: "From $350/product",
        bestFor:
          "Best for: eligible brands that want the most immersive product page",
        features: [
          "Premium A+ modules with full-width visuals",
          "Hotspots, carousels or video modules",
          "Brand Story carousel",
          "Copywriting and strategy",
          "Upload and approval support",
        ],
        ctaLabel: "Get Started →",
        ctaHref: "https://go.rankcanyon.com/premium-a-plus-brand-story",
        featured: true,
      },
      {
        badge: "AMAZON BRAND STORE",
        price: "From $500",
        bestFor:
          "Best for: brands with several products that want their own Amazon storefront",
        features: [
          "Custom Store homepage",
          "Category pages and navigation",
          "Desktop and mobile design",
          "Best-seller and promo sections",
          "Built for Sponsored Brands traffic",
        ],
        ctaLabel: "Get Started →",
        ctaHref: "https://go.rankcanyon.com/amazon-brand-store",
        featured: false,
      },
    ],
  },

  faqSection: {
    headingLead: "A+ Content & Brand Stores: Your Questions",
    headingAccent: "Answered",
    faqs: [
      {
        question: "What is Amazon A+ Content?",
        answer:
          "A+ Content is the image-and-text section on an Amazon product page that replaces the plain description. It uses visual modules, comparison charts and brand messaging to help shoppers decide to buy.",
      },
      {
        question: "Does A+ Content increase sales?",
        answer:
          "Amazon reports that Basic A+ Content can increase sales by up to 8%, and well-implemented Premium A+ Content by up to 20%. Results vary by product and by how well the content is built.",
      },
      {
        question: "Do I need a Brand Registry for A+ Content?",
        answer:
          "Yes. A+ Content, Brand Story and Brand Stores are only available to brands enrolled in Amazon Brand Registry, which requires a registered or pending trademark.",
      },
      {
        question: "What's the difference between Basic and Premium A+ Content?",
        answer:
          "Basic A+ uses standard image and text modules. Premium A+ adds larger visuals, video and interactive features like hotspots and carousels. Amazon decides which brands are eligible for Premium.",
      },
      {
        question: "How do I qualify for Premium A+ Content?",
        answer:
          "Amazon sets the eligibility rules, and they can change. We'll check your account's eligibility in A+ Content Manager during your free review.",
      },
      {
        question: "Does A+ Content help SEO on Amazon?",
        answer:
          "A+ Content mainly improves conversion. Better conversion can support your sales performance and rankings over time. We write keyword-aware copy and image alt text in every module.",
      },
      {
        question: "What is an Amazon Brand Store?",
        answer:
          "A Brand Store is your own multi-page storefront on Amazon, with its own web address. It shows only your products, with no competitor ads on the page.",
      },
      {
        question: "How much does A+ Content cost?",
        answer:
          "Basic A+ Content starts at $150 per product, Premium A+ at $350 per product, and Amazon Brand Store design at $500.",
      },
      {
        question: "Can you redesign my existing A+ Content or Store?",
        answer:
          "Yes. We review what you have, keep what works, and redesign the modules or pages that aren't helping shoppers buy.",
      },
      {
        question: "Do you upload the content for me?",
        answer:
          "Yes. With access to your Seller Central account, we upload your A+ Content or Store and follow it through to Amazon's approval.",
      },
    ] satisfies Faq[],
  },
} as const;
