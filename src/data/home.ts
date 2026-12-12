import { Compass, LineChart, Rocket, Search } from "lucide-react";
import type { Faq, Metric, ProcessStep, Testimonial } from "@/types";

export const heroMetrics: Metric[] = [
  {
    category: "Revenue Growth",
    value: "750M+",
    label: "Revenue Generated",
    description: "Total revenue generated or managed for client brands.",
  },
  {
    category: "Advertising Performance",
    value: "4.2×",
    label: "Average ROAS",
    description: "Average return on advertising spend.",
  },
  {
    category: "Brand Experience",
    value: "350+",
    label: "Brands Supported",
    description: "Number of brands served by the agency.",
  },
  {
    category: "Industry Experience",
    value: "8+ Years",
    label: "E-commerce Expertise",
    description:
      "Proven experience in marketplace growth, advertising, and account management.",
  },
];

export const heroShowcaseCards = [
  {
    label: "Amazon PPC",
    image: "/images/hero/card-1.jpg",
    alt: "Everyday lifestyle tote bag product photography",
    offset: "mt-0",
  },
  {
    label: "Paid Media",
    image: "/images/hero/card-2.jpg",
    alt: "Botanical sparkling beverage studio pour",
    offset: "mt-4 sm:mt-7 lg:mt-8",
  },
  {
    label: "CRO",
    image: "/images/hero/card-3.jpg",
    alt: "Artisanal spice jars and espresso cocktail tabletop scene",
    offset: "mt-8 sm:mt-14 lg:mt-16",
  },
  {
    label: "UGC & A+",
    image: "/images/hero/card-4.jpg",
    alt: "Wellness supplement jars with fresh botanicals",
    offset: "mt-4 sm:mt-7 lg:mt-8",
  },
  {
    label: "Lifecycle",
    image: "/images/hero/card-5.jpg",
    alt: "Botanical skincare mist bottle in natural coastal light",
    offset: "mt-0",
  },
] as const;

/** Placeholder client wordmarks — replace with real (licensed) logos in /public/images. */
export const trustedBrands: string[] = [
  "Northpeak",
  "Lumora",
  "Verdant Co.",
  "Ironwood",
  "Kindred Kitchen",
  "Solace Sleep",
  "PAWSGUARD",
  "Atlas Outdoor",
  "Glow Theory",
  "Fieldcraft",
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Audit & Discovery",
    description:
      "We conduct an in-depth audit of your advertising, product listings, catalog, and competitive landscape to identify performance gaps and uncover opportunities for profitable growth.",
    icon: Search,
  },
  {
    step: "02",
    title: "Strategy & Roadmap",
    description:
      "We develop a tailored 90-day growth roadmap with clear KPIs, including revenue, TACoS, ROAS, and market share, aligned with your business goals and profit margins.",
    icon: Compass,
  },
  {
    step: "03",
    title: "Execute & Optimize",
    description:
      "Our specialists optimize advertising campaigns, product listings, and creative assets while continuously monitoring performance to improve efficiency and drive better results.",
    icon: Rocket,
  },
  {
    step: "04",
    title: "Scale & Report",
    description:
      "We provide transparent weekly performance reports and monthly strategy reviews, identifying new opportunities to expand your products, channels, and marketplace presence.",
    icon: LineChart,
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      "Their DSP and Sponsored Brands strategy took us from a challenger brand to #1 in our subcategory before Prime Day. Communication is proactive and reporting is crystal clear.",
    name: "Daniel Ortiz",
    role: "Founder & CEO",
    company: "Atlas Outdoor",
    rating: 5,
    avatar: "/images/case-studies/avatar-daniel.jpg",
  },
  {
    quote:
      "We expanded to five European marketplaces in under six months. Localization, compliance, advertising — RankCanyon handled everything and the new regions now drive a third of our revenue.",
    name: "Priya Raman",
    role: "Head of Marketplaces",
    company: "Glow Theory",
    rating: 5,
    avatar: "/images/case-studies/avatar-priya.jpg",
  },
  {
    quote:
      "RankCanyon rebuilt our PPC from the ground up. Within four months our TACoS dropped from 18% to 11% while total revenue grew 62%. It's the first agency that actually understands profitability.",
    name: "Sarah Mitchell",
    role: "VP of E-commerce",
    company: "Kindred Kitchen",
    rating: 5,
    avatar: "/images/case-studies/avatar-sarah.jpg",
  },
  {
    quote:
      "The creative team redesigned our image stack and A+ Content and conversion rate jumped 31% almost overnight. They think like performance marketers, not just designers.",
    name: "Marcus Lee",
    role: "Director of Growth",
    company: "Solace Sleep",
    rating: 5,
    avatar: "/images/case-studies/avatar-marcus.jpg",
  },
];

export const homeFaqs: Faq[] = [
  {
    question: "What types of brands does RankCanyon work with?",
    answer:
      "We work with emerging sellers, established businesses, and growing brands looking to improve their marketplace performance. Our strategies are tailored to each brand's goals, challenges, and growth stage.",
  },
  {
    question: "What services does RankCanyon offer?",
    answer:
      "We provide comprehensive e-commerce solutions, including marketplace management, Amazon PPC management, listing optimization and SEO, product image and creative design, A+ Content, Brand Store design, and product video production.",
  },
  {
    question: "How much do your services cost?",
    answer:
      "Our pricing depends on the services required, marketplace complexity, advertising budget, and scope of work. We create tailored solutions based on your business needs and growth objectives.",
  },
  {
    question: "What does RankCanyon do?",
    answer:
      "RankCanyon is a full-service e-commerce agency that runs and grows brands on Amazon, Walmart, eBay, Shopify and TikTok Shop. We handle account management, advertising, product launches, listing and A+ content, and product video, so one team covers everything from setup to scaling.",
  },
  {
    question: "Can I hire you for just one service, like PPC or A+ content?",
    answer:
      "Yes. You can hire us for a single service such as PPC, a launch or creative work, or have us manage the whole account. Most brands start with one service and expand once they see results.",
  },
  {
    question: "Which marketplaces do you manage, and can you help me expand to a new one?",
    answer:
      "We manage Amazon, Walmart, eBay, TikTok Shop and Shopify. For expansion, we handle account setup, catalog and listing migration, compliance requirements and a launch ad plan and adapt your listings to each marketplace’s own search and customer behavior, instead of copying your Amazon listings over.",
  },
  {
    question: "Do I have to sign a long-term contract?",
    answer:
      "No. After a 3-month onboarding period, all plans are month-to-month with 30 days’ notice. One-time projects have no ongoing commitment.",
  },
  {
    question: "Will I keep ownership of my accounts, listings and content?",
    answer:
      "Yes. Your seller accounts, ad data, listings, A+ content and videos stay yours. We work through user access that you grant on each marketplace, never your main login. You can remove our access at any time.",
  },
  {
    question: "Can you take over accounts and campaigns I already run?",
    answer:
      "Yes. We start with an audit, keep what’s working, and fix what’s wasting money or holding back sales. Your current campaigns keep running while we transition, so there’s no gap in sales.",
  },
  {
    question: "How do you launch a new product?",
    answer:
      "Our launch process covers keyword research, listing and image creation, A+ content, review generation through approved programs like Amazon Vine, and a staged PPC plan to build organic rank. Every launch has ranking and sales targets for the first 30, 60 and 90 days.",
  },
  {
    question: "Who will manage my account day to day?",
    answer:
      "You’ll get a dedicated account manager backed by specialists in PPC, creative and listing optimization. You’ll have one point of contact and a shared Slack/WhatsApp channel.",
  },
  {
    question: "How will I know what’s working?",
    answer:
      "You’ll get weekly updates and a monthly review call covering sales, ad spend, TACoS, ranking and what we changed and why, for every marketplace and in plain language.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free audit. We’ll review your listings, ads and account health across your marketplaces, then send you a written action plan within 3 days. If you decide to work with us, onboarding takes about 5 days.",
  },
  {
    question: "How do we get started with RankCanyon?",
    answer:
      "Getting started is simple. Book a free consultation with our team, share your business goals and current challenges, and we'll assess your requirements before recommending a suitable growth strategy.",
  },
  {
    question: "Do you help brands expand into new marketplaces?",
    answer:
      "Yes. We help brands explore and expand into new marketplaces by developing tailored strategies for market entry, product listings, advertising, and marketplace operations. Our goal is to make expansion more structured and sustainable.",
  },
];
