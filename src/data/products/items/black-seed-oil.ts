import type { ProductRecord } from "../types";

export const BLACK_SEED_OIL: ProductRecord = {
    id: "prod-16",
    slug: "black-seed-oil",
    skuPrefix: "BPM-BSO",
    botanicalOrMaterialName: "Nigella sativa Seed Oil",
    primaryCategory: "botanical-oils",
    categories: ["botanical-oils", "hair-care", "hammam-body-care"],
    applications: ["hair-care", "body-care", "facial-care"],
    formatType: "oil",
    featured: true,
    hasAuthenticPhoto: true,
    images: ["/images/products/black-seed-oil.webp"],
    packagingOptions: [
      "30ml / 50ml / 100ml Amber Glass Bottle",
      "1L / 5L / 25L Bulk Container",
    ],
    relatedSlugs: ["moroccan-argan-oil", "sidr-powder", "moroccan-olive-oil"],
    relatedArticleSlugs: ["black-seed-oil-composition-extraction-beauty", "moroccan-botanical-hair-care-collection"],
    locales: {
      en: {
        name: "Black Seed Oil (Nigella Sativa)",
        h1: "Black Seed Oil (Nigella Sativa) for Skin and Hair Care",
        seoTitle: "Black Seed Oil (Nigella Sativa) | Bulk and Wholesale Supplier",
        seoDescription:
          "Cold-pressed Nigella sativa (Black Seed / Habba Sawda) oil in bulk and private label for hair-care, scalp blends, and body-care lines.",
        shortDescription:
          "Cold-pressed Nigella sativa seed oil (distinct from culinary cumin) for scalp conditioning, hair oils, and body-care blends.",
        overview: [
          "Black Seed Oil (INCI: Nigella Sativa Seed Oil) is cold-pressed from the tiny black seeds of Nigella sativa (commonly known in Arabic as Habba Sawda or Habbat Al-Baraka). It is botanically distinct from ordinary culinary cumin (Cuminum cyminum).",
          "Valued in hair-care and body-care formulations for its distinctive spicy-herbaceous aroma and rich linoleic/oleic fatty-acid profile, Nigella sativa oil also naturally contains characteristic compounds such as thymoquinone—whose exact level varies by seed origin and harvest and is only quoted when supported by batch laboratory analysis.",
        ],
        originAndIdentity:
          "Cold-pressed from cleaned Nigella sativa seeds; seed origin confirmed on batch documentation.",
        compositionAndGrade:
          "100% single-ingredient Nigella sativa seed oil, cosmetic grade. Rich in unsaturated fatty acids; thymoquinone content confirmed only when batch-tested.",
        extractionOrPreparation:
          "Mechanical cold pressing of Nigella sativa seeds followed by fine filtration without solvent extraction.",
        cosmeticApplications: [
          {
            title: "Scalp and Hair Conditioning Blends",
            description:
              "Blended with Argan Oil or Olive Oil in pre-wash scalp and strand conditioning treatments.",
          },
          {
            title: "Botanical Body and Beard Oils",
            description:
              "Used in targeted body-care and grooming oil formulations for dry skin.",
          },
        ],
        characteristicsAndBenefits: [
          "Strictly identified by botanical name Nigella sativa (not Cuminum cyminum).",
          "Cold-pressed mechanical extraction preserves natural dark amber color and characteristic spicy aroma.",
          "Pairs seamlessly with Sidr Powder and Argan Oil in botanical hair-care lines.",
        ],
        formatsAndPackaging: [
          "Private Label: 30 ml, 50 ml, and 100 ml amber glass dropper or pump bottles.",
          "Bulk: 1 L, 5 L, and 25 L sealed containers.",
        ],
        qualityAndDocumentation: [
          "Batch COA, TDS, SDS, INCI declaration, and Certificate of Origin.",
        ],
        wholesalePurchasing: [
          "Bulk supply from 1 L and 5 L jerrycans up to commercial drums, or mixed-product orders.",
        ],
        privateLabelOptions: [
          "Custom amber glass bottles and secondary cartons with compliant cosmetic labeling.",
        ],
        usageAndPrecautions: [
          "External cosmetic use only. Do not make unsupported medical, hair-regrowth, or disease-treatment claims.",
          "Because Black Seed Oil is naturally aromatic, perform a patch test on sensitive skin or blend with milder carrier oils.",
        ],
        storageGuidelines:
          "Store in dark, airtight containers below 20–25°C away from heat and sunlight.",
        specs: [
          { label: "INCI Name", value: "Nigella Sativa Seed Oil" },
          { label: "Botanical Species", value: "Nigella sativa (not Cuminum cyminum)" },
          { label: "Extraction", value: "Mechanical Cold Pressing" },
          { label: "Appearance", value: "Dark golden-amber to brownish-green liquid" },
          { label: "Aroma", value: "Characteristic warm, spicy-herbaceous note" },
        ],
        faqs: [
          {
            question: "Is Black Seed Oil the same as regular cumin oil?",
            answer:
              "No. Black Seed Oil comes from Nigella sativa, which is botanically unrelated to ordinary culinary cumin (Cuminum cyminum).",
          },
          {
            question: "Can we market Black Seed Oil as a hair-loss cure?",
            answer:
              "No. Cosmetic regulations prohibit medical or disease-treatment claims. Market it as a nourishing scalp and hair-conditioning botanical oil.",
          },
        ],
        imageAlt: "Cold-pressed Nigella sativa Black Seed Oil in amber bottle",
      },
      fr: {
        name: "Huile de nigelle",
        h1: "Huile de Nigelle (Nigella Sativa) pour Soins Peau et Cheveux",
        seoTitle: "Huile de Nigelle (Nigella Sativa) | Fournisseur Grossiste",
        seoDescription:
          "Huile de graines de Nigella sativa pressée à froid en vrac et marque blanche pour soins capillaires, cuir chevelu et corps.",
        shortDescription:
          "Huile de graines de Nigella sativa pressée à froid (distincte du cumin culinaire) pour soins du cuir chevelu, des cheveux et du corps.",
        overview: [
          "L'huile de nigelle (INCI : Nigella Sativa Seed Oil) est pressée à froid à partir des graines de Nigella sativa (distincte du cumin Cuminum cyminum). Elle est appréciée en cosmétique pour les soins du cuir chevelu, les huiles capillaires et les mélanges corporels.",
        ],
        originAndIdentity: "Graines de Nigella sativa pressées à froid ; origine confirmée par lot.",
        compositionAndGrade: "100 % huile de Nigella sativa, qualité cosmétique.",
        extractionOrPreparation: "Pression mécanique à froid et filtration sans solvant.",
        cosmeticApplications: [
          { title: "Soins Cuir Chevelu et Cheveux", description: "Associée à l'huile d'argan en bain d'huile avant-shampooing." },
          { title: "Huiles Corps et Barbe", description: "Apporte une note épicée caractéristique aux soins masculins et corporels." },
        ],
        characteristicsAndBenefits: [
          "Identification botanique stricte Nigella sativa.",
          "Extraction mécanique à froid.",
        ],
        formatsAndPackaging: [
          "Marque blanche : flacons ambrés 30 ml, 50 ml et 100 ml.",
          "Vrac : bidons 1 L, 5 L et 25 L.",
        ],
        qualityAndDocumentation: ["COA par lot, TDS, SDS, INCI et Certificat d'Origine."],
        wholesalePurchasing: ["Disponible dès 1 L et 5 L en vrac."],
        privateLabelOptions: ["Flacons ambrés et étuis personnalisés conformes."],
        usageAndPrecautions: ["Usage externe uniquement. Ne pas revendiquer de traitement médical ni de repousse garantie."],
        storageGuidelines: "Conserver au frais (< 25 °C) à l'abri de la lumière.",
        specs: [
          { label: "Nom INCI", value: "Nigella Sativa Seed Oil" },
          { label: "Espèce", value: "Nigella sativa" },
          { label: "Extraction", value: "Pression mécanique à froid" },
        ],
        faqs: [
          {
            question: "L'huile de nigelle est-elle identique à l'huile de cumin ?",
            answer: "Non, Nigella sativa est une espèce botanique totalement distincte du cumin culinaire.",
          },
        ],
        imageAlt: "Flacon d'huile de nigelle Nigella sativa",
      },
      ar: {
        name: "زيت حبة البركة (الحبة السوداء)",
        h1: "زيت حبة البركة (Nigella Sativa) للعناية بالبشرة والشعر",
        seoTitle: "زيت حبة البركة (الحبة السوداء) | توريد بالجملة",
        seoDescription:
          "زيت حبة البركة (Nigella sativa) المعصور على البارد بالجملة والعلامة الخاصة للعناية بالشعر وفروة الرأس والجسم.",
        shortDescription:
          "زيت بذور حبة البركة (Nigella sativa) المعصور على البارد للعناية بفروة الرأس والشعر والجسم.",
        overview: [
          "يُعصر زيت حبة البركة (INCI: Nigella Sativa Seed Oil) على البارد من بذور نبات Nigella sativa، وهو نبات مختلف تماماً عن الكمون العادي. ويُستخدم على نطاق واسع في تركيبات العناية بفروة الرأس والشعر وزيوت الجسم، مع الإشارة إلى مركب الثيموكينون فقط عند توفر تحليل مختبري للدفعة.",
        ],
        originAndIdentity: "بذور Nigella sativa معصورة على البارد مع توثيق المنشأ لكل دفعة.",
        compositionAndGrade: "زيت حبة البركة النقي 100% بالدرجة التجميلية.",
        extractionOrPreparation: "عصر ميكانيكي على البارد وترشيح دقيق دون مذيبات.",
        cosmeticApplications: [
          { title: "العناية بالشعر وفروة الرأس", description: "يُدمج مع زيت الأركان في حمامات الزيت قبل الغسل." },
          { title: "زيوت الجسم واللحية", description: "يدخل في خلطات العناية بالبشرة الجافة." },
        ],
        characteristicsAndBenefits: [
          "تمييز علمي واضح عن الكمون العادي.",
          "عصر على البارد يحافظ على اللون العنبري الداكن والرائحة المميزة.",
        ],
        formatsAndPackaging: [
          "العلامة الخاصة: قوارير عنبرية 30 و50 و100 مل.",
          "الجملة: عبوات 1 و5 و25 لتر.",
        ],
        qualityAndDocumentation: ["شهادة COA، TDS، SDS، بيان INCI وشهادة المنشأ."],
        wholesalePurchasing: ["متاح من 1 لتر و5 لتر بالجملة."],
        privateLabelOptions: ["قوارير زجاجية عنبرية وملصقات متوافقة."],
        usageAndPrecautions: ["للاستعمال التجميلي الخارجي فقط دون ادعاءات طبية أو علاج تساقط الشعر."],
        storageGuidelines: "يُحفظ في عبوات داكنة محكمة أقل من 25°م.",
        specs: [
          { label: "الاسم العلمي (INCI)", value: "Nigella Sativa Seed Oil" },
          { label: "النوع النباتي", value: "Nigella sativa" },
          { label: "الاستخلاص", value: "عصر ميكانيكي على البارد" },
        ],
        faqs: [
          {
            question: "هل زيت حبة البركة هو نفسه زيت الكمون؟",
            answer: "لا، حبة البركة (Nigella sativa) نبات مختلف تماماً عن الكمون الغذائي.",
          },
        ],
        imageAlt: "زيت حبة البركة المعصور على البارد",
      },
      es: {
        name: "Aceite de comino negro (Nigella sativa)",
        h1: "Aceite de Comino Negro (Nigella Sativa) para Piel y Cabello",
        seoTitle: "Aceite de Comino Negro (Nigella Sativa) | Proveedor Mayorista",
        seoDescription:
          "Aceite de Nigella sativa prensado en frío a granel y marca blanca para cuidado capilar, cuero cabelludo y cuerpo.",
        shortDescription:
          "Aceite de semillas de Nigella sativa prensado en frío (distinto del comino culinario) para cabello y cuidado corporal.",
        overview: [
          "El aceite de comino negro (INCI: Nigella Sativa Seed Oil) se prensa en frío de semillas de Nigella sativa, botánicamente distinta del comino común. Se valora en aceites capilares y corporales.",
        ],
        originAndIdentity: "Semillas de Nigella sativa prensadas en frío.",
        compositionAndGrade: "100 % aceite de semilla de Nigella sativa de grado cosmético.",
        extractionOrPreparation: "Prensado mecánico en frío y filtración.",
        cosmeticApplications: [
          { title: "Cuidado Capilar", description: "Combinado con aceite de argán en tratamientos prelavado." },
        ],
        characteristicsAndBenefits: [
          "Identificación botánica precisa Nigella sativa.",
          "Extracción en frío sin disolventes.",
        ],
        formatsAndPackaging: [
          "Marca Blanca: frascos ámbar de 30 ml, 50 ml y 100 ml.",
          "Granel: envases de 1 L, 5 L y 25 L.",
        ],
        qualityAndDocumentation: ["COA por lote, TDS, SDS, INCI y Certificado de Origen."],
        wholesalePurchasing: ["Disponible desde 1 L y 5 L a granel."],
        privateLabelOptions: ["Frascos ámbar personalizados."],
        usageAndPrecautions: ["Solo uso externo. Evitar afirmaciones médicas o de crecimiento capilar."],
        storageGuidelines: "Conservar cerrado y protegido de la luz (< 25 °C).",
        specs: [
          { label: "Nombre INCI", value: "Nigella Sativa Seed Oil" },
          { label: "Especie", value: "Nigella sativa" },
          { label: "Extracción", value: "Prensado mecánico en frío" },
        ],
        faqs: [
          {
            question: "¿Es igual al comino culinario?",
            answer: "No, Nigella sativa es una especie distinta al comino común.",
          },
        ],
        imageAlt: "Aceite de comino negro Nigella sativa",
      },
    },
};
