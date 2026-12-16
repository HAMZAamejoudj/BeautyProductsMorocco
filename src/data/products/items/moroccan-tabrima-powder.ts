import type { ProductRecord } from "../types";

export const MOROCCAN_TABRIMA_POWDER: ProductRecord = {
    id: "prod-10",
    slug: "moroccan-tabrima-powder",
    skuPrefix: "BPM-TBR",
    botanicalOrMaterialName: "Moroccan Tabrima Herbal Body Powder",
    primaryCategory: "hammam-body-care",
    categories: ["hammam-body-care", "traditional-beauty"],
    applications: ["hammam", "body-care"],
    formatType: "powder",
    featured: false,
    hasAuthenticPhoto: true,
    images: ["/images/products/moroccan-tabrima-powder.webp"],
    packagingOptions: [
      "150g / 250g / 500g Jar or Pouch",
      "1kg / 5kg / 25kg Bulk Bag",
    ],
    relatedSlugs: ["moroccan-black-soap", "ghassoul-clay", "blue-nila-powder-stone"],
    relatedArticleSlugs: ["evaluating-moroccan-tabrima-powder", "hammam-products-black-soap-ghassoul-kessa"],
    locales: {
      en: {
        name: "Moroccan Tabrima Powder",
        h1: "Moroccan Tabrima Powder for Traditional Hammam Care",
        seoTitle: "Moroccan Tabrima Powder | Traditional Body Care Collections",
        seoDescription:
          "Traditional Moroccan Tabrima herbal body powder for hammam spa rituals. Transparent batch ingredient lists and responsible cosmetic labeling.",
        shortDescription:
          "Traditional Moroccan herbal body-mask blend designed to be mixed with Black Soap, Rose Water, or warm water during hammam treatments.",
        overview: [
          "Moroccan Tabrima (Tbrima) is a traditional multi-botanical body-care powder widely used in Moroccan hammams—often associated with bridal bathhouse preparations. Because Tabrima is a traditional blend rather than a single plant, recipes vary across Moroccan regions and producers.",
          "Rather than assuming a single universal ingredient formula, we supply Tabrima Powder with a verified batch INCI list so spas, retailers, and private-label brands can label the product accurately and comply with destination cosmetic regulations.",
        ],
        originAndIdentity:
          "Blended and milled in Morocco following traditional hammam herbal body-mask practices.",
        compositionAndGrade:
          "Multi-botanical herbal and mineral powder blend; exact INCI ingredient list is confirmed on the batch specification sheet.",
        extractionOrPreparation:
          "Cleaning, drying, blending, and fine milling of selected botanicals into a uniform rinse-off body-paste powder.",
        cosmeticApplications: [
          {
            title: "Hammam Body Masks and Wraps",
            description:
              "Mixed with Moroccan Black Soap, Rose Water, or warm water and applied across the body before rinsing.",
          },
          {
            title: "Spa Ritual Kits",
            description:
              "Included as a signature traditional body-treatment step alongside Savon Beldi and Kessa gloves.",
          },
        ],
        characteristicsAndBenefits: [
          "Batch-specific INCI declaration eliminates guesswork around variable traditional recipes.",
          "Smooth milled texture blends easily into Savon Beldi or floral waters.",
          "Long dry shelf life for retail pouches and spa back-bar containers.",
        ],
        formatsAndPackaging: [
          "Retail and Private Label: 150 g, 250 g, and 500 g jars or pouches.",
          "Bulk: 1 kg, 5 kg, and 25 kg lined bulk bags.",
        ],
        qualityAndDocumentation: [
          "Verified batch INCI list, TDS, SDS, and microbiological COA.",
        ],
        wholesalePurchasing: [
          "Available in bulk spa bags and retail-ready packs within mixed hammam orders.",
        ],
        privateLabelOptions: [
          "Custom labels with accurate ingredient disclosure and compliant spa usage directions.",
        ],
        usageAndPrecautions: [
          "For external rinse-off body use only. Perform a patch test on sensitive skin, as multi-herbal blends may contain natural botanical allergens.",
          "Do not make unsupported skin-lightening, detoxification, or therapeutic claims.",
        ],
        storageGuidelines:
          "Store in dry, sealed containers away from steam and humidity.",
        specs: [
          { label: "Product Type", value: "Traditional Herbal Body-Mask Blend" },
          { label: "Origin", value: "Morocco" },
          { label: "Format", value: "Fine dry botanical powder" },
          { label: "INCI", value: "Confirmed per batch specification sheet" },
        ],
        faqs: [
          {
            question: "Why do Tabrima ingredient lists differ between suppliers?",
            answer:
              "Tabrima is a traditional Moroccan hammam blend rather than a single standardized plant, so each producer's botanical proportions vary. Always check the exact batch INCI list.",
          },
        ],
        imageAlt: "Moroccan Tabrima traditional herbal body powder",
      },
      fr: {
        name: "Poudre de Tabrima marocaine",
        h1: "Poudre de Tabrima Marocaine pour Soins du Hammam",
        seoTitle: "Poudre de Tabrima Marocaine | Collections Soin Corps",
        seoDescription:
          "Poudre herbacée marocaine de Tabrima pour rituels hammam. Liste INCI vérifiée par lot et étiquetage cosmétique conforme.",
        shortDescription:
          "Mélange botanique traditionnel marocain pour le corps, à délayer avec le Savon Noir ou l'eau de rose au hammam.",
        overview: [
          "La Tabrima marocaine est une poudre végétale multi-ingrédients utilisée dans les rituels du hammam. Les recettes variant selon les régions, nous fournissons systématiquement la liste INCI exacte de chaque lot pour garantir un étiquetage conforme.",
        ],
        originAndIdentity: "Formulée et moulue au Maroc selon la tradition du hammam.",
        compositionAndGrade: "Mélange botanique dont la liste INCI exacte figure sur la fiche de lot.",
        extractionOrPreparation: "Séchage, assemblage et broyage fin des plantes sélectionnées.",
        cosmeticApplications: [
          { title: "Enveloppements Hammam", description: "Mélangée au Savon Noir ou à l'eau de rose en masque corps rincé." },
        ],
        characteristicsAndBenefits: [
          "Transparence INCI par lot.",
          "Texture fine facile à délayer.",
        ],
        formatsAndPackaging: [
          "Marque blanche : pots ou sachets 150 g, 250 g et 500 g.",
          "Vrac : sacs 1 kg, 5 kg et 25 kg.",
        ],
        qualityAndDocumentation: ["Liste INCI vérifiée, TDS, SDS et COA."],
        wholesalePurchasing: ["Disponible en vrac spa et formats retail."],
        privateLabelOptions: ["Étiquetage personnalisé conforme."],
        usageAndPrecautions: ["Usage corps externe rincé. Test cutané conseillé ; ne pas revendiquer d'éclaircissement médical."],
        storageGuidelines: "Conserver au sec à l'abri de la vapeur.",
        specs: [
          { label: "Type", value: "Mélange botanique corps" },
          { label: "Origine", value: "Maroc" },
          { label: "Format", value: "Poudre fine sèche" },
        ],
        faqs: [
          {
            question: "Pourquoi la composition de la Tabrima varie-t-elle ?",
            answer: "C'est une recette traditionnelle multi-plantes qui varie selon les fabricants ; référez-vous toujours à la fiche INCI du lot.",
          },
        ],
        imageAlt: "Poudre de Tabrima marocaine pour le hammam",
      },
      ar: {
        name: "مسحوق التبريمة المغربية",
        h1: "مسحوق التبريمة المغربية للعناية التقليدية في الحمام",
        seoTitle: "مسحوق التبريمة المغربية | مجموعات العناية بالجسم والحمام",
        seoDescription:
          "مسحوق التبريمة المغربية بالأعشاب لطقوس الحمام مع قائمة مكونات موثقة لكل دفعة والتزام بالضوابط التجميلية.",
        shortDescription:
          "خلطة أعشاب مغربية تقليدية للجسم تُستخدم مع الصابون البلدي أو ماء الورد أثناء طقوس الحمام.",
        overview: [
          "التبريمة المغربية هي خلطة عشبية تقليدية تُستخدم في الحمام المغربي. ولأن وصفات التبريمة تختلف من منطقة وأخرى، نوفر قائمة المكونات الدقيقة (INCI) لكل دفعة لضمان الشفافية وسلامة الملصقات التجارية.",
        ],
        originAndIdentity: "محضرة ومطحونة في المغرب وفق تقاليد الحمام المغربي.",
        compositionAndGrade: "مزيج نباتي تُحدد مكوناته الدقيقة في صحيفة مواصفات الدفعة.",
        extractionOrPreparation: "تنظيف وتجفيف ومزج وطحن ناعم للأعشاب المختارة.",
        cosmeticApplications: [
          { title: "أقنعة الجسم في الحمام", description: "تُخلط مع الصابون البلدي أو ماء الورد وتُشطف بالماء الدافئ." },
        ],
        characteristicsAndBenefits: [
          "توثيق دقيق لقائمة INCI لكل دفعة.",
          "طحن ناعم سهل المزج.",
        ],
        formatsAndPackaging: [
          "العلامة الخاصة: عبوات أو أكياس 150 و250 و500 جم.",
          "الجملة: أكياس 1 و5 و25 كجم.",
        ],
        qualityAndDocumentation: ["قائمة INCI المعتمدة، TDS، SDS وشهادة COA."],
        wholesalePurchasing: ["متوفرة بأحجام المنتجعات والتجزئة ضمن شحنات الحمام."],
        privateLabelOptions: ["ملصقات مخصصة متوافقة مع اللوائح التجميلية."],
        usageAndPrecautions: ["للاستعمال الخارجي على الجسم مع الشطف، دون ادعاءات تفتيح أو علاج طبي."],
        storageGuidelines: "تُحفظ في مكان جاف بعيداً عن البخار والرطوبة.",
        specs: [
          { label: "النوع", value: "خلطة أعشاب تقليدية للجسم" },
          { label: "المنشأ", value: "المغرب" },
          { label: "الصيغة", value: "مسحوق ناعم جاف" },
        ],
        faqs: [
          {
            question: "لماذا تختلف مكونات التبريمة من مورد لآخر؟",
            answer: "لأنها خلطة تراثية متعددة الأعشاب وليست نباتاً واحداً، لذا يجب اعتماد قائمة INCI الخاصة بكل دفعة.",
          },
        ],
        imageAlt: "مسحوق التبريمة المغربية التقليدية للحمام",
      },
      es: {
        name: "Polvo de Tabrima marroquí",
        h1: "Polvo de Tabrima Marroquí para Cuidado de Hammam",
        seoTitle: "Polvo de Tabrima Marroquí | Colecciones Corporales",
        seoDescription:
          "Mezcla herbal tradicional marroquí de Tabrima para rituales de hammam. Lista INCI verificada por lote.",
        shortDescription:
          "Mezcla botánica corporal tradicional de Marruecos para combinar con Jabón Negro o agua de rosa en el hammam.",
        overview: [
          "La Tabrima marroquí es un preparado herbal tradicional para el cuerpo. Como sus recetas varían según la región, entregamos la lista INCI exacta por lote.",
        ],
        originAndIdentity: "Formulada y molida en Marruecos.",
        compositionAndGrade: "Mezcla botánica confirmada en ficha técnica del lote.",
        extractionOrPreparation: "Secado, mezcla y molienda fina.",
        cosmeticApplications: [
          { title: "Mascarillas Corporales de Hammam", description: "Mezclada con Jabón Negro o agua de rosa." },
        ],
        characteristicsAndBenefits: [
          "Declaración INCI verificada por lote.",
          "Textura fina fácil de mezclar.",
        ],
        formatsAndPackaging: [
          "Marca Blanca: tarros o bolsas de 150 g, 250 g y 500 g.",
          "Granel: sacos de 1 kg, 5 kg y 25 kg.",
        ],
        qualityAndDocumentation: ["Lista INCI, TDS, SDS y COA."],
        wholesalePurchasing: ["Disponible a granel y retail."],
        privateLabelOptions: ["Etiquetado personalizado conforme."],
        usageAndPrecautions: ["Solo uso corporal externo aclarado. Evitar afirmaciones blanqueadoras o terapéuticas."],
        storageGuidelines: "Guardar en lugar seco.",
        specs: [
          { label: "Tipo", value: "Mezcla botánica corporal" },
          { label: "Origen", value: "Marruecos" },
          { label: "Formato", value: "Polvo fino seco" },
        ],
        faqs: [
          {
            question: "¿Por qué varían las fórmulas de Tabrima?",
            answer: "Es una receta tradicional multi-botánica; consulte siempre el INCI de cada lote.",
          },
        ],
        imageAlt: "Polvo tradicional marroquí de Tabrima",
      },
    },
};
