import type { ProductRecord } from "../types";

export const MOROCCAN_ROSE_WATER: ProductRecord = {
    id: "prod-08",
    slug: "moroccan-rose-water",
    skuPrefix: "BPM-RSW",
    botanicalOrMaterialName: "Rosa damascena Flower Water",
    primaryCategory: "facial-care",
    categories: ["facial-care", "traditional-beauty"],
    applications: ["facial-care", "hammam"],
    formatType: "hydrosol",
    featured: true,
    hasAuthenticPhoto: true,
    images: ["/images/products/moroccan-rose-water.webp"],
    packagingOptions: [
      "50ml / 100ml / 200ml Mist Spray Glass Bottle",
      "1L / 5L / 25L Bulk Jerrycan",
    ],
    relatedSlugs: ["ghassoul-clay", "aker-fassi-powder", "prickly-pear-seed-oil"],
    relatedArticleSlugs: ["moroccan-rose-water-hydrosol-vs-formulated", "product-documentation-guide"],
    locales: {
      en: {
        name: "Moroccan Rose Water",
        h1: "Moroccan Rose Water for Beauty and Skincare Collections",
        seoTitle: "Moroccan Rose Water | Floral Cosmetic Ingredient Supply",
        seoDescription:
          "Cosmetic-grade Moroccan Rosa damascena floral water for facial mists, clay-mask activation, and private-label skincare. Microbiological and preservative transparency.",
        shortDescription:
          "Aromatic Rosa damascena cosmetic floral water for facial toning mists and clay-mask mixing, with clear preservation documentation.",
        overview: [
          "Moroccan Rose Water is closely associated with the Dadès Valley (Kelaat M'Gouna) harvest of Rosa damascena. In B2B cosmetic supply, buyers must distinguish between unpreserved pure steam-distilled hydrosols (which require strict cold-chain or rapid use) and cosmetic-grade floral waters stabilized with an approved preservative system for commercial shelf life.",
          "We supply cosmetic-grade Moroccan Rose Water clearly labeled as cosmetic-grade (distinct from food-grade culinary rose water), with transparent INCI disclosure regarding preservative status and microbiological batch testing.",
        ],
        originAndIdentity:
          "Derived from Rosa damascena blossoms harvested in Morocco's Dadès Valley / Kelaat M'Gouna rose-growing region.",
        compositionAndGrade:
          "Cosmetic-grade Rosa damascena flower water. Exact INCI (including any cosmetic-grade preservative system required for export stability) is stated on the batch TDS.",
        extractionOrPreparation:
          "Steam distillation of fresh rose petals followed by filtration and batch microbiological control.",
        cosmeticApplications: [
          {
            title: "Facial Toning and Hydrating Mists",
            description:
              "Used as a refreshing mist before applying Argan or Prickly Pear Seed facial oils.",
          },
          {
            title: "Clay and Powder Activator",
            description:
              "Replaces plain tap water when mixing Ghassoul Clay, Blue Nila, or Aker Fassi facial and body masks.",
          },
        ],
        characteristicsAndBenefits: [
          "Clear distinction between cosmetic-grade skincare floral water and culinary food-grade rose water.",
          "Microbiological batch screening (total plate count, yeast/mold) to support safe retail bottling.",
          "Available in fine-mist glass spray bottles for immediate private-label readiness.",
        ],
        formatsAndPackaging: [
          "Private Label: 50 ml, 100 ml, and 200 ml amber or clear glass mist spray bottles.",
          "Bulk: 1 L, 5 L, and 25 L sealed HDPE jerrycans.",
        ],
        qualityAndDocumentation: [
          "Batch COA (including microbiological parameters), INCI declaration, TDS, and SDS.",
        ],
        wholesalePurchasing: [
          "Bulk jerrycans from 5 L and retail spray bottles available in mixed wholesale shipments.",
        ],
        privateLabelOptions: [
          "Custom atomizers, waterproof labels, and multi-product facial-care gift sets.",
        ],
        usageAndPrecautions: [
          "Cosmetic grade for external topical use only—not intended for food or beverage flavoring.",
          "Verify preservative compatibility with your target market's cosmetic regulations.",
        ],
        storageGuidelines:
          "Store in sealed containers below 20–25°C away from heat and direct sunlight; keep mist nozzles clean.",
        specs: [
          { label: "Botanical Species", value: "Rosa damascena" },
          { label: "Origin", value: "Dadès Valley / Kelaat M'Gouna, Morocco" },
          { label: "Grade", value: "Cosmetic Grade (External Use)" },
          { label: "Appearance", value: "Clear, colorless aqueous liquid" },
          { label: "Aroma", value: "Fresh, delicate natural rose" },
        ],
        faqs: [
          {
            question: "Is cosmetic Rose Water the same as food-grade rose water?",
            answer:
              "No. Cosmetic-grade rose water is produced and tested for topical skincare stability and microbiological limits, and may include a cosmetic-approved preservative for shelf life.",
          },
          {
            question: "Why is microbiological testing important for Rose Water?",
            answer:
              "Because floral water is an aqueous medium, it is more susceptible to microbial growth than anhydrous oils. Batch microbiological COA verification is essential.",
          },
        ],
        imageAlt: "Moroccan Rosa damascena Rose Water in mist spray bottle",
      },
      fr: {
        name: "Eau de rose marocaine",
        h1: "Eau de Rose Marocaine pour Collections Beauté et Soin",
        seoTitle: "Eau de Rose Marocaine | Ingrédient Floral Cosmétique",
        seoDescription:
          "Eau florale cosmétique de Rosa damascena du Maroc pour brumes visage et mélange d'argiles. Contrôle microbiologique et transparence INCI.",
        shortDescription:
          "Eau florale cosmétique de Rosa damascena pour brumes toniques et activation des masques d'argile, avec documentation par lot.",
        overview: [
          "L'eau de rose marocaine est issue de la récolte de Rosa damascena dans la vallée du Dadès (Kelaat M'Gouna). En approvisionnement cosmétique, nous distinguons l'usage externe cosmétique de l'usage alimentaire et précisons clairement le statut de conservation sur l'INCI.",
        ],
        originAndIdentity: "Fleurs de Rosa damascena de la vallée du Dadès, Maroc.",
        compositionAndGrade: "Eau florale de Rosa damascena de qualité cosmétique ; INCI complet précisé sur la TDS.",
        extractionOrPreparation: "Distillation à la vapeur suivie d'une filtration et d'un contrôle microbiologique.",
        cosmeticApplications: [
          { title: "Brumes Toniques Visage", description: "Prépare la peau avant l'application d'une huile faciale." },
          { title: "Activateur d'Argiles", description: "Remplace l'eau du robinet pour délayer le Ghassoul." },
        ],
        characteristicsAndBenefits: [
          "Distinction claire entre qualité cosmétique et qualité alimentaire.",
          "Contrôle microbiologique par lot.",
        ],
        formatsAndPackaging: [
          "Marque blanche : flacons spray 50 ml, 100 ml et 200 ml.",
          "Vrac : bidons PEHD 1 L, 5 L et 25 L.",
        ],
        qualityAndDocumentation: ["COA microbiologique, INCI, TDS et SDS."],
        wholesalePurchasing: ["Disponible dès 5 L en vrac et en commandes mixtes."],
        privateLabelOptions: ["Vaporisateurs et étiquettes résistantes à l'humidité."],
        usageAndPrecautions: ["Usage cosmétique externe uniquement. Ne pas ingérer."],
        storageGuidelines: "Conserver au frais (< 25 °C) à l'abri de la lumière.",
        specs: [
          { label: "Espèce", value: "Rosa damascena" },
          { label: "Origine", value: "Vallée du Dadès, Maroc" },
          { label: "Qualité", value: "Cosmétique (usage externe)" },
          { label: "Aspect", value: "Liquide aqueux limpide" },
        ],
        faqs: [
          {
            question: "L'eau de rose cosmétique est-elle identique à l'eau alimentaire ?",
            answer: "Non, la qualité cosmétique est contrôlée pour la stabilité topique et peut contenir un conservateur cosmétique autorisé.",
          },
        ],
        imageAlt: "Flacon spray d'eau de rose marocaine Rosa damascena",
      },
      ar: {
        name: "ماء الورد المغربي",
        h1: "ماء الورد المغربي لمجموعات التجميل والعناية بالبشرة",
        seoTitle: "ماء الورد المغربي | توريد مكونات التجميل الزهرية",
        seoDescription:
          "ماء الورد المغربي التجميلي (Rosa damascena) لبخاخات الوجه ومزج الغاسول مع شفافية الحفظ والفحص الميكروبيولوجي.",
        shortDescription:
          "ماء ورد تجميلي مستخلص من الورد الدمشقي لبخاخات الوجه ومزج أقنعة الطين، مع وثائق فحص ميكروبيولوجي.",
        overview: [
          "يرتبط ماء الورد المغربي بمنطقة قلعة مكونة ووادي دادس حيث يُزرع الورد الدمشقي (Rosa damascena). في التوريد التجميلي، نميز بوضوح بين ماء الورد التجميلي المخصص للاستخدام الخارجي وبين ماء الورد الغذائي، مع توضيح نظام الحفظ في قائمة INCI.",
        ],
        originAndIdentity: "أزهار Rosa damascena من وادي دادس / قلعة مكونة، المغرب.",
        compositionAndGrade: "ماء ورد تجميلي؛ تُذكر قائمة INCI الدقيقة وحالة المواد الحافظة في صحيفة المواصفات.",
        extractionOrPreparation: "تقطير بالبخار متبوع بترشيح وفحص ميكروبيولوجي للدفعة.",
        cosmeticApplications: [
          { title: "بخاخات إنعاش الوجه", description: "يُرطب البشرة قبل وضع زيت الأركان أو زيت التين الشوكي." },
          { title: "مزج الطين والمساحيق", description: "بديل مثالي للماء العادي عند تحضير قناع الغاسول." },
        ],
        characteristicsAndBenefits: [
          "تمييز واضح بين الدرجة التجميلية والغذائية.",
          "فحص ميكروبيولوجي معتمد لضمان ثبات المنتج.",
        ],
        formatsAndPackaging: [
          "العلامة الخاصة: عبوات بخاخ 50 و100 و200 مل.",
          "الجملة: عبوات 1 و5 و25 لتر.",
        ],
        qualityAndDocumentation: ["شهادة التحليل الميكروبيولوجي (COA) وبيان INCI وTDS وSDS."],
        wholesalePurchasing: ["متاح من 5 لتر بالجملة أو ضمن الشحنات المختلطة."],
        privateLabelOptions: ["بخاخات زجاجية وملصقات مقاومة للرطوبة."],
        usageAndPrecautions: ["للاستعمال التجميلي الخارجي فقط، وليس للاستخدام الغذائي."],
        storageGuidelines: "يُحفظ في مكان بارد ومظلم أقل من 25 درجة مئوية.",
        specs: [
          { label: "النوع النباتي", value: "Rosa damascena" },
          { label: "المنشأ", value: "وادي دادس / قلعة مكونة، المغرب" },
          { label: "الدرجة", value: "تجميلي (للاستخدام الخارجي)" },
          { label: "المظهر", value: "سائل مائي شفاف" },
        ],
        faqs: [
          {
            question: "لماذا يُعد الفحص الميكروبيولوجي مهماً لماء الورد؟",
            answer: "لأن الوسط المائي أكثر عرضة للنمو الميكروبي من الزيوت، لذا يلزم فحص كل دفعة والتحقق من ثباتها.",
          },
        ],
        imageAlt: "ماء الورد المغربي في زجاجة بخاخ",
      },
      es: {
        name: "Agua de rosa marroquí",
        h1: "Agua de Rosa Marroquí para Colecciones de Belleza",
        seoTitle: "Agua de Rosa Marroquí | Ingrediente Floral Cosmético",
        seoDescription:
          "Agua floral cosmética de Rosa damascena de Marruecos para brumas faciales y mascarillas de arcilla, con control microbiológico.",
        shortDescription:
          "Agua floral cosmética de Rosa damascena para tónicos faciales y mezcla de arcillas, con transparencia documental.",
        overview: [
          "El agua de rosa marroquí procede de la cosecha de Rosa damascena en el Valle del Dadès. Distinguimos claramente el grado cosmético del uso alimentario y declaramos el sistema conservante en el INCI.",
        ],
        originAndIdentity: "Flores de Rosa damascena del Valle del Dadès, Marruecos.",
        compositionAndGrade: "Agua floral cosmética con INCI detallado en ficha técnica.",
        extractionOrPreparation: "Destilación al vapor, filtración y control microbiológico.",
        cosmeticApplications: [
          { title: "Brumas Faciales", description: "Tonifica la piel antes de aplicar aceites faciales." },
          { title: "Activador de Arcillas", description: "Para mezclar Ghassoul y polvos botánicos." },
        ],
        characteristicsAndBenefits: [
          "Diferenciación clara entre grado cosmético y alimentario.",
          "Control microbiológico por lote.",
        ],
        formatsAndPackaging: [
          "Marca Blanca: pulverizadores de 50 ml, 100 ml y 200 ml.",
          "Granel: garrafas de 1 L, 5 L y 25 L.",
        ],
        qualityAndDocumentation: ["COA microbiológico, INCI, TDS y SDS."],
        wholesalePurchasing: ["Disponible desde 5 L a granel y en cargas mixtas."],
        privateLabelOptions: ["Pulverizadores y etiquetas resistentes a la humedad."],
        usageAndPrecautions: ["Solo uso cosmético externo. No apto para consumo alimentario."],
        storageGuidelines: "Conservar fresco (< 25 °C) y protegido de la luz.",
        specs: [
          { label: "Especie", value: "Rosa damascena" },
          { label: "Origen", value: "Valle del Dadès, Marruecos" },
          { label: "Grado", value: "Cosmético (uso externo)" },
          { label: "Aspecto", value: "Líquido acuoso límpido" },
        ],
        faqs: [
          {
            question: "¿Es igual al agua de rosa alimentaria?",
            answer: "No, el grado cosmético se controla para estabilidad tópica y puede incluir conservantes cosméticos aprobados.",
          },
        ],
        imageAlt: "Agua de rosa marroquí Rosa damascena en pulverizador",
      },
    },
};
