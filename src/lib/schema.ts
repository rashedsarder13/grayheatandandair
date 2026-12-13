import { absoluteUrl, site } from "./site";
import { services, type Service } from "./services";

const businessId = absoluteUrl("/#business");

/**
 * HVACBusiness (a LocalBusiness subtype). The Google star rating is
 * deliberately not included: Google's guidelines don't allow a business to
 * mark up ratings collected on a third-party site about itself.
 */
export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": businessId,
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    url: absoluteUrl("/"),
    telephone: site.phone.e164,
    image: absoluteUrl("/opengraph-image"),
    logo: absoluteUrl("/brand/gray-mark.png"),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: {
      "@type": "City",
      name: `${site.address.city}, ${site.address.regionName}`,
    },
    hasMap: site.links.googleMaps,
    sameAs: [site.links.facebook],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Heating and air conditioning services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          url: absoluteUrl(`/services/${s.slug}`),
        },
      })),
    },
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.summary,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { "@id": businessId },
    areaServed: {
      "@type": "City",
      name: `${site.address.city}, ${site.address.regionName}`,
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
