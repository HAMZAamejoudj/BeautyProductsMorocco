import type { AppLocale } from "@/i18n/routing";

export type CategorySlug =
  | "botanical-oils"
  | "facial-care"
  | "hair-care"
  | "traditional-beauty"
  | "hammam-body-care";

export type ApplicationSlug =
  | "facial-care"
  | "hair-care"
  | "body-care"
  | "hammam"
  | "traditional-colour-cosmetics";

export type ProductFormatType = "oil" | "powder" | "soap" | "clay" | "hydrosol" | "accessory" | "balm" | "botanical";

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ProductFormatOption {
  id: string;
  name: string;
  image: string | null;
  presentation: string;
  appearance: string;
  handling: string;
  intendedUse: string;
  packaging: string;
  documentation: string;
}

export interface ProductLocaleContent {
  name: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  shortDescription: string;
  overview: string[];
  originAndIdentity: string;
  compositionAndGrade: string;
  extractionOrPreparation: string;
  cosmeticApplications: {
    title: string;
    description: string;
  }[];
  characteristicsAndBenefits: string[];
  formatsAndPackaging: string[];
  qualityAndDocumentation: string[];
  wholesalePurchasing: string[];
  privateLabelOptions: string[];
  usageAndPrecautions: string[];
  storageGuidelines: string;
  specs: ProductSpecRow[];
  faqs: ProductFaq[];
  formatOptions?: ProductFormatOption[];
  imageAlt: string;
}

export interface ProductRecord {
  id: string;
  slug: string;
  skuPrefix: string;
  botanicalOrMaterialName: string;
  primaryCategory: CategorySlug;
  categories: CategorySlug[];
  applications: ApplicationSlug[];
  formatType: ProductFormatType;
  featured: boolean;
  hasAuthenticPhoto: boolean;
  images: string[];
  packagingOptions: string[];
  relatedSlugs: string[];
  relatedArticleSlugs: string[];
  locales: Record<AppLocale, ProductLocaleContent>;
}
