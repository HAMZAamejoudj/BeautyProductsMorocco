import type { AppLocale } from "@/i18n/routing";

export const HOME_COPY: Record<
  AppLocale,
  {
    seoTitle: string;
    seoDescription: string;
    apps: { slug: string; title: string; desc: string }[];
    botanicalItems: { name: string; species: string; text: string; img: string }[];
    collections: { title: string; subtitle: string; items: string[]; href: string }[];
    faqs: { question: string; answer: string }[];
    qualityPoints: string[];
    wholesalePoints: string[];
    privateLabelPoints: string[];
    blackSeedVideo: {
      eyebrow: string;
      title: string;
      description: string;
      points: string[];
      ctaProduct: string;
    };
  }
> = {
  en: {
    seoTitle: "Beauty Products Morocco | 16 Natural Moroccan Beauty Families (B2B)",
    seoDescription:
      "B2B wholesale and private-label Moroccan beauty supplier: 16 verified product families including Argan Oil, Prickly Pear Seed Oil, Black Soap, Ghassoul, Nila, Saffron, and Rose Water.",
    apps: [
      { slug: "facial-care", title: "Face", desc: "Unroasted Argan, Prickly Pear Seed Oil, Rose Water, and Argan Lip Balm." },
      { slug: "hair-care", title: "Hair", desc: "Sidr Leaf Powder, Ghassoul Clay, Black Seed Oil, and conditioning oils." },
      { slug: "body-care", title: "Body", desc: "Moroccan Olive Oil, Cyperus Rotundus Oil, and nourishing body rituals." },
      { slug: "hammam", title: "Hammam", desc: "Savon Beldi Black Soap, Kessa Glove, Ghassoul, and Tabrima Powder." },
      { slug: "traditional-colour-cosmetics", title: "Traditional Beauty", desc: "Blue Nila Powder and Stone, Aker Fassi Powder, and Saffron Threads." },
    ],
    botanicalItems: [
      {
        name: "Argania spinosa",
        species: "Souss-Massa Kernel Oil",
        text: "Cold-pressed strictly from unroasted kernels for cosmetic-grade serums, hair conditioning, and lip balms—never confused with roasted culinary oil.",
        img: "/images/categories/botanical-argan.webp",
      },
      {
        name: "Opuntia ficus-indica",
        species: "Pure Seed Oil",
        text: "Mechanically pressed from cleaned prickly pear seeds rather than flower macerates, positioned for concentrated facial-care formulations.",
        img: "/images/categories/botanical-prickly-pear.webp",
      },
      {
        name: "Rosa damascena",
        species: "Dadès Valley Floral Water",
        text: "Cosmetic-grade floral water with transparent preservative disclosure and batch microbiological testing for mists and clay activation.",
        img: "/images/categories/botanical-rose.webp",
      },
    ],
    collections: [
      {
        title: "Traditional Hammam Spa Capsule",
        subtitle: "Complete 4-step bathhouse protocol for spas and hotels",
        items: ["Moroccan Black Soap (Savon Beldi)", "Moroccan Kessa Exfoliating Glove", "Ghassoul Clay Powder", "Moroccan Tabrima Powder"],
        href: "/applications#hammam",
      },
      {
        title: "Moroccan Botanical Lipid Trio",
        subtitle: "Tiered oil assortment for skincare and haircare brands",
        items: ["Moroccan Argan Oil (Unroasted)", "Prickly Pear Seed Oil", "Black Seed Oil (Nigella sativa)"],
        href: "/categories/botanical-oils",
      },
      {
        title: "Heritage Apothecary and Facial Set",
        subtitle: "Traditional powders paired with modern floral hydration",
        items: ["Moroccan Rose Water", "Blue Nila Powder and Stone", "Aker Fassi Powder", "Lip Balm"],
        href: "/categories/traditional-beauty",
      },
    ],
    qualityPoints: [
      "Batch-matched Certificate of Analysis (COA) and Safety Data Sheet (SDS) on request",
      "Strict INCI naming transparency (e.g., Nigella sativa vs. cumin; pure seed oil vs. macerate)",
      "Honest certification scope—organic claims apply only to certified inputs, never textile gloves",
      "Microbiological screening for aqueous floral waters and milled botanical powders",
    ],
    wholesalePoints: [
      "Consolidated mixed-SKU export orders from Marrakech Sidi Ghanem",
      "Bulk formats from 1 L / 1 kg trials up to 25 L–200 L drums and 25 kg sacks",
      "Clear separation of cosmetic-grade vs. food-grade specifications",
    ],
    privateLabelPoints: [
      "UV-protective amber glass droppers, mist atomizers, and moisture-barrier kraft pouches",
      "Compliant INCI, batch-code, and precaution labeling support",
      "Realistic project MOQs confirmed per container and formula tier",
    ],
    blackSeedVideo: {
      eyebrow: "Botanical Spotlight • Nigella sativa",
      title: "Cold-Pressed Black Seed Oil (Nigella Sativa)",
      description:
        "Mechanically cold-pressed from Nigella sativa seeds—botanically distinct from ordinary culinary cumin (Cuminum cyminum). Supplied at cosmetic grade for scalp conditioning, hair-care blends, and botanical body oils, with batch COA, TDS, SDS, and INCI documentation.",
      points: [
        "100% single-ingredient Nigella Sativa Seed Oil (cosmetic grade)",
        "Mechanical cold pressing without chemical solvents",
        "Available in 30–100 ml amber droppers and 1 L–25 L bulk containers",
      ],
      ctaProduct: "Explore Black Seed Oil",
    },
    faqs: [
      {
        question: "How does Beauty Products Morocco relate to Moroccan Organica?",
        answer:
          "Beauty Products Morocco operates in direct affiliation with Moroccan Organica from Lot 377 N°3/6 Sidi Ghanem Industrial Zone in Marrakesh, with extraction and production facilities in Agadir. We state this shared ownership transparently.",
      },
      {
        question: "Can we combine multiple Moroccan beauty products in one wholesale shipment?",
        answer:
          "Yes. Buyers can mix oils, Black Soap, Ghassoul Clay, Rose Water, Kessa Gloves, and botanical powders in a single consolidated quotation and export order.",
      },
      {
        question: "Do all 16 products carry organic certification?",
        answer:
          "No. Textile accessories like the Kessa Glove, mineral clays, and certain blended traditional preparations are not organically certified agricultural products. Organic documentation is provided strictly for certified batches.",
      },
      {
        question: "What documents are available for international import clearance?",
        answer:
          "Depending on the product, we provide Commercial Invoice, Packing List, Certificate of Origin, INCI declaration, Technical Data Sheet (TDS), Safety Data Sheet (SDS), and batch Certificate of Analysis (COA).",
      },
    ],
  },
  fr: {
    seoTitle: "Beauty Products Morocco | 16 Produits de Beauté Marocains (B2B)",
    seoDescription:
      "Fournisseur B2B et marque blanche au Maroc : 16 familles de produits authentiques (Argan, Figue de Barbarie, Savon Noir, Ghassoul, Nila, Safran, Eau de Rose).",
    apps: [
      { slug: "facial-care", title: "Visage", desc: "Argan non torréfié, Figue de Barbarie, Eau de Rose et Baume à lèvres." },
      { slug: "hair-care", title: "Cheveux", desc: "Poudre de Sidr, Argile Ghassoul, Huile de Nigelle et huiles capillaires." },
      { slug: "body-care", title: "Corps", desc: "Huile d'Olive marocaine, Huile de Souchet Rond et soins corporels." },
      { slug: "hammam", title: "Hammam", desc: "Savon Noir Beldi, Gant Kessa, Ghassoul et Poudre Tabrima." },
      { slug: "traditional-colour-cosmetics", title: "Beauté Traditionnelle", desc: "Nila Bleu (Poudre et Pierre), Aker Fassi et Safran en filaments." },
    ],
    botanicalItems: [
      {
        name: "Argania spinosa",
        species: "Huile de Noyaux Souss-Massa",
        text: "Pressée à froid à partir de noyaux non torréfiés pour sérums, soins capillaires et baumes—distincte de l'huile alimentaire.",
        img: "/images/categories/botanical-argan.webp",
      },
      {
        name: "Opuntia ficus-indica",
        species: "Huile Pure de Pépins",
        text: "Extraite mécaniquement des graines nettoyées, et non par macération de fleurs, pour les gammes visage.",
        img: "/images/categories/botanical-prickly-pear.webp",
      },
      {
        name: "Rosa damascena",
        species: "Eau Florale Vallée du Dadès",
        text: "Qualité cosmétique avec transparence sur le conservateur et contrôle microbiologique par lot.",
        img: "/images/categories/botanical-rose.webp",
      },
    ],
    collections: [
      {
        title: "Capsule Hammam Spa Traditionnel",
        subtitle: "Protocole complet en 4 étapes pour spas et hôtels",
        items: ["Savon Noir Marocain (Beldi)", "Gant Exfoliant Kessa", "Argile de Ghassoul", "Poudre de Tabrima"],
        href: "/applications#hammam",
      },
      {
        title: "Trio Lipidique Botanique",
        subtitle: "Assortiment gradué pour marques visage et cheveux",
        items: ["Huile d'Argan Cosmétique", "Huile de Pépins de Figue de Barbarie", "Huile de Nigelle"],
        href: "/categories/botanical-oils",
      },
      {
        title: "Coffret Apothicaire et Visage",
        subtitle: "Poudres patrimoniales et hydratation florale",
        items: ["Eau de Rose Marocaine", "Nila Bleu (Poudre et Pierre)", "Poudre d'Aker Fassi", "Baume à Lèvres"],
        href: "/categories/traditional-beauty",
      },
    ],
    qualityPoints: [
      "COA par lot et FDS (SDS) fournis sur demande",
      "Transparence INCI stricte (Nigella sativa vs cumin ; huile de pépins pure vs macérât)",
      "Périmètre de certification honnête (aucune certification bio abusive sur le textile)",
      "Contrôle microbiologique sur les eaux florales et poudres",
    ],
    wholesalePoints: [
      "Commandes mixtes consolidées depuis Marrakech Sidi Ghanem",
      "Formats vrac de 1 L / 1 kg aux fûts de 200 L et sacs de 25 kg",
      "Séparation claire entre qualité cosmétique et qualité alimentaire",
    ],
    privateLabelPoints: [
      "Flacons en verre ambré anti-UV, vaporisateurs et sachets kraft barrière",
      "Accompagnement étiquetage INCI, numéro de lot et précautions d'usage",
      "MOQ réalistes confirmés selon le contenant et la formule",
    ],
    blackSeedVideo: {
      eyebrow: "Focus Botanique • Nigella sativa",
      title: "Huile de Nigelle Pressée à Froid (Nigella Sativa)",
      description:
        "Obtenue par pression mécanique à froid des graines de Nigella sativa—distincte du cumin culinaire (Cuminum cyminum). Qualité cosmétique adaptée aux soins du cuir chevelu, bains d'huile capillaires et huiles corporelles, avec COA, TDS, SDS et INCI.",
      points: [
        "100 % Nigella Sativa Seed Oil (qualité cosmétique)",
        "Pression mécanique à froid sans solvants chimiques",
        "Flacons ambrés 30–100 ml et bidons vrac 1 L–25 L",
      ],
      ctaProduct: "Voir l'Huile de Nigelle",
    },
    faqs: [
      {
        question: "Quel est le lien entre Beauty Products Morocco et Moroccan Organica ?",
        answer:
          "Beauty Products Morocco opère en affiliation directe avec Moroccan Organica depuis la Zone Industrielle Sidi Ghanem à Marrakech (Lot 377 N°3/6), avec production à Agadir.",
      },
      {
        question: "Peut-on panacher plusieurs produits dans une même commande ?",
        answer:
          "Oui, les acheteurs B2B peuvent combiner huiles, Savon Noir, Ghassoul, Eau de Rose, gants Kessa et poudres dans un seul devis.",
      },
      {
        question: "Tous les produits sont-ils certifiés biologiques ?",
        answer:
          "Non. Les accessoires textiles comme le gant Kessa ou les argiles minérales ne relèvent pas de la certification biologique agricole.",
      },
      {
        question: "Quels documents export fournissez-vous ?",
        answer:
          "Facture commerciale, liste de colisage, certificat d'origine, déclaration INCI, TDS, FDS (SDS) et COA par lot selon les références.",
      },
    ],
  },
  ar: {
    seoTitle: "Beauty Products Morocco | 16 منتج تجميل مغربي أصيل بالجملة",
    seoDescription:
      "مورد B2B وعلامة خاصة لـ 16 عائلة من منتجات التجميل المغربية: زيت الأركان، التين الشوكي، الصابون البلدي، الغاسول، النيلة، الزعفران وماء الورد.",
    apps: [
      { slug: "facial-care", title: "الوجه", desc: "الأركان غير المحمص، بذور التين الشوكي، ماء الورد ومرطب الشفاه." },
      { slug: "hair-care", title: "الشعر", desc: "مسحوق السدر، طين الغاسول، زيت حبة البركة وزيوت الترطيب." },
      { slug: "body-care", title: "الجسم", desc: "زيت الزيتون المغربي، زيت السعد وزيوت العناية بالجسم." },
      { slug: "hammam", title: "الحمام", desc: "الصابون البلدي، كيس الحمام، الغاسول ومسحوق التبريمة." },
      { slug: "traditional-colour-cosmetics", title: "الجمال التقليدي", desc: "النيلة الزرقاء (مسحوق وحجر)، العكر الفاسي والزعفران." },
    ],
    botanicalItems: [
      {
        name: "Argania spinosa",
        species: "زيت نوى سوس ماسة",
        text: "معصور على البارد من حبات غير محمصة لأمصال الوجه والشعر—مفصول تماماً عن الزيت الغذائي المحمص.",
        img: "/images/categories/botanical-argan.webp",
      },
      {
        name: "Opuntia ficus-indica",
        species: "زيت البذور النقي",
        text: "معصور ميكانيكياً من البذور المنظفة وليس منقوعاً في زيوت أخرى، لتركيبات الوجه المركزة.",
        img: "/images/categories/botanical-prickly-pear.webp",
      },
      {
        name: "Rosa damascena",
        species: "ماء ورد وادي دادس",
        text: "درجة تجميلية مع شفافية في المواد الحافظة وفحص ميكروبيولوجي لكل دفعة.",
        img: "/images/categories/botanical-rose.webp",
      },
    ],
    collections: [
      {
        title: "مجموعة الحمام المغربي المتكاملة",
        subtitle: "بروتوكول من 4 خطوات للمنتجعات والفنادق",
        items: ["الصابون البلدي المغربي", "كيس الحمام المغربي", "طين الغاسول", "مسحوق التبريمة"],
        href: "/applications#hammam",
      },
      {
        title: "ثلاثي الزيوت النباتية المغربية",
        subtitle: "تشكيلة متدرجة لعلامات البشرة والشعر",
        items: ["زيت الأركان التجميلي", "زيت بذور التين الشوكي", "زيت حبة البركة"],
        href: "/categories/botanical-oils",
      },
      {
        title: "مجموعة التراث والعناية بالوجه",
        subtitle: "مساحيق تراثية مع ترطيب زهري حديث",
        items: ["ماء الورد المغربي", "مسحوق وحجر النيلة", "مسحوق العكر الفاسي", "مرطب الشفاه"],
        href: "/categories/traditional-beauty",
      },
    ],
    qualityPoints: [
      "شهادة التحليل (COA) وصحيفة السلامة (SDS) لكل دفعة عند الطلب",
      "شفافية تامة في أسماء INCI (حبة البركة مقابل الكمون؛ زيت البذور النقي مقابل المنقوع)",
      "صدق في نطاق الشهادات العضوية دون تعميمها على الإكسسوارات النسيجية",
      "فحوصات ميكروبيولوجية للمنتجات المائية والمساحيق النباتية",
    ],
    wholesalePoints: [
      "طلبات تصدير مختلطة وموحدة من مكتب سيدي غانم بمراكش",
      "أحجام جملة من 1 لتر / 1 كجم حتى البراميل الصناعية 200 لتر",
      "فصل واضح بين المواصفات التجميلية والغذائية",
    ],
    privateLabelPoints: [
      "قوارير زجاجية عنبرية واقية من الأشعة وأكياس كرافت عازلة للرطوبة",
      "دعم تصميم الملصقات وفق متطلبات INCI وأرقام الدفعات",
      "حدود طلب دنيا واقعية حسب العبوة والتركيبة",
    ],
    blackSeedVideo: {
      eyebrow: "إضاءة نباتية • Nigella sativa",
      title: "زيت حبة البركة المعصور على البارد (Nigella Sativa)",
      description:
        "زيت بذور Nigella sativa المعصور ميكانيكياً على البارد—وهو نبات مختلف تماماً عن الكمون العادي. يتوفر بدرجة تجميلية لتركيبات العناية بفروة الرأس والشعر وزيوت الجسم مع وثائق COA وTDS وSDS وINCI.",
      points: [
        "زيت حبة البركة النقي 100% (Nigella Sativa Seed Oil)",
        "عصر ميكانيكي على البارد دون مذيبات كيميائية",
        "متوفر في قوارير عنبرية 30–100 مل وعبوات جملة 1–25 لتر",
      ],
      ctaProduct: "اكتشف زيت حبة البركة",
    },
    faqs: [
      {
        question: "ما العلاقة بين Beauty Products Morocco و Moroccan Organica؟",
        answer:
          "تعمل المنصة بشراكة مباشرة مع Moroccan Organica من الحي الصناعي سيدي غانم بمراكش (القطعة 377 رقم 3/6)، مع منشآت الإنتاج في أكادير.",
      },
      {
        question: "هل يمكن دمج عدة منتجات في شحنة جملة واحدة؟",
        answer:
          "نعم، يمكنكم الجمع بين الزيوت والصابون البلدي والغاسول وماء الورد وكيس الحمام والمساحيق في طلب تسعير واحد.",
      },
      {
        question: "هل جميع المنتجات الـ 16 حاصلة على شهادة عضوية؟",
        answer:
          "لا، فالإكسسوارات النسيجية مثل كيس الحمام والطين المعدني لا تخضع للشهادات العضوية الزراعية، وتُقدم الشهادات العضوية فقط للدفعات المعتمدة.",
      },
      {
        question: "ما هي وثائق التصدير المتوفرة؟",
        answer:
          "نوفر الفاتورة التجارية، قائمة التعبئة، شهادة المنشأ، بيان INCI، وصحائف TDS وSDS وCOA حسب كل منتج.",
      },
    ],
  },
  es: {
    seoTitle: "Beauty Products Morocco | 16 Productos de Belleza Marroquíes (B2B)",
    seoDescription:
      "Proveedor B2B y marca blanca en Marruecos: 16 familias auténticas incluyendo Argán, Higo Chumbo, Jabón Negro, Ghassoul, Nila, Azafrán y Agua de Rosa.",
    apps: [
      { slug: "facial-care", title: "Rostro", desc: "Argán sin tostar, Semilla de Higo Chumbo, Agua de Rosa y Bálsamo Labial." },
      { slug: "hair-care", title: "Cabello", desc: "Polvo de Sidr, Arcilla Ghassoul, Comino Negro y aceites capilares." },
      { slug: "body-care", title: "Cuerpo", desc: "Aceite de Oliva marroquí, Juncia Redonda y aceites corporales." },
      { slug: "hammam", title: "Hammam", desc: "Jabón Negro Beldi, Guante Kessa, Ghassoul y Polvo Tabrima." },
      { slug: "traditional-colour-cosmetics", title: "Belleza Tradicional", desc: "Nila Azul (Polvo y Piedra), Aker Fassi y Azafrán en hebras." },
    ],
    botanicalItems: [
      {
        name: "Argania spinosa",
        species: "Aceite de Souss-Massa",
        text: "Prensado en frío de semillas sin tostar para sérums faciales y capilares—distinto del aceite culinario.",
        img: "/images/categories/botanical-argan.webp",
      },
      {
        name: "Opuntia ficus-indica",
        species: "Aceite Puro de Semilla",
        text: "Prensado mecánicamente de semillas limpias, no macerado de flores, para líneas faciales.",
        img: "/images/categories/botanical-prickly-pear.webp",
      },
      {
        name: "Rosa damascena",
        species: "Agua Floral Valle del Dadès",
        text: "Grado cosmético con transparencia en conservantes y control microbiológico por lote.",
        img: "/images/categories/botanical-rose.webp",
      },
    ],
    collections: [
      {
        title: "Cápsula Hammam Spa Tradicional",
        subtitle: "Protocolo completo de 4 pasos para spas y hoteles",
        items: ["Jabón Negro Marroquí", "Guante Exfoliante Kessa", "Arcilla Ghassoul", "Polvo de Tabrima"],
        href: "/applications#hammam",
      },
      {
        title: "Trío Lipídico Botánico",
        subtitle: "Surtido escalonado para marcas faciales y capilares",
        items: ["Aceite de Argán Cosmético", "Aceite de Semilla de Higo Chumbo", "Aceite de Comino Negro"],
        href: "/categories/botanical-oils",
      },
      {
        title: "Set Boticario y Facial",
        subtitle: "Polvos patrimoniales con hidratación floral",
        items: ["Agua de Rosa Marroquí", "Nila Azul (Polvo y Piedra)", "Polvo de Aker Fassi", "Bálsamo Labial"],
        href: "/categories/traditional-beauty",
      },
    ],
    qualityPoints: [
      "COA por lote y SDS disponibles bajo solicitud",
      "Transparencia INCI estricta (Nigella sativa vs. comino; semilla pura vs. macerado)",
      "Alcance honesto de certificaciones (sin aplicar sello orgánico a guantes textiles)",
      "Control microbiológico en aguas florales y polvos",
    ],
    wholesalePoints: [
      "Pedidos mixtos consolidados desde Marrakech Sidi Ghanem",
      "Formatos desde 1 L / 1 kg hasta bidones de 200 L y sacos de 25 kg",
      "Separación clara entre grado cosmético y alimentario",
    ],
    privateLabelPoints: [
      "Frascos ámbar anti-UV, pulverizadores y bolsas kraft barrera",
      "Soporte para etiquetado INCI, lote y precauciones",
      "MOQ realistas confirmados según envase y fórmula",
    ],
    blackSeedVideo: {
      eyebrow: "Enfoque Botánico • Nigella sativa",
      title: "Aceite de Comino Negro Prensado en Frío (Nigella Sativa)",
      description:
        "Prensado mecánicamente en frío a partir de semillas de Nigella sativa—botánicamente distinta del comino común (Cuminum cyminum). Suministrado en grado cosmético para cuidado capilar y corporal con documentación COA, TDS, SDS e INCI.",
      points: [
        "100 % Nigella Sativa Seed Oil (grado cosmético)",
        "Prensado mecánico en frío sin disolventes químicos",
        "Frascos ámbar de 30–100 ml y envases a granel de 1 L–25 L",
      ],
      ctaProduct: "Ver Aceite de Comino Negro",
    },
    faqs: [
      {
        question: "¿Cuál es la relación entre Beauty Products Morocco y Moroccan Organica?",
        answer:
          "Operamos en afiliación directa con Moroccan Organica desde la Zona Industrial Sidi Ghanem en Marrakech (Lot 377 N°3/6), con planta en Agadir.",
      },
      {
        question: "¿Se pueden combinar varios productos en un pedido mayorista?",
        answer:
          "Sí, puede combinar aceites, Jabón Negro, Ghassoul, Agua de Rosa, guantes Kessa y polvos en una sola cotización.",
      },
      {
        question: "¿Tienen certificación orgánica los 16 productos?",
        answer:
          "No. Accesorios textiles como el guante Kessa o arcillas minerales no son productos agrícolas orgánicos.",
      },
      {
        question: "¿Qué documentos de exportación facilitan?",
        answer:
          "Factura comercial, lista de empaque, certificado de origen, declaración INCI, TDS, SDS y COA por lote según producto.",
      },
    ],
  },
};

