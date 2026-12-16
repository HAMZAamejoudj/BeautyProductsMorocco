export const SITE_CONFIG = {
  brandName: "Beauty Products Morocco",
  legalAffiliatedBrand: "Moroccan Organica",
  canonicalOrigin:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://www.beautyproductsmorocco.com",
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  contact: {
    email: "order@beautyproductsmorocco.com",
    phoneDisplay: "+212 726-864565",
    phoneHref: "+212726864565",
    whatsappUrl:
      "https://wa.me/212726864565?text=Hello%2C%20I%20am%20interested%20in%20Beauty%20Products%20Morocco%20wholesale%20and%20private%20label%20supply.",
    address: "Route Allal El Fassi, Marrakech, Morocco",
    factoryNote: "Production and extraction facilities located in Agadir, Morocco",
  },
  socials: {
    affiliatedUrl: "https://www.moroccanorganica.com/",
  },
} as const;

export function buildLocalizedUrl(locale: string, path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") {
    return `${SITE_CONFIG.canonicalOrigin}${cleanPath === "/" ? "" : cleanPath}`;
  }
  return `${SITE_CONFIG.canonicalOrigin}/${locale}${cleanPath === "/" ? "" : cleanPath}`;
}
