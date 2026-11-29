import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/shared/JsonLd";
import { aplusBrandStorePageData } from "@/data/aplus-brand-store";
import { marketplaceManagementPageData } from "@/data/marketplace-management";
import { marketplacePpcPageData } from "@/data/marketplace-ppc";
import { organicRankingPageData } from "@/data/organic-ranking";
import { productCreativePageData } from "@/data/product-creative";
import { productLaunchPageData } from "@/data/product-launch";
import { getServiceBySlug, services } from "@/data/services";
import { SITE } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo";

const CUSTOM_SERVICE_SEO: Record<
  string,
  { seoTitle: string; seoDescription: string }
> = {
  [marketplaceManagementPageData.slug]: {
    seoTitle: marketplaceManagementPageData.seoTitle,
    seoDescription: marketplaceManagementPageData.seoDescription,
  },
  [marketplacePpcPageData.slug]: {
    seoTitle: marketplacePpcPageData.seoTitle,
    seoDescription: marketplacePpcPageData.seoDescription,
  },
  [organicRankingPageData.slug]: {
    seoTitle: organicRankingPageData.seoTitle,
    seoDescription: organicRankingPageData.seoDescription,
  },
  [productLaunchPageData.slug]: {
    seoTitle: productLaunchPageData.seoTitle,
    seoDescription: productLaunchPageData.seoDescription,
  },
  [productCreativePageData.slug]: {
    seoTitle: productCreativePageData.seoTitle,
    seoDescription: productCreativePageData.seoDescription,
  },
  [aplusBrandStorePageData.slug]: {
    seoTitle: aplusBrandStorePageData.seoTitle,
    seoDescription: aplusBrandStorePageData.seoDescription,
  },
};

/** Prerender every service page at build time. */
export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };

  const customSeo = CUSTOM_SERVICE_SEO[slug];
  if (customSeo) {
    return buildMetadata({
      title: customSeo.seoTitle,
      description: customSeo.seoDescription,
      path: `/services/${service.slug}`,
    });
  }

  return buildMetadata({
    title: service.title,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const customSeo = CUSTOM_SERVICE_SEO[slug];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: customSeo ? customSeo.seoTitle : service.title,
    description: customSeo ? customSeo.seoDescription : service.metaDescription,
    serviceType: service.shortTitle,
    url: `${SITE.url}/services/${service.slug}`,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: "Worldwide",
  };

  const renderCustomPage = async () => {
    switch (slug) {
      case marketplaceManagementPageData.slug: {
        const { MarketplaceManagementPage } = await import(
          "@/components/sections/service-detail/MarketplaceManagementPage"
        );
        return <MarketplaceManagementPage />;
      }
      case marketplacePpcPageData.slug: {
        const { MarketplacePpcPage } = await import(
          "@/components/sections/service-detail/MarketplacePpcPage"
        );
        return <MarketplacePpcPage />;
      }
      case organicRankingPageData.slug: {
        const { OrganicRankingPage } = await import(
          "@/components/sections/service-detail/OrganicRankingPage"
        );
        return <OrganicRankingPage />;
      }
      case productLaunchPageData.slug: {
        const { ProductLaunchPage } = await import(
          "@/components/sections/service-detail/ProductLaunchPage"
        );
        return <ProductLaunchPage />;
      }
      case productCreativePageData.slug: {
        const { ProductCreativePage } = await import(
          "@/components/sections/service-detail/ProductCreativePage"
        );
        return <ProductCreativePage />;
      }
      case aplusBrandStorePageData.slug: {
        const { APlusBrandStorePage } = await import(
          "@/components/sections/service-detail/APlusBrandStorePage"
        );
        return <APlusBrandStorePage />;
      }
      default:
        return null;
    }
  };

  const customPage = await renderCustomPage();
  if (!customPage) notFound();

  return (
    <>
      {customPage}
      <JsonLd data={serviceJsonLd} />
    </>
  );
}
