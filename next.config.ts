import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    staleTimes: {
      dynamic: 300,
      static: 300,
    },
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Add remote hosts here when real imagery (CMS/CDN) is introduced.
    remotePatterns: [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: "/services/amazon-account-management",
        destination: "/services/marketplace-account-management",
        statusCode: 301,
      },
      {
        source: "/services/amazon-marketplace-management",
        destination: "/services/marketplace-account-management",
        permanent: true,
      },
      {
        source: "/services/marketplace-ppc-management",
        destination: "/services/marketplace-ppc-advertising-management",
        permanent: true,
      },
      {
        source: "/services/listing-optimization-seo",
        destination: "/services/organic-ranking-sales-growth",
        permanent: true,
      },
      {
        source: "/services/product-image-creative-design",
        destination: "/services/product-photography-video-ugc-production",
        permanent: true,
      },
      {
        source: "/services/product-video-production",
        destination: "/services/product-photography-video-ugc-production",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
