/**
 * Single source of truth for business details.
 *
 * Everything here was supplied in the project brief or appears on the
 * company's public Facebook / Google listings. Do not add certifications,
 * licenses, insurance, warranties, hours, pricing or history unless the
 * company confirms them.
 */

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const site = {
  name: "Gray Heating and Air LLC",
  shortName: "Gray Heating & Air",
  legalName: "Gray Heating & Air LLC",
  url: siteUrl,
  description:
    "Locally owned heating and air conditioning company in New Albany, Mississippi, providing HVAC repair, installation and maintenance for homes and businesses.",
  phone: {
    display: "(662) 317-9930",
    e164: "+16623179930",
    href: "tel:+16623179930",
  },
  address: {
    street: "900 W Bankhead St",
    city: "New Albany",
    region: "MS",
    regionName: "Mississippi",
    postalCode: "38652",
    country: "US",
  },
  geo: {
    // City-level reference point for maps; not a surveyed location.
    county: "Union County",
  },
  links: {
    facebook: "https://www.facebook.com/p/Gray-Heating-Air-LLC-100089989897820/",
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=Gray+Heating+and+Air+LLC+New+Albany+MS",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=900+W+Bankhead+St,+New+Albany,+MS+38652",
    mapEmbed:
      "https://www.google.com/maps?q=Gray+Heating+%26+Air+LLC,+900+W+Bankhead+St,+New+Albany,+MS+38652&output=embed",
  },
  /** Google rating as provided in the brief. Update when the listing changes. */
  rating: {
    value: "5.0",
    count: 62,
    source: "Google",
  },
} as const;

export const fullAddress = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Our Work", href: "/our-work" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
] as const;

export const requestHref = "/contact#request";

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
