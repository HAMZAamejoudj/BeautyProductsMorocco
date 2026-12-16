import { MOROCCAN_ARGAN_OIL } from "./items/moroccan-argan-oil";
import { PRICKLY_PEAR_SEED_OIL } from "./items/prickly-pear-seed-oil";
import { CYPERUS_ROTUNDUS_OIL } from "./items/cyperus-rotundus-oil";
import { BLUE_NILA_POWDER_STONE } from "./items/blue-nila-powder-stone";
import { AKER_FASSI_POWDER } from "./items/aker-fassi-powder";
import { MOROCCAN_BLACK_SOAP } from "./items/moroccan-black-soap";
import { GHASSOUL_CLAY } from "./items/ghassoul-clay";
import { MOROCCAN_ROSE_WATER } from "./items/moroccan-rose-water";
import { SIDR_POWDER } from "./items/sidr-powder";
import { MOROCCAN_TABRIMA_POWDER } from "./items/moroccan-tabrima-powder";
import { MOROCCAN_KESSA_GLOVE } from "./items/moroccan-kessa-glove";
import { MOROCCAN_SAFFRON } from "./items/moroccan-saffron";
import { MOROCCAN_OLIVE_OIL } from "./items/moroccan-olive-oil";
import { ARGAN_OIL_LIP_BALM } from "./items/argan-oil-lip-balm";
import { FRANKINCENSE_ESSENTIAL_OIL } from "./items/frankincense-essential-oil";
import { BLACK_SEED_OIL } from "./items/black-seed-oil";
import type { ApplicationSlug, CategorySlug, ProductRecord } from "./types";

export const ALL_PRODUCTS: ProductRecord[] = [
  MOROCCAN_ARGAN_OIL,
  PRICKLY_PEAR_SEED_OIL,
  CYPERUS_ROTUNDUS_OIL,
  BLUE_NILA_POWDER_STONE,
  AKER_FASSI_POWDER,
  MOROCCAN_BLACK_SOAP,
  GHASSOUL_CLAY,
  MOROCCAN_ROSE_WATER,
  SIDR_POWDER,
  MOROCCAN_TABRIMA_POWDER,
  MOROCCAN_KESSA_GLOVE,
  MOROCCAN_SAFFRON,
  MOROCCAN_OLIVE_OIL,
  ARGAN_OIL_LIP_BALM,
  FRANKINCENSE_ESSENTIAL_OIL,
  BLACK_SEED_OIL,
];

export function getProductBySlug(slug: string): ProductRecord | undefined {
  return ALL_PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategorySlug): ProductRecord[] {
  return ALL_PRODUCTS.filter((p) => p.categories.includes(category));
}

export function getProductsByApplication(
  application: ApplicationSlug
): ProductRecord[] {
  return ALL_PRODUCTS.filter((p) => p.applications.includes(application));
}

export function getFeaturedProducts(): ProductRecord[] {
  return ALL_PRODUCTS.filter((p) => p.featured);
}

export function getRelatedProducts(product: ProductRecord): ProductRecord[] {
  return product.relatedSlugs
    .map((slug) => getProductBySlug(slug))
    .filter((p): p is ProductRecord => Boolean(p));
}
