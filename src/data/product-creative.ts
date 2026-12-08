import type { Faq } from "@/types";

export const productCreativePageData = {
  slug: "product-photography-video-ugc-production",
  seoTitle: "Product Photography, Video & UGC Production",
  seoDescription:
    "On a marketplace, your images do the selling before shoppers read a word. RankCanyon designs main images, infographics, lifestyle images, listing videos and UGC content for Amazon, Walmart, Shopify and TikTok Shop, all built to each platform's rules and focused on one goal: more clicks and more sales.",

  hero: {
    titleLead: "Product Images and Videos That Turn",
    titleAccent: "Browsers Into Buyers",
    subtitle:
      "On a marketplace, your images do the selling before shoppers read a word. RankCanyon designs main images, infographics, lifestyle images, listing videos and UGC content for Amazon, Walmart, Shopify and TikTok Shop, all built to each platform's rules and focused on one goal: more clicks and more sales.",
    primaryCta: {
      label: "Get a Free Listing Creative Review →",
      href: "/contact?service=creative-review",
    },
    secondaryCta: {
      label: "View Packages",
      href: "#creative-pricing",
    },
    supportedLabel:
      "Trusted by growing brands on Amazon, Walmart, Shopify & TikTok Shop",
    supportedMarketplaces: ["Amazon", "Walmart", "Shopify", "TikTok Shop"],
  },

  visualsIntroSection: {
    titleLead: "Visuals That Turn",
    titleAccent: "Browsers Into Buyers",
    paragraphs: [
      "Your product images are your sales pitch. On a marketplace, shoppers decide in seconds whether to click and whether to buy, and average visuals mean lost sales.",
      'RankCanyon designs conversion-focused main images, infographics, lifestyle images, A+ Content and product videos that turn browsers into buyers. Every visual is planned to show your key features, answer shoppers\' questions, and give them the confidence to click "Add to Cart".',
      "Every image is built to Amazon, Walmart and TikTok Shop rules, sized for mobile shoppers, and delivered with full commercial rights.",
    ],
    ctaLabel: "Get Your Free Creative Audit →",
    ctaHref: "/contact?service=creative-audit",
  },

  visualJourneySection: {
    titleLead: "Why Marketplace",
    titleHighlight: "Creative",
    titleTail: "Can't Be an Afterthought in 2026",
    paragraphs: [
      "On a marketplace, your visuals either sell or they don't. There's no middle ground.",
      "Shoppers see your main image next to dozens of competitors. If it doesn't show value right away, they scroll past. If they click through, you have only seconds to convince them before they leave.",
    ],
    subheading: "The Visual Journey",
    cards: [
      {
        number: "01",
        title: "Search Results",
        description:
          "Your main image competes with every product on the page. A clear, bold hero image earns the click.",
      },
      {
        number: "02",
        title: "First Impression",
        description:
          "Once shoppers land on your page, the first gallery images confirm they're in the right place, or send them back.",
      },
      {
        number: "03",
        title: "Feature Discovery",
        description:
          "Infographics answer the questions shoppers would ask a salesperson: size, materials, features and benefits.",
      },
      {
        number: "04",
        title: "Picture It in Use",
        description:
          "Lifestyle images and video help shoppers imagine the product in their own life, which builds the urge to buy.",
      },
      {
        number: "05",
        title: "Building Trust",
        description:
          "A+ Content, comparison charts and brand visuals reduce doubt and show why your product is worth the price.",
      },
      {
        number: "06",
        title: "The Buying Decision",
        description:
          'When every image does its job, shoppers stop comparing and click "Add to Cart".',
      },
    ],
  },

  listingImagesSection: {
    titleLead: "Listing Images Designed to Win",
    titleAccent: "the Click and the Sale",
    subtext:
      "From the main image that earns the click to the infographics that close the sale, every image has a job.",
    cards: [
      {
        title: "Main Product Image",
        description:
          "A clean, sharp, white-background hero image built to Amazon's rules and designed to stand out in search results.",
        iconKey: "camera" as const,
      },
      {
        title: "Infographics",
        description:
          "Key features and benefits shown in clear visuals with short text that's easy to read on a phone.",
        iconKey: "layout" as const,
      },
      {
        title: "Lifestyle Images",
        description:
          "Your product in real-life settings, so shoppers can picture using it themselves.",
        iconKey: "sun" as const,
      },
      {
        title: "Feature & Dimension Images",
        description:
          'Close-ups, size charts and "what\'s in the box" images that answer questions before shoppers ask them.',
        iconKey: "ruler" as const,
      },
      {
        title: "Comparison Charts",
        description:
          "Side-by-side visuals that compare your product range or show your advantages over generic alternatives, without naming competitor brands.",
        iconKey: "columns" as const,
      },
      {
        title: "3D Product Rendering",
        description:
          "Photorealistic 3D images of your product. Perfect when samples aren't ready yet or a photoshoot isn't practical.",
        iconKey: "box" as const,
      },
      {
        title: "Retouching & Editing",
        description:
          "Background removal, color correction and cleanup that make your existing photos look professional.",
        iconKey: "wand" as const,
      },
      {
        title: "Premium 7-Image Listing Set",
        description:
          'A complete, planned set of 7 images that tells your product\'s story from the first click to "Add to Cart".',
        iconKey: "layers" as const,
      },
    ],
  },

  videoSection: {
    titleLead: "Product Videos That Show",
    titleAccent: "What Images Can't",
    subtext:
      "Video shows your product in action, answers questions in seconds, and helps shoppers buy with confidence. We script, edit and format every video for the platform it runs on.",
    cards: [
      {
        title: "Amazon Listing Videos",
        description:
          "Videos for your product page gallery that show features, use and size in under a minute.",
        iconKey: "play" as const,
      },
      {
        title: "Product Demonstration Videos",
        description:
          "Step-by-step clips that show how your product works and solves the shopper's problem.",
        iconKey: "clapperboard" as const,
      },
      {
        title: "Lifestyle & Promotional Videos",
        description:
          "Polished videos that show your product in real life, for listings, Sponsored Brands ads and your website.",
        iconKey: "film" as const,
      },
      {
        title: "UGC Creator Videos",
        description:
          "Authentic-style videos made with real creators, ideal for TikTok Shop, Reels and Sponsored Brands video.",
        iconKey: "users" as const,
      },
      {
        title: "UGC Video Editing",
        description:
          "Already have creator footage? We edit it into scroll-stopping ads with hooks, captions and clear calls to action.",
        iconKey: "scissors" as const,
      },
      {
        title: "TikTok & Reels Short Videos",
        description:
          "Vertical short-form videos built for TikTok Shop, Instagram Reels and YouTube Shorts.",
        iconKey: "smartphone" as const,
      },
    ],
    footerNote:
      "Every video includes concept and scripting, editing, motion graphics, captions and formatting for each platform.",
  },

  midCallout: {
    lead: "If this matches how you",
    highlight: "want your listings to look and sell",
    tail: ", let's talk",
    buttonLabel: "Book a Call With Our Team",
    buttonHref: "/contact#book-a-call",
  },

  sevenImageStackSection: {
    titleLead: "Every Image Has a Job:",
    titleAccent: "Our 7-Image Listing Stack",
    subtext:
      "We plan your image set like a sales conversation, answering the shopper's next question with every swipe.",
    slots: [
      {
        slot: "01",
        title: "Main image",
        description:
          "Wins the click in search results. Clean, white background, product front and center.",
        tag: "Search CTR",
      },
      {
        slot: "02",
        title: "Key benefit",
        description:
          "The number-one reason to buy, shown in one strong visual.",
        tag: "Value Hook",
      },
      {
        slot: "03",
        title: "Features infographic",
        description:
          "Three or four features, with short text that's easy to read on a phone.",
        tag: "Mobile Specs",
      },
      {
        slot: "04",
        title: "Lifestyle",
        description:
          "The product is in use, so shoppers picture it in their own life.",
        tag: "In Real Life",
      },
      {
        slot: "05",
        title: "Size & dimensions",
        description:
          "Exact measurements and scale, to reduce returns and questions.",
        tag: "Fewer Returns",
      },
      {
        slot: "06",
        title: 'Comparison or "what\'s included"',
        description:
          "Your range compared, or everything that comes in the box.",
        tag: "Clarity",
      },
      {
        slot: "07",
        title: "Trust & brand",
        description:
          "Materials, quality details, warranty or brand story to close the sale.",
        tag: "Add to Cart",
      },
    ],
  },

  marketplaceRulesSection: {
    titleLead: "Creative That Meets",
    titleAccent: "Every Marketplace's Rules",
    subtext:
      "Every marketplace has its own image and video requirements. We design to them from the start, so your listings go live without rejections or suppressions.",
    columns: {
      platform: "Platform",
      whatWeDesign: "What we design",
      rulesWeFollow: "Rules we follow",
    },
    rows: [
      {
        platform: "Amazon",
        logoKey: "Amazon",
        whatWeDesign:
          "Main image, 6+ gallery images, listing video, Sponsored Brands video",
        rulesWeFollow:
          "Pure white main image background, product filling most of the frame, zoom-ready resolution, no extra text or logos on the main image",
      },
      {
        platform: "Walmart",
        logoKey: "Walmart",
        whatWeDesign: "Main image, gallery images, rich media",
        rulesWeFollow:
          "White main background, Walmart's size and listing quality requirements",
      },
      {
        platform: "TikTok Shop",
        logoKey: "TikTok Shop",
        whatWeDesign: "Product images, short videos, UGC",
        rulesWeFollow:
          "Vertical 9:16 video, product clearly shown, TikTok Shop content policies",
      },
      {
        platform: "Shopify",
        logoKey: "Shopify",
        whatWeDesign: "Product photos, lifestyle banners, product videos",
        rulesWeFollow:
          "Consistent sizing and style across your store, fast-loading files",
      },
      {
        platform: "eBay & Etsy",
        logoKey: "eBay",
        whatWeDesign: "Listing images and videos",
        rulesWeFollow:
          "Each platform's image count, size and background guidelines",
      },
    ],
  },

  processSection: {
    titleLead: "Our 5-Step",
    titleAccent: "Creative Process",
    steps: [
      {
        number: "01",
        title: "Brief & research",
        description:
          "We study your product, buyers, keywords and top competitors' images to find what will make yours stand out.",
      },
      {
        number: "02",
        title: "Concept & plan",
        description:
          "You get an image-by-image plan (or a video script and storyboard) to approve before design starts.",
      },
      {
        number: "03",
        title: "Design & production",
        description:
          "Our designers and editors create your images, 3D renders or videos to the approved plan.",
      },
      {
        number: "04",
        title: "Review & revise",
        description:
          "You review the first drafts, and we refine them within the included revision rounds.",
      },
      {
        number: "05",
        title: "Deliver & launch",
        description:
          "Final files in every size and format each platform needs, ready to upload, with full commercial rights.",
      },
    ],
  },

  pricingSection: {
    titleLead: "Product Image & Video",
    titleAccent: "Pricing",
    subtext:
      "Choose a package for a complete listing, or order individual images and videos. Every order includes revisions and full commercial rights.",
    plans: [
      {
        badge: "PREMIUM LISTING IMAGES",
        price: "From $350/product",
        bestFor: "Best for: sellers who need a complete, high-converting image set",
        features: [
          "7 planned listing images",
          "Main image to marketplace rules",
          "Infographics, lifestyle and dimension images",
          "Competitor creative review",
          "Files sized for every platform",
        ],
        ctaLabel: "Get Started →",
        ctaHref: "https://go.rankcanyon.com/premium-listing-images",
        featured: false,
      },
      {
        badge: "FULL PRODUCT CREATIVE · ★ MOST POPULAR",
        price: "From $500/product",
        bestFor:
          "Best for: launches and listing refreshes that need images and more",
        features: [
          "Everything in Premium Listing Images",
          "Comparison chart",
          "3D rendering or advanced retouching where needed",
          "Brand-consistent design across the set",
          "Priority revisions",
        ],
        ctaLabel: "Get Started →",
        ctaHref: "https://go.rankcanyon.com/full-product-creative",
        featured: true,
      },
      {
        badge: "FULL VIDEO CREATIVE",
        price: "From $750/product",
        bestFor: "Best for: brands adding video to listings, ads and TikTok Shop",
        features: [
          "Amazon listing video",
          "Product demonstration or lifestyle video",
          "Short vertical cuts for TikTok, Reels and Shorts",
          "Concept, script, captions and motion graphics",
          "Formatted for every platform",
        ],
        ctaLabel: "Get Started →",
        ctaHref: "https://go.rankcanyon.com/full-video-creative",
        featured: false,
      },
    ],
  },

  whyChooseSection: {
    titleAccent: "for Product Creative",
    cards: [
      {
        title: "Designed by Marketplace Specialists",
        description:
          "Our designers work alongside our listing and PPC teams, so every image is built to rank, convert and pass platform rules, not just look good.",
        iconKey: "award" as const,
      },
      {
        title: "Planned Before It's Designed",
        description:
          "You approve an image-by-image plan or video script first, so there are no surprises and fewer revision rounds.",
        iconKey: "clipboard" as const,
      },
      {
        title: "Built for Mobile Shoppers",
        description:
          "Short text, bold visuals and clear layouts that read well on a phone screen, where most marketplace shopping happens.",
        iconKey: "smartphone" as const,
      },
      {
        title: "Images, Video and UGC in One Place",
        description:
          "Listing images, A+ Content, product videos and UGC from one team, all in one consistent brand style.",
        iconKey: "layers" as const,
      },
      {
        title: "Full Commercial Rights",
        description:
          "Every file is yours to use on any marketplace, website, ad or social channel, with no extra licensing fees.",
        iconKey: "shield" as const,
      },
      {
        title: "Clear Pricing per Image",
        description:
          "Published prices for every image and video type, so you can budget a whole listing before you contact us.",
        iconKey: "receipt" as const,
      },
    ],
  },

  elevateBanner: {
    titleAccent: "Elevate Your Marketplace Creative",
    subtext:
      "Contact us today, and let's talk about the images, videos and A+ Content that will help your brand stand out on every marketplace.",
    buttonLabel: "Book a FREE 1:1 Creative Call",
    buttonHref: "/contact#book-a-call",
  },

  faqSection: {
    headingLead: "Product Images & Video: Your Questions",
    headingAccent: "Answered",
    faqs: [
      {
        question: "What images does an Amazon listing need?",
        answer:
          'Amazon lets you add a main image plus several gallery images and a video. A strong listing usually uses 7 images: a white-background main image, a key benefit image, an infographic, a lifestyle image, a size image, a comparison or "what\'s included" image, and a trust or brand image.',
      },
      {
        question: "What are Amazon's main image requirements?",
        answer:
          "The main image needs a pure white background, must show only the product being sold, and should fill most of the frame. Extra text, logos and graphics aren't allowed on it. We design every main image to Amazon's current rules.",
      },
      {
        question: "Do you do product photoshoots?",
        answer:
          "Yes. Send us your product and we'll photograph it for listings and lifestyle images.",
      },
      {
        question: "Can you create images without a physical sample?",
        answer:
          "Yes. With CAD files, technical drawings or reference photos, we can create photorealistic 3D renders. They're ideal for pre-launch listings.",
      },
      {
        question: "How much do Amazon listing images cost?",
        answer:
          "Individual images start at $40 for a main image and $50 for an infographic. A full 7-image listing set starts at $350 per product.",
      },
      {
        question: "What is UGC, and can it be used on Amazon?",
        answer:
          "UGC is video made by real creators in a natural, social-media style. It works well for TikTok Shop, Reels and Sponsored Brands video. UGC made for ads is clearly advertising and is never presented as a customer review.",
      },
      {
        question: "Do you make videos for TikTok Shop?",
        answer:
          "Yes. We create vertical short videos, UGC creator content and edited ads formatted for TikTok Shop, Reels and YouTube Shorts.",
      },
      {
        question: "Do I own the images and videos?",
        answer:
          "Yes. You get full commercial rights to use every final file on any marketplace, website, ad or social channel.",
      },
      {
        question: "Can you redesign images for an existing listing?",
        answer:
          "Yes. We review your current images against competitors, keep what works, and redesign the images that are costing you clicks and sales.",
      },
      {
        question: "Do you also design A+ Content and Brand Stores?",
        answer:
          "Yes. A+ Content and Brand Store design is a separate service, and we design it in the same style as your listing images for a consistent brand look.",
      },
    ] satisfies Faq[],
  },
} as const;
