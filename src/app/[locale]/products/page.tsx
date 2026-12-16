import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { AppLocale } from "@/i18n/routing";
import { ALL_PRODUCTS } from "@/data/products";
import { buildPageMetadata } from "@/lib/seo";
import { CatalogClient } from "@/components/products/CatalogClient";

const CATALOG_COPY: Record<
  AppLocale,
  {
    seoTitle: string;
    seoDescription: string;
    eyebrow: string;
    h1: string;
    intro: string;
    editorialTitle: string;
    editorialParagraphs: string[];
    searchPlaceholder: string;
    allCategories: string;
    allApplications: string;
    sortLabel: string;
    sortFeatured: string;
    sortAlpha: string;
    showingCount: string;
    clearFilters: string;
    noResults: string;
    applications: {
      "facial-care": string;
      "hair-care": string;
      "body-care": string;
      hammam: string;
      "traditional-colour-cosmetics": string;
    };
  }
> = {
  en: {
    seoTitle: "Moroccan Beauty Products Catalog | 16 Wholesale and Private Label SKUs",
    seoDescription:
      "Browse 16 verified Moroccan beauty product families: Argan Oil, Prickly Pear Seed Oil, Black Soap, Ghassoul, Blue Nila, Saffron, Olive Oil, Lip Balm, Frankincense, and Black Seed Oil.",
    eyebrow: "Complete 16-Family Catalog",
    h1: "Moroccan Beauty Products and Botanical Ingredients",
    intro:
      "Filter our 16 confirmed product families by category, cosmetic application, or keyword. Every reference links to a full technical profile and can be added directly to your quotation shortlist.",
    editorialTitle: "How to Structure a Multi-Category Moroccan Beauty Assortment",
    editorialParagraphs: [
      "International cosmetic buyers—from spa operators and apothecary retailers to private-label beauty brands—typically build their Moroccan assortment across four functional pillars: cold-pressed botanical oils (Argan, Prickly Pear Seed, Black Seed, Moroccan Olive), traditional hammam cleansing and exfoliation (Savon Beldi, Ghassoul Clay, Tabrima Powder, Kessa Glove), aqueous floral hydration (Moroccan Rose Water), and heritage botanical powders and finished specialties (Blue Nila Powder and Stone, Aker Fassi Powder, Sidr Powder, Moroccan Saffron Threads, Argan Oil Lip Balm, and diluted-use Frankincense Essential Oil).",
      "Separating raw bulk ingredients from finished retail formats and textile accessories simplifies customs clearance, safety documentation (COA, TDS, SDS, INCI), and shelf-life management. Use the filters above to shortlist compatible SKUs and transfer them directly into our quotation desk.",
    ],
    searchPlaceholder: "Search by product name, INCI, botanical species, or SKU...",
    allCategories: "All 5 Categories",
    allApplications: "All Applications",
    sortLabel: "Sort",
    sortFeatured: "Sort: Featured",
    sortAlpha: "Sort: Name (A–Z)",
    showingCount: "Showing products",
    clearFilters: "Clear filters",
    noResults: "No products matched your current filter selection.",
    applications: {
      "facial-care": "Facial Care",
      "hair-care": "Hair Care",
      "body-care": "Body Care",
      hammam: "Hammam Ritual",
      "traditional-colour-cosmetics": "Traditional Colour",
    },
  },
  fr: {
    seoTitle: "Catalogue Produits de Beauté Marocains | 16 Références B2B",
    seoDescription:
      "Parcourez nos 16 familles de produits marocains : Argan, Figue de Barbarie, Savon Noir, Ghassoul, Nila Bleu, Safran, Olive, Baume à Lèvres, Encens et Nigelle.",
    eyebrow: "Catalogue Complet de 16 Familles",
    h1: "Produits de Beauté Marocains et Ingrédients Botaniques",
    intro:
      "Filtrez nos 16 familles de produits par catégorie, application cosmétique ou mot-clé et ajoutez-les directement à votre demande de devis.",
    editorialTitle: "Structurer un Assortiment Beauté Marocain Cohérent",
    editorialParagraphs: [
      "Les acheteurs B2B—spas, boutiques spécialisées et marques en marque blanche—organisent généralement leur gamme autour de quatre piliers : huiles botaniques pressées à froid, rituels hammam (Savon Beldi, Ghassoul, Tabrima, Gant Kessa), eau florale de rose et poudres ou spécialités patrimoniales (Nila, Aker Fassi, Sidr, Safran, Baume à lèvres à l'argan, Huile essentielle d'encens).",
      "Distinguer matières premières en vrac, produits finis et accessoires textiles facilite la conformité réglementaire (COA, TDS, FDS, INCI) et la gestion des délais d'exportation.",
    ],
    searchPlaceholder: "Rechercher par nom, espèce botanique ou code SKU...",
    allCategories: "Toutes les Catégories",
    allApplications: "Toutes Applications",
    sortLabel: "Trier",
    sortFeatured: "Tri : Sélection",
    sortAlpha: "Tri : Alphabétique",
    showingCount: "Produits affichés",
    clearFilters: "Réinitialiser",
    noResults: "Aucun produit ne correspond à votre recherche.",
    applications: {
      "facial-care": "Soin Visage",
      "hair-care": "Soin Cheveux",
      "body-care": "Soin Corps",
      hammam: "Hammam",
      "traditional-colour-cosmetics": "Couleur Traditionnelle",
    },
  },
  ar: {
    seoTitle: "كتالوج منتجات التجميل المغربية | 16 عائلة منتجات بالجملة",
    seoDescription:
      "تصفح 16 عائلة موثقة من منتجات التجميل المغربية: الأركان، التين الشوكي، الصابون البلدي، الغاسول، النيلة، الزعفران، الزيتون، مرطب الشفاه، اللبان وحبة البركة.",
    eyebrow: "الكتالوج الكامل — 16 عائلة منتجات",
    h1: "منتجات التجميل المغربية والمكونات النباتية",
    intro:
      "صفِّ عائلات المنتجات الـ 16 حسب الفئة أو التطبيق التجميلي أو البحث المباشر، وأضف اختياراتك إلى قائمة التسعير.",
    editorialTitle: "كيفية بناء تشكيلة متكاملة من منتجات التجميل المغربية",
    editorialParagraphs: [
      "يبني المشترون المحترفون تشكيلاتهم عادةً عبر أربعة محاور: الزيوت النباتية المعصورة على البارد، ومنتجات الحمام المغربي (الصابون البلدي والغاسول والتبريمة وكيس الحمام)، والمياه الزهرية، والمساحيق والمنتجات المتخصصة مثل النيلة والعكر الفاسي والسدر والزعفران ومرطب الشفاه بالأركان وزيت اللبان العطري.",
      "يساعد الفصل بين المواد الخام بالجملة والمنتجات النهائية والإكسسوارات النسيجية على تبسيط التخليص الجمركي وإعداد وثائق الجودة (COA وTDS وSDS وINCI).",
    ],
    searchPlaceholder: "ابحث بالاسم أو الاسم العلمي أو رمز SKU...",
    allCategories: "جميع الفئات الخمس",
    allApplications: "جميع التطبيقات",
    sortLabel: "ترتيب",
    sortFeatured: "الترتيب: المميزة",
    sortAlpha: "الترتيب: أبجدي",
    showingCount: "المنتجات المعروضة",
    clearFilters: "مسح الفلاتر",
    noResults: "لم يتم العثور على منتجات مطابقة.",
    applications: {
      "facial-care": "العناية بالوجه",
      "hair-care": "العناية بالشعر",
      "body-care": "العناية بالجسم",
      hammam: "الحمام المغربي",
      "traditional-colour-cosmetics": "ألوان التجميل التقليدية",
    },
  },
  es: {
    seoTitle: "Catálogo de Productos de Belleza Marroquíes | 16 Familias B2B",
    seoDescription:
      "Explore 16 familias verificadas de belleza marroquí: Argán, Higo Chumbo, Jabón Negro, Ghassoul, Nila, Azafrán, Oliva, Bálsamo Labial, Incienso y Comino Negro.",
    eyebrow: "Catálogo Completo de 16 Familias",
    h1: "Productos de Belleza Marroquíes e Ingredientes Botánicos",
    intro:
      "Filtre nuestras 16 familias por categoría, aplicación cosmética o búsqueda y añádalas directamente a su lista de presupuesto.",
    editorialTitle: "Cómo Estructurar un Surtido Profesional de Belleza Marroquí",
    editorialParagraphs: [
      "Los compradores B2B estructuran su surtido en cuatro pilares: aceites botánicos prensados en frío, ritual de hammam (Jabón Negro, Ghassoul, Tabrima, Guante Kessa), agua floral de rosa y polvos o especialidades tradicionales (Nila, Aker Fassi, Sidr, Azafrán, Bálsamo labial de argán e Incienso).",
      "Separar materias primas a granel de productos terminados y accesorios textiles agiliza la documentación aduanera (COA, TDS, SDS, INCI).",
    ],
    searchPlaceholder: "Buscar por nombre, especie botánica o SKU...",
    allCategories: "Todas las Categorías",
    allApplications: "Todas las Aplicaciones",
    sortLabel: "Ordenar",
    sortFeatured: "Orden: Destacados",
    sortAlpha: "Orden: Alfabético",
    showingCount: "Productos mostrados",
    clearFilters: "Limpiar filtros",
    noResults: "No se encontraron productos con estos filtros.",
    applications: {
      "facial-care": "Cuidado Facial",
      "hair-care": "Cuidado Capilar",
      "body-care": "Cuidado Corporal",
      hammam: "Hammam",
      "traditional-colour-cosmetics": "Color Tradicional",
    },
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const copy = CATALOG_COPY[appLocale];

  return buildPageMetadata({
    locale: appLocale,
    path: "/products",
    title: copy.seoTitle,
    description: copy.seoDescription,
  });
}

export default async function ProductsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string; category?: string; application?: string }>;
}) {
  const { locale } = await params;
  const sp = await searchParams;
  setRequestLocale(locale);
  const appLocale = locale as AppLocale;
  const copy = CATALOG_COPY[appLocale];
  const tCommon = await getTranslations({ locale: appLocale, namespace: "common" });

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#AE7862]">
          {copy.eyebrow}
        </p>
        <h1 className="heading-page mt-2 text-[#292B28]">{copy.h1}</h1>
        <p className="mt-4 text-base leading-relaxed text-[#696B64]">
          {copy.intro}
        </p>
      </div>

      <div className="mt-8">
        <CatalogClient
          products={ALL_PRODUCTS}
          locale={appLocale}
          initialQuery={sp.q || ""}
          initialCategory={sp.category || "all"}
          initialApplication={sp.application || "all"}
          labels={{
            searchPlaceholder: copy.searchPlaceholder,
            allCategories: copy.allCategories,
            allApplications: copy.allApplications,
            sortLabel: copy.sortLabel,
            sortFeatured: copy.sortFeatured,
            sortAlpha: copy.sortAlpha,
            showingCount: copy.showingCount,
            clearFilters: copy.clearFilters,
            noResults: copy.noResults,
            viewDetails: tCommon("viewDetails"),
            addToQuote: tCommon("addToQuote"),
            addedToQuote: tCommon("addedToQuote"),
            photoPending: tCommon("photoPending"),
            applications: copy.applications,
          }}
        />
      </div>

      <div className="mt-16 rounded-3xl border border-[#DED8CE] bg-[#FAF6F0] p-8">
        <h2 className="heading-section text-[#292B28]">{copy.editorialTitle}</h2>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-[#696B64]">
          {copy.editorialParagraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
