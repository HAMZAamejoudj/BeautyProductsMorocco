import type { ProductRecord } from "../types";

export const MOROCCAN_OLIVE_OIL: ProductRecord = {
    id: "prod-13",
    slug: "moroccan-olive-oil",
    skuPrefix: "BPM-OLV",
    botanicalOrMaterialName: "Olea europaea Fruit Oil",
    primaryCategory: "botanical-oils",
    categories: ["botanical-oils", "hammam-body-care", "hair-care"],
    applications: ["body-care", "hair-care", "hammam"],
    formatType: "oil",
    featured: false,
    hasAuthenticPhoto: true,
    images: ["/images/products/moroccan-olive-oil.webp"],
    packagingOptions: [
      "100ml / 250ml Dark Glass Bottle",
      "5L / 25L / 200L Bulk Drum",
    ],
    relatedSlugs: ["moroccan-black-soap", "moroccan-argan-oil", "cyperus-rotundus-oil"],
    relatedArticleSlugs: ["olive-oil-cosmetic-soap-formulations", "product-documentation-guide"],
    locales: {
      en: {
        name: "Moroccan Olive Oil",
        h1: "Moroccan Olive Oil for Cosmetic and Soap Formulations",
        seoTitle: "Moroccan Olive Oil in Bulk | Cosmetic and Wholesale Supply",
        seoDescription:
          "Cosmetic-grade Moroccan Olea europaea oil in bulk for soapmaking, body oils, and botanical macerations. Clear grade distinction and COA.",
        shortDescription:
          "Cosmetic-grade Moroccan Olea europaea fruit oil for soap manufacturing, body-care bases, and botanical macerations.",
        overview: [
          "Moroccan Olive Oil (INCI: Olea Europaea Fruit Oil) is a foundational lipid across North African body care and traditional soapmaking. In B2B cosmetic procurement, buyers must distinguish cosmetic-grade olive oil (selected for soap saponification, body-oil bases, and herbal maceration) from food-grade culinary extra-virgin olive oil.",
          "We supply Moroccan Olive Oil in bulk containers with batch-specific acidity and peroxide data. Extra-virgin, cold-pressed, or organic status is stated only when verified by the corresponding batch certificate.",
        ],
        originAndIdentity:
          "Produced from Olea europaea olives harvested and pressed in Morocco.",
        compositionAndGrade:
          "100% Olea europaea fruit oil (cosmetic grade); naturally rich in oleic acid. Exact grade and analytical values are confirmed per batch COA.",
        extractionOrPreparation:
          "Mechanical pressing and filtration; processing grade confirmed per commercial specification.",
        cosmeticApplications: [
          {
            title: "Natural Soap and Savon Beldi Manufacturing",
            description:
              "Primary fatty-acid feedstock for potassium Beldi pastes and cold-process Castile-style bar soaps.",
          },
          {
            title: "Body Oils and Herbal Macerations",
            description:
              "Serves as a stable, emollient carrier base for botanical infusions and massage oils.",
          },
        ],
        characteristicsAndBenefits: [
          "Clear separation between cosmetic-grade industrial supply and food-grade culinary oil.",
          "Reliable oleic-rich lipid profile for consistent soapmaking saponification.",
          "Available in 5 L jerrycans up to 200 L drums.",
        ],
        formatsAndPackaging: [
          "Bulk: 5 L, 25 L, and 200 L export drums.",
          "Private Label: 100 ml and 250 ml dark glass bottles.",
        ],
        qualityAndDocumentation: [
          "Batch COA (free fatty acid / peroxide value), TDS, SDS, and Certificate of Origin.",
        ],
        wholesalePurchasing: [
          "Supplied from 5 L up to palletized 200 L drums for soapmakers and body-care brands.",
        ],
        privateLabelOptions: [
          "Dark glass retail bottles for body and hair oil collections.",
        ],
        usageAndPrecautions: [
          "Supplied as cosmetic-grade raw material unless explicitly contracted as food-grade.",
        ],
        storageGuidelines: "Store in sealed, light-protected containers below 25°C.",
        specs: [
          { label: "INCI Name", value: "Olea Europaea Fruit Oil" },
          { label: "Origin", value: "Morocco" },
          { label: "Grade", value: "Cosmetic Grade (verified per batch)" },
          { label: "Appearance", value: "Golden-green to amber liquid" },
        ],
        faqs: [
          {
            question: "Can cosmetic-grade Olive Oil be used for food?",
            answer:
              "No. Cosmetic-grade olive oil is documented for topical and soapmaking applications; food-grade oil requires separate food-safety certification.",
          },
        ],
        imageAlt: "Moroccan Olive Oil in bulk and glass bottle",
      },
      fr: {
        name: "Huile d'olive marocaine",
        h1: "Huile d'Olive Marocaine pour Cosmétique et Savonnerie",
        seoTitle: "Huile d'Olive Marocaine en Vrac | Fournisseur Cosmétique",
        seoDescription:
          "Huile d'Olea europaea marocaine de qualité cosmétique en vrac pour savonnerie, huiles corps et macérâts. COA par lot.",
        shortDescription:
          "Huile d'olive marocaine de qualité cosmétique pour saponification, huiles corporelles et macérations botaniques.",
        overview: [
          "L'huile d'olive marocaine (INCI : Olea Europaea Fruit Oil) est une matière première majeure en savonnerie et soin du corps. Nous distinguons strictement la qualité cosmétique de l'huile alimentaire et confirmons chaque grade par COA.",
        ],
        originAndIdentity: "Olives d'Olea europaea récoltées et pressées au Maroc.",
        compositionAndGrade: "100 % Olea europaea fruit oil (qualité cosmétique), riche en acide oléique.",
        extractionOrPreparation: "Pression mécanique et filtration ; grade confirmé sur fiche de lot.",
        cosmeticApplications: [
          { title: "Savonnerie et Savon Beldi", description: "Base lipidique pour savons mous et savons à froid." },
          { title: "Huiles Corps et Macérâts", description: "Huile porteuse stable pour massages et macérations." },
        ],
        characteristicsAndBenefits: [
          "Distinction claire qualité cosmétique vs alimentaire.",
          "Disponibilité en bidons 5 L à fûts 200 L.",
        ],
        formatsAndPackaging: [
          "Vrac : 5 L, 25 L et fûts 200 L.",
          "Marque blanche : flacons verre foncé 100 ml et 250 ml.",
        ],
        qualityAndDocumentation: ["COA par lot, TDS, SDS et Certificat d'Origine."],
        wholesalePurchasing: ["Disponible dès 5 L jusqu'aux fûts de 200 L."],
        privateLabelOptions: ["Flacons verre foncé pour gammes corps et cheveux."],
        usageAndPrecautions: ["Usage cosmétique et savonnerie uniquement."],
        storageGuidelines: "Conserver fermé à l'abri de la lumière (< 25 °C).",
        specs: [
          { label: "Nom INCI", value: "Olea Europaea Fruit Oil" },
          { label: "Origine", value: "Maroc" },
          { label: "Qualité", value: "Cosmétique (vérifiée par lot)" },
        ],
        faqs: [
          {
            question: "L'huile d'olive cosmétique convient-elle à l'alimentation ?",
            answer: "Non, elle est documentée pour un usage cosmétique et savonnier.",
          },
        ],
        imageAlt: "Huile d'olive marocaine cosmétique",
      },
      ar: {
        name: "زيت الزيتون المغربي",
        h1: "زيت الزيتون المغربي لتركيبات التجميل وصناعة الصابون",
        seoTitle: "زيت الزيتون المغربي بالجملة | توريد تجميلي وصناعي",
        seoDescription:
          "زيت الزيتون المغربي التجميلي بالجملة لصناعة الصابون وزيوت الجسم والنقع النباتي مع شهادة التحليل لكل دفعة.",
        shortDescription:
          "زيت الزيتون المغربي بالدرجة التجميلية لصناعة الصابون وزيوت الجسم والنقع العشبي.",
        overview: [
          "يُعد زيت الزيتون المغربي (INCI: Olea Europaea Fruit Oil) أساساً مهماً في صناعة الصابون البلدي ومستحضرات العناية بالجسم. نميز بوضوح بين الدرجة التجميلية والدرجة الغذائية، ولا نذكر صفة البكر الممتاز أو العضوي إلا بوجود شهادة موثقة للدفعة.",
        ],
        originAndIdentity: "زيتون مغربي معصور ومصفى وفق مواصفات الدفعة.",
        compositionAndGrade: "زيت زيتون تجميلي 100% غني طبيعياً بحمض الأوليك.",
        extractionOrPreparation: "عصر ميكانيكي وترشيح وفق المواصفة التجارية.",
        cosmeticApplications: [
          { title: "صناعة الصابون البلدي", description: "المكون الدهني الأساسي لتصبن الصابون التقليدي." },
          { title: "زيوت الجسم والنقع", description: "زيت حامل ثابت لنقع الأعشاب." },
        ],
        characteristicsAndBenefits: [
          "فصل واضح بين الدرجة التجميلية والغذائية.",
          "متاح من عبوات 5 لتر حتى براميل 200 لتر.",
        ],
        formatsAndPackaging: [
          "الجملة: 5 و25 و200 لتر.",
          "العلامة الخاصة: قوارير زجاجية داكنة 100 و250 مل.",
        ],
        qualityAndDocumentation: ["شهادة COA، TDS، SDS وشهادة المنشأ."],
        wholesalePurchasing: ["توريد بالجملة لمصانع الصابون والعلامات التجارية."],
        privateLabelOptions: ["قوارير زجاجية داكنة لخطوط الجسم والشعر."],
        usageAndPrecautions: ["مخصص للاستخدام التجميلي وصناعة الصابون فقط."],
        storageGuidelines: "يُحفظ في عبوات محكمة بعيداً عن الضوء والحرارة.",
        specs: [
          { label: "الاسم العلمي (INCI)", value: "Olea Europaea Fruit Oil" },
          { label: "المنشأ", value: "المغرب" },
          { label: "الدرجة", value: "تجميلي (موثق حسب الدفعة)" },
        ],
        faqs: [
          {
            question: "هل يُستخدم زيت الزيتون التجميلي للأكل؟",
            answer: "لا، الدرجة التجميلية موثقة للتصنيع التجميلي والصابون فقط.",
          },
        ],
        imageAlt: "زيت الزيتون المغربي التجميلي",
      },
      es: {
        name: "Aceite de oliva marroquí",
        h1: "Aceite de Oliva Marroquí para Cosmética y Jabonería",
        seoTitle: "Aceite de Oliva Marroquí a Granel | Suministro Cosmético",
        seoDescription:
          "Aceite de Olea europaea marroquí de grado cosmético a granel para jabonería y aceites corporales con COA por lote.",
        shortDescription:
          "Aceite de oliva marroquí de grado cosmético para fabricación de jabón, aceites corporales y maceraciones.",
        overview: [
          "El aceite de oliva marroquí (INCI: Olea Europaea Fruit Oil) es una base clave en jabonería y cuidado corporal. Diferenciamos el grado cosmético del alimentario y confirmamos cada categoría mediante COA.",
        ],
        originAndIdentity: "Aceitunas Olea europaea cosechadas y prensadas en Marruecos.",
        compositionAndGrade: "100 % aceite de fruto de Olea europaea de grado cosmético.",
        extractionOrPreparation: "Prensado mecánico y filtración.",
        cosmeticApplications: [
          { title: "Jabonería y Savon Beldi", description: "Base lipídica para jabones potásicos y en barra." },
        ],
        characteristicsAndBenefits: [
          "Distinción clara entre grado cosmético y alimentario.",
          "Disponible desde 5 L hasta bidones de 200 L.",
        ],
        formatsAndPackaging: [
          "Granel: 5 L, 25 L y bidones de 200 L.",
          "Marca Blanca: frascos oscuros de 100 ml y 250 ml.",
        ],
        qualityAndDocumentation: ["COA por lote, TDS, SDS y Certificado de Origen."],
        wholesalePurchasing: ["Suministro desde 5 L hasta bidones de 200 L."],
        privateLabelOptions: ["Frascos de vidrio oscuro para cuidado corporal."],
        usageAndPrecautions: ["Solo uso cosmético y jabonería."],
        storageGuidelines: "Guardar cerrado y protegido de la luz (< 25 °C).",
        specs: [
          { label: "Nombre INCI", value: "Olea Europaea Fruit Oil" },
          { label: "Origen", value: "Marruecos" },
          { label: "Grado", value: "Cosmético (según lote)" },
        ],
        faqs: [
          {
            question: "¿Sirve el aceite de oliva cosmético para uso alimentario?",
            answer: "No, está documentado exclusivamente para uso cosmético y jabonería.",
          },
        ],
        imageAlt: "Aceite de oliva marroquí cosmético",
      },
    },
};
