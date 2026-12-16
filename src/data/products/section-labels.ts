import type { AppLocale } from "@/i18n/routing";

export const PRODUCT_SECTION_LABELS: Record<
  AppLocale,
  {
    home: string;
    products: string;
    navOverview: string;
    navSpecs: string;
    navApps: string;
    navFormats: string;
    navQuality: string;
    navWholesale: string;
    navSafety: string;
    navFaq: string;
    overviewTitle: string;
    originLabel: string;
    compositionLabel: string;
    extractionLabel: string;
    specsTitle: string;
    appsTitle: string;
    characteristicsTitle: string;
    formatsTitle: string;
    qualityTitle: string;
    wholesaleTitle: string;
    privateLabelTitle: string;
    usageTitle: string;
    storageLabel: string;
    faqTitle: string;
    relatedProductsTitle: string;
    relatedArticlesTitle: string;
    ctaTitle: string;
    ctaSubtitle: string;
    selectPackaging: string;
    selectFormat: string;
    presentation: string;
    appearance: string;
    handling: string;
    intendedUse: string;
    packaging: string;
    documentation: string;
  }
> = {
  en: {
    home: "Home",
    products: "Products",
    navOverview: "Overview",
    navSpecs: "Specifications",
    navApps: "Applications",
    navFormats: "Formats and Packaging",
    navQuality: "Quality and Docs",
    navWholesale: "Wholesale and Private Label",
    navSafety: "Usage and Storage",
    navFaq: "FAQ",
    overviewTitle: "Product Overview and Botanical Identity",
    originLabel: "Origin and Identity",
    compositionLabel: "Composition and Grade",
    extractionLabel: "Extraction / Preparation",
    specsTitle: "Technical Specifications",
    appsTitle: "Cosmetic Applications",
    characteristicsTitle: "Key Characteristics and Verified Properties",
    formatsTitle: "Product Formats and Packaging",
    qualityTitle: "Quality and Documentation",
    wholesaleTitle: "Wholesale Purchasing",
    privateLabelTitle: "Private Label Services",
    usageTitle: "Usage, Precautions and Storage",
    storageLabel: "Storage Guidelines",
    faqTitle: "Frequently Asked Questions",
    relatedProductsTitle: "Complementary Moroccan Products",
    relatedArticlesTitle: "Related Educational Guides",
    ctaTitle: "Ready to Request Pricing or Samples?",
    ctaSubtitle:
      "Add this product to your quotation shortlist or send your target quantities and destination country directly to our Marrakech export team.",
    selectPackaging: "Select Packaging / Format",
    selectFormat: "Select Product Format",
    presentation: "Presentation",
    appearance: "Appearance",
    handling: "Handling",
    intendedUse: "Intended Use",
    packaging: "Packaging",
    documentation: "Documentation",
  },
  fr: {
    home: "Accueil",
    products: "Produits",
    navOverview: "Aperçu",
    navSpecs: "Spécifications",
    navApps: "Applications",
    navFormats: "Formats et Packaging",
    navQuality: "Qualité et Docs",
    navWholesale: "Gros et Marque Blanche",
    navSafety: "Usage et Stockage",
    navFaq: "FAQ",
    overviewTitle: "Présentation et Identité Produit",
    originLabel: "Origine et Identité",
    compositionLabel: "Composition et Qualité",
    extractionLabel: "Extraction / Préparation",
    specsTitle: "Spécifications Techniques",
    appsTitle: "Applications Cosmétiques",
    characteristicsTitle: "Caractéristiques Clés",
    formatsTitle: "Formats et Conditionnements",
    qualityTitle: "Qualité et Documentation",
    wholesaleTitle: "Achat en Gros",
    privateLabelTitle: "Options Marque Blanche",
    usageTitle: "Précautions d'Usage et Stockage",
    storageLabel: "Conseils de Conservation",
    faqTitle: "Questions Fréquentes",
    relatedProductsTitle: "Produits Complémentaires",
    relatedArticlesTitle: "Guides Éditoriaux Associés",
    ctaTitle: "Besoin d'un Devis ou d'Échantillons ?",
    ctaSubtitle:
      "Ajoutez cette référence à votre liste de devis ou transmettez vos quantités à notre équipe export à Marrakech.",
    selectPackaging: "Sélectionner le Conditionnement",
    selectFormat: "Sélectionner le Format",
    presentation: "Présentation",
    appearance: "Aspect",
    handling: "Manipulation",
    intendedUse: "Usage Prévu",
    packaging: "Conditionnement",
    documentation: "Documentation",
  },
  ar: {
    home: "الرئيسية",
    products: "المنتجات",
    navOverview: "نظرة عامة",
    navSpecs: "المواصفات",
    navApps: "التطبيقات",
    navFormats: "الصيغ والتغليف",
    navQuality: "الجودة والوثائق",
    navWholesale: "الجملة والعلامة الخاصة",
    navSafety: "الاستخدام والتخزين",
    navFaq: "الأسئلة الشائعة",
    overviewTitle: "نظرة شاملة وهوية المنتج",
    originLabel: "المنشأ والهوية",
    compositionLabel: "التركيبة والدرجة",
    extractionLabel: "الاستخلاص أو التحضير",
    specsTitle: "المواصفات الفنية",
    appsTitle: "التطبيقات التجميلية",
    characteristicsTitle: "الخصائص الأساسية الموثقة",
    formatsTitle: "الصيغ وخيارات التغليف",
    qualityTitle: "الجودة والوثائق الفنية",
    wholesaleTitle: "الشراء بالجملة",
    privateLabelTitle: "خيارات العلامة الخاصة",
    usageTitle: "الاستخدام والاحتياطات والتخزين",
    storageLabel: "إرشادات التخزين",
    faqTitle: "الأسئلة الشائعة حول المنتج",
    relatedProductsTitle: "منتجات مغربية مكملة",
    relatedArticlesTitle: "مقالات وأدلة ذات صلة",
    ctaTitle: "هل أنت مستعد لطلب عرض سعر أو عينة؟",
    ctaSubtitle:
      "أضف هذا المنتج إلى قائمة التسعير أو أرسل الكميات المطلوبة وبلد الوجهة مباشرة إلى فريق التصدير في مراكش.",
    selectPackaging: "اختر التغليف / الصيغة",
    selectFormat: "اختر صيغة المنتج",
    presentation: "التقديم",
    appearance: "المظهر",
    handling: "طريقة التعامل",
    intendedUse: "الاستخدام المقصود",
    packaging: "التغليف",
    documentation: "الوثائق",
  },
  es: {
    home: "Inicio",
    products: "Productos",
    navOverview: "Resumen",
    navSpecs: "Especificaciones",
    navApps: "Aplicaciones",
    navFormats: "Formatos y Envases",
    navQuality: "Calidad y Docs",
    navWholesale: "Mayorista y Marca Blanca",
    navSafety: "Uso y Almacenaje",
    navFaq: "FAQ",
    overviewTitle: "Descripción General e Identidad",
    originLabel: "Origen e Identidad",
    compositionLabel: "Composición y Grado",
    extractionLabel: "Extracción / Preparación",
    specsTitle: "Especificaciones Técnicas",
    appsTitle: "Aplicaciones Cosméticas",
    characteristicsTitle: "Características Clave",
    formatsTitle: "Formatos y Envases",
    qualityTitle: "Calidad y Documentación",
    wholesaleTitle: "Compra al por Mayor",
    privateLabelTitle: "Servicios de Marca Blanca",
    usageTitle: "Uso, Precauciones y Almacenamiento",
    storageLabel: "Guía de Almacenamiento",
    faqTitle: "Preguntas Frecuentes",
    relatedProductsTitle: "Productos Complementarios",
    relatedArticlesTitle: "Guías Relacionadas",
    ctaTitle: "¿Listo para Solicitar Presupuesto o Muestras?",
    ctaSubtitle:
      "Añada este producto a su lista de presupuesto o envíe sus cantidades y país de destino a nuestro equipo en Marrakech.",
    selectPackaging: "Seleccionar Envase / Formato",
    selectFormat: "Seleccionar Formato",
    presentation: "Presentación",
    appearance: "Aspecto",
    handling: "Manejo",
    intendedUse: "Uso Previsto",
    packaging: "Envase",
    documentation: "Documentación",
  },
};

