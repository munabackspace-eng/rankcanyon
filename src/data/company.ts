import {
  Camera,
  Gauge,
  Layers,
  Megaphone,
  Rocket,
  Search,
  ShieldCheck,
  Store,
  Users,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metric } from "@/types";

export const companyStats: Metric[] = [
  {
    value: "7",
    label: "Marketplaces managed",
    description: "Amazon, Walmart, Shopify, eBay, Etsy, Target Plus and TikTok Shop.",
  },
  {
    value: "96%",
    label: "Partner retention",
    description: "Month-to-month after initial onboarding",
  },
  {
    value: "$0",
    label: "Markup on ad spend",
    description: "Published retainers — ad budgets go direct to platforms",
  },
  {
    value: "100%",
    label: "Account ownership",
    description: "Your Seller Central, ad history & creative files stay yours",
  },
];

export const companyValues: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Margin Before Volume",
    description:
      "Every target starts with your landed cost, referral fees, FBA or WFS fees, and break-even ACoS. Top-line revenue means nothing if you don't keep the profit.",
    icon: Gauge,
  },
  {
    title: "Your Accounts Stay Yours",
    description:
      "You grant role-based access inside your own Seller Central and ad accounts. Every campaign, keyword list, and final creative file belongs to your brand.",
    icon: ShieldCheck,
  },
  {
    title: "Specialists Do the Work",
    description:
      "Your account isn't handed off to a junior generalist juggling thirty clients. Dedicated channel leads run your PPC, catalog, SEO, and studio creative.",
    icon: Users,
  },
  {
    title: "Published Fees, Direct Spend",
    description:
      "Our monthly fees and per-product creative prices are published upfront on our site. You pay ad spend directly to each marketplace — never through us.",
    icon: Wallet,
  },
];

export const companyPractices: {
  number: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
}[] = [
  {
    number: "01",
    title: "Account & Catalog Operations",
    description:
      "Daily Seller Central and multi-marketplace operations, FBA/WFS inventory tracking, variation cleanup, compliance, and case resolution.",
    href: "/services/marketplace-account-management",
    icon: Layers,
  },
  {
    number: "02",
    title: "Paid Media & DSP",
    description:
      "Sponsored Products, Brands, Display, Amazon DSP, Walmart Connect, and TikTok Shop ads managed weekly against your product margins.",
    href: "/services/marketplace-ppc-advertising-management",
    icon: Megaphone,
  },
  {
    number: "03",
    title: "Search & Organic Ranking",
    description:
      "Buyer-intent keyword mapping, backend attribute indexing, conversion rate fixes, and weekly rank tracking — 100% policy compliant.",
    href: "/services/organic-ranking-sales-growth",
    icon: Search,
  },
  {
    number: "04",
    title: "90-Day Product Launches",
    description:
      "Demand validation, compliance, listing buildout, Amazon Vine enrollment, and focused launch PPC from day one through day ninety.",
    href: "/services/product-launch-growth",
    icon: Rocket,
  },
  {
    number: "05",
    title: "Studio Photo, Video & UGC",
    description:
      "Planned 7-image conversion stacks, 3D rendering, product demo videos, and creator UGC formatted for mobile shoppers.",
    href: "/services/product-photography-video-ugc-production",
    icon: Camera,
  },
  {
    number: "06",
    title: "A+ Content & Brand Stores",
    description:
      "Basic and Premium A+ modules, Brand Story carousels, and multi-page storefronts written, designed, and uploaded through approval.",
    href: "/services/a-plus-content-brand-store",
    icon: Store,
  },
];

export const team: {
  name: string;
  role: string;
  initials: string;
  avatar: string;
  bio: string;
}[] = [
  {
    name: "Ethan Brooks",
    role: "Founder & Managing Partner",
    initials: "EB",
    avatar: "/images/case-studies/avatar-daniel.jpg",
    bio: "Built and exited two 8-figure private-label home brands before founding RankCanyon to give sellers P&L-first marketplace execution.",
  },
  {
    name: "Sarah Jenkins",
    role: "Director of Marketplace Strategy",
    initials: "SJ",
    avatar: "/images/case-studies/avatar-sarah.jpg",
    bio: "Leads omnichannel expansion, catalog architecture, and 90-day launch roadmaps across Amazon, Walmart, and TikTok Shop.",
  },
  {
    name: "Marcus Vance",
    role: "VP, Paid Media & Analytics",
    initials: "MV",
    avatar: "/images/case-studies/avatar-marcus.jpg",
    bio: "Oversees Sponsored Ads, Amazon DSP, and TACoS modeling across $8M+ in annual managed marketplace ad spend.",
  },
  {
    name: "Maya Chen",
    role: "Head of Search & Creative CRO",
    initials: "MC",
    avatar: "/images/case-studies/avatar-priya.jpg",
    bio: "Directs Search Query Performance research, 7-image gallery testing, and Premium A+ builds that turn search traffic into repeat buyers.",
  },
];
