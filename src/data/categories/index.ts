import type { AppLocale } from "@/i18n/routing";
import type { CategorySlug } from "../products/types";

export interface CategoryRecord {
  slug: CategorySlug;
  image: string;
  locales: Record<
    AppLocale,
    {
      name: string;
      seoTitle: string;
      seoDescription: string;
      shortDescription: string;
      editorialIntro: string[];
      selectionGuidance: string[];
    }
  >;
}

export const CATEGORIES: CategoryRecord[] = [
  {
    slug: "botanical-oils",
    image: "/images/categories/botanical-argan.webp",
    locales: {
      en: {
        name: "Botanical Oils",
        seoTitle: "Moroccan Botanical Oils | Cosmetic Bulk and Private Label",
        seoDescription:
          "Explore Moroccan botanical oils including Argan, Prickly Pear Seed, Black Seed, Olive, Cyperus Rotundus, and Frankincense Essential Oil for B2B beauty collections.",
        shortDescription:
          "Cold-pressed seed oils, macerated botanical oils, and aromatic resin distillates for facial, hair, and body formulations.",
        editorialIntro: [
          "Botanical lipids and aromatic oils form the structural core of Moroccan cosmetic exports. Whether used as single-ingredient facial serums, carrier bases for body care, or active lipid components in emulsions, buyer selection depends on distinguishing cosmetic-grade pressing, seed-oil purity, and essential oil distillation.",
          "Our botanical oil range spans flagship Moroccan Argan and Prickly Pear Seed oils alongside complementary oils—including Black Seed (Nigella sativa), Moroccan Olive Oil, Cyperus Rotundus Oil, and Frankincense Essential Oil—each documented by batch specification rather than generic claims.",
        ],
        selectionGuidance: [
          "Verify whether the application requires a fixed carrier oil (Argan, Prickly Pear Seed, Black Seed, Olive), an infused/formulated oil (Cyperus Rotundus), or an aromatic essential oil requiring dilution (Frankincense).",
          "Request batch-specific COA, peroxide value, and fatty acid profile documentation before finalizing bulk drum or private-label dropper packaging.",
        ],
      },
      fr: {
        name: "Huiles Botaniques",
        seoTitle: "Huiles Botaniques Marocaines | Vrac Cosmétique et Marque Blanche",
        seoDescription:
          "Découvrez nos huiles botaniques marocaines : Argan, Pépins de Figue de Barbarie, Nigelle, Olive, Souchet Rond et Huile Essentielle d'Encens pour collections B2B.",
        shortDescription:
          "Huiles de graines pressées à froid, huiles botaniques et distillats aromatiques pour soins du visage, des cheveux et du corps.",
        editorialIntro: [
          "Les lipides botaniques et huiles aromatiques constituent le cœur des exportations cosmétiques marocaines. Qu'elles servent de sérums mono-ingrédients, de bases de massage ou de phase grasse en formulation, la sélection exige de distinguer qualité cosmétique, pureté d'extraction et distillation.",
          "Notre gamme couvre l'Argan et les Pépins de Figue de Barbarie ainsi que l'huile de Nigelle, l'huile d'Olive marocaine, l'huile de Souchet Rond et l'huile essentielle d'Encens, chacune accompagnée de spécifications vérifiables par lot.",
        ],
        selectionGuidance: [
          "Vérifiez si l'application nécessite une huile végétale pure (Argan, Figue de Barbarie, Nigelle, Olive), une huile macérée/formulée (Souchet) ou une huile essentielle à diluer (Encens).",
          "Demandez le COA par lot et la fiche technique (TDS) avant de valider vos conditionnements en vrac ou flacons compte-gouttes.",
        ],
      },
      ar: {
        name: "الزيوت النباتية",
        seoTitle: "الزيوت النباتية المغربية | توريد بالجملة وعلامة تجارية خاصة",
        seoDescription:
          "استكشف الزيوت النباتية المغربية بما فيها زيت الأركان وزيت بذور التين الشوكي وحبة البركة والزيتون والسعد واللبان للعلامات التجارية والمنتجعات.",
        shortDescription:
          "زيوت بذور معصورة على البارد وزيوت نباتية وعطرية لتركيبات العناية بالبشرة والشعر والجسم.",
        editorialIntro: [
          "تشكل الزيوت النباتية والعطرية الركيزة الأساسية لصادرات التجميل المغربية. وسواء استُخدمت كأمصال نقية للوجه أو زيوت أساسية في تركيبات العناية بالجسم والشعر، فإن الاختيار المهني يعتمد على التمييز الدقيق بين الدرجة التجميلية والغذائية وطريقة الاستخلاص.",
          "تضم مجموعتنا زيت الأركان وزيت بذور التين الشوكي إلى جانب زيت حبة البركة وزيت الزيتون المغربي وزيت السعد وزيت اللبان الذكر العطري، مع وثائق فنية مخصصة لكل دفعة.",
        ],
        selectionGuidance: [
          "حدد ما إذا كان الاستخدام يتطلب زيتاً نباتياً ثابتاً، أو زيتاً منقوعاً/مركباً، أو زيتاً عطرياً مركزاً يحتاج إلى تخفيف.",
          "اطلب شهادة التحليل (COA) وصحيفة البيانات الفنية (TDS) لكل دفعة قبل اعتماد التعبئة بالجملة أو العلامة الخاصة.",
        ],
      },
      es: {
        name: "Aceites Botánicos",
        seoTitle: "Aceites Botánicos de Marruecos | Granel y Marca Blanca",
        seoDescription:
          "Explore aceites botánicos marroquíes: Argán, Semilla de Higo Chumbo, Comino Negro, Oliva, Juncia Redonda y Aceite Esencial de Incienso para colecciones B2B.",
        shortDescription:
          "Aceites de semillas prensados en frío, aceites botánicos y destilados aromáticos para cuidado facial, capilar y corporal.",
        editorialIntro: [
          "Los lípidos botánicos y aceites aromáticos forman la base de la cosmética natural marroquí de exportación. Tanto en sérums puros como en formulaciones profesionales, la selección técnica requiere diferenciar grado cosmético, método de extracción y destilación.",
          "Nuestra gama abarca Argán y Semilla de Higo Chumbo junto con Comino Negro, Aceite de Oliva marroquí, Aceite de Juncia Redonda y Aceite Esencial de Incienso, documentados por lote.",
        ],
        selectionGuidance: [
          "Confirme si la línea requiere un aceite portador puro, un aceite macerado/formulado o un aceite esencial que precise dilución.",
          "Solicite el COA y la ficha técnica (TDS) por lote antes de definir formatos a granel o envases con cuentagotas.",
        ],
      },
    },
  },
  {
    slug: "facial-care",
    image: "/images/categories/botanical-prickly-pear.webp",
    locales: {
      en: {
        name: "Facial Care",
        seoTitle: "Moroccan Facial Care Ingredients and Finished Products | B2B",
        seoDescription:
          "Wholesale Moroccan facial care ingredients including Prickly Pear Seed Oil, Argan Oil, Rose Water, Ghassoul Clay, Saffron, and Argan Oil Lip Balm.",
        shortDescription:
          "Lightweight seed oils, floral waters, mineral clays, and lip care designed for daily facial routines.",
        editorialIntro: [
          "Modern facial care collections built around Moroccan ingredients prioritize lightweight emollients, gentle mineral cleansing, and aromatic floral toning. From fast-absorbing Prickly Pear Seed Oil to Rose Water toners and Argan Oil Lip Balm, these references serve both finished retail lines and spa treatment protocols.",
          "When sourcing facial-grade ingredients, preservation, microbiological stability, and packaging barrier protection (such as UV-protective amber or violet glass) are critical to maintaining product integrity.",
        ],
        selectionGuidance: [
          "Pair lipid-rich facial oils with hydrosol or floral-water mists for balanced two-step skincare sets.",
          "Confirm microbiological testing and preservative status for aqueous products like Rose Water prior to retail bottling.",
        ],
      },
      fr: {
        name: "Soin du Visage",
        seoTitle: "Ingrédients et Soins du Visage Marocains | Grossiste B2B",
        seoDescription:
          "Approvisionnement B2B en soins du visage marocains : huile de figue de Barbarie, argan, eau de rose, ghassoul, safran et baume à lèvres à l'argan.",
        shortDescription:
          "Huiles légères, eaux florales, argiles minérales et soin des lèvres pour rituels visage quotidiens.",
        editorialIntro: [
          "Les collections modernes de soin du visage d'inspiration marocaine privilégient des émollients légers, un nettoyage minéral doux et des eaux florales apaisantes. De l'huile de pépins de figue de Barbarie au baume à lèvres à l'argan, ces références conviennent aux gammes retail et aux spas.",
          "Pour le visage, la stabilité microbiologique des phases aqueuses et la protection UV des flacons (verre ambré ou opaque) sont déterminantes.",
        ],
        selectionGuidance: [
          "Associez huiles faciales et eaux florales pour créer des duos hydratants cohérents.",
          "Vérifiez les analyses microbiologiques et le statut de conservation des eaux florales avant le conditionnement final.",
        ],
      },
      ar: {
        name: "العناية بالوجه",
        seoTitle: "منتجات ومكونات العناية بالوجه المغربية | توريد بالجملة",
        seoDescription:
          "مكونات ومنتجات العناية بالوجه من المغرب: زيت بذور التين الشوكي، الأركان، ماء الورد، الغاسول، الزعفران، ومرطب الشفاه بزيت الأركان.",
        shortDescription:
          "زيوت خفيفة سريعة الامتصاص، مياه زهرية، طين معدني، ومرطب شفاه لروتين العناية بالوجه.",
        editorialIntro: [
          "تركز مجموعات العناية بالوجه المستوحاة من التراث المغربي على الزيوت المرطبة الخفيفة والتنظيف المعدني اللطيف والمياه الزهرية المنعشة. وتناسب هذه المراجع العلامات التجارية والمنتجعات على حد سواء.",
          "عند اختيار مكونات الوجه، يجب الاهتمام بحماية الزيوت من الأكسدة بالزجاج الداكن والتحقق من الفحوصات الميكروبيولوجية للمنتجات المائية مثل ماء الورد.",
        ],
        selectionGuidance: [
          "ادمج الزيوت الوجهية مع ماء الورد لتكوين مجموعات عناية متوازنة.",
          "تأكد من وثائق السلامة الميكروبيولوجية ونظام الحفظ للمنتجات المائية قبل التعبئة النهائية.",
        ],
      },
      es: {
        name: "Cuidado Facial",
        seoTitle: "Ingredientes y Cuidado Facial Marroquí | Mayorista B2B",
        seoDescription:
          "Suministro mayorista para cuidado facial: Aceite de Higo Chumbo, Argán, Agua de Rosa, Arcilla Ghassoul, Azafrán y Bálsamo Labial de Argán.",
        shortDescription:
          "Aceites ligeros, aguas florales, arcillas minerales y cuidado labial para rutinas faciales diarias.",
        editorialIntro: [
          "Las líneas faciales modernas basadas en ingredientes marroquíes combinan emolientes de rápida absorción, limpieza mineral suave y tónicos florales. Desde el aceite de semilla de higo chumbo hasta el bálsamo labial de argán, cubren tanto venta minorista como cabinas de spa.",
          "En productos faciales, la protección frente a la luz UV y la estabilidad microbiológica de los hidrolatos son requisitos esenciales.",
        ],
        selectionGuidance: [
          "Combine aceites faciales con aguas florales para ofrecer rutinas completas de hidratación.",
          "Confirme los ensayos microbiológicos y conservantes en aguas florales antes del envasado.",
        ],
      },
    },
  },
  {
    slug: "hair-care",
    image: "/images/products/sidr-powder.webp",
    locales: {
      en: {
        name: "Hair Care",
        seoTitle: "Moroccan Botanical Hair Care Ingredients | Wholesale Supply",
        seoDescription:
          "Source Sidr Powder, Moroccan Argan Oil, Ghassoul Clay, Black Seed Oil, and Olive Oil for natural hair-cleansing and conditioning collections.",
        shortDescription:
          "Botanical conditioning oils, saponin-rich leaf powders, and mineral clays for scalp and strand care.",
        editorialIntro: [
          "Moroccan hair care traditions center on gentle botanical cleansing and lipid conditioning. Sidr leaf powder and Ghassoul clay provide non-stripping wash formats, while Argan, Olive, and Black Seed oils serve as pre-wash masks, scalp blends, and leave-in conditioning serums.",
          "For B2B brands, offering complementary dry powders alongside bottled conditioning oils creates a complete, shelf-stable hair care capsule with clear usage instructions.",
        ],
        selectionGuidance: [
          "Verify geographic origin and mesh fineness for Sidr and Ghassoul powders intended for paste or shampoo-bar applications.",
          "Keep botanical powders in moisture-barrier pouches or lined jars to prevent clumping during transit.",
        ],
      },
      fr: {
        name: "Soin des Cheveux",
        seoTitle: "Ingrédients Capillaires Botaniques Marocains | Grossiste",
        seoDescription:
          "Poudre de Sidr, Huile d'Argan, Argile Ghassoul, Huile de Nigelle et Huile d'Olive pour gammes capillaires naturelles en gros et marque blanche.",
        shortDescription:
          "Huiles nourrissantes, poudres lavantes végétales et argiles minérales pour le soin du cuir chevelu et des longueurs.",
        editorialIntro: [
          "La tradition capillaire marocaine repose sur un lavage végétal doux et une nutrition lipidique ciblée. La poudre de Sidr et le Ghassoul offrent des bases lavantes sans tensioactifs agressifs, complétées par les huiles d'Argan, d'Olive et de Nigelle.",
          "Pour les marques B2B, l'association de poudres sèches et d'huiles capillaires permet de structurer une gamme complète et stable.",
        ],
        selectionGuidance: [
          "Vérifiez la granulométrie et l'origine déclarée des poudres de Sidr et de Ghassoul selon l'usage prévu.",
          "Privilégiez des sachets barrière à l'humidité ou des pots hermétiques pour les poudres végétales.",
        ],
      },
      ar: {
        name: "العناية بالشعر",
        seoTitle: "مكونات العناية بالشعر المغربية الطبيعية | توريد بالجملة",
        seoDescription:
          "مسحوق السدر، زيت الأركان، طين الغاسول، زيت حبة البركة، وزيت الزيتون لمجموعات العناية بالشعر الطبيعية.",
        shortDescription:
          "زيوت مرطبة، مساحيق أوراق نباتية منظفة، وطين معدني للعناية بفروة الرأس والشعر.",
        editorialIntro: [
          "تعتمد تقاليد العناية بالشعر في المغرب على التنظيف النباتي اللطيف والترطيب بالزيوت الطبيعية. يوفر مسحوق السدر وطين الغاسول خيارات غسل تقليدية، بينما تُستخدم زيوت الأركان والزيتون وحبة البركة كأقنعة ومغذيات.",
          "تمنح هذه التوليفة للعلامات التجارية فرصة بناء خط متكامل للعناية بالشعر بمتطلبات تخزين واضحة.",
        ],
        selectionGuidance: [
          "تحقق من نعومة الطحن (mesh) والمنشأ الموثق لمسحوق السدر والغاسول.",
          "احفظ المساحيق النباتية في عبوات مانعة للرطوبة للحفاظ على جودتها أثناء الشحن والتخزين.",
        ],
      },
      es: {
        name: "Cuidado Capilar",
        seoTitle: "Ingredientes Capilares Botánicos de Marruecos | Mayorista",
        seoDescription:
          "Polvo de Sidr, Aceite de Argán, Arcilla Ghassoul, Aceite de Comino Negro y Aceite de Oliva para líneas capilares naturales.",
        shortDescription:
          "Aceites acondicionadores, polvos vegetales limpiadores y arcillas minerales para cabello y cuero cabelludo.",
        editorialIntro: [
          "El cuidado capilar marroquí combina limpieza botánica suave y acondicionamiento lipídico. El polvo de Sidr y la arcilla Ghassoul limpian sin agredir, mientras que los aceites de Argán, Oliva y Comino Negro nutren la fibra capilar.",
          "Combinar polvos secos con aceites acondicionadores permite a las marcas B2B crear cápsulas capilares completas y estables.",
        ],
        selectionGuidance: [
          "Verifique el origen declarado y la finura de tamizado en polvos de Sidr y Ghassoul.",
          "Utilice envases con barrera antihumedad para proteger los polvos botánicos durante el transporte.",
        ],
      },
    },
  },
  {
    slug: "traditional-beauty",
    image: "/images/products/blue-nila-powder.webp",
    locales: {
      en: {
        name: "Traditional Beauty",
        seoTitle: "Traditional Moroccan Beauty Products | Nila, Aker Fassi, Saffron",
        seoDescription:
          "Authentic traditional Moroccan beauty preparations including Blue Nila Powder and Stone, Aker Fassi Powder, Sidr Powder, and Saffron Threads for wholesale.",
        shortDescription:
          "Heritage powders, botanical pigments, and traditional cosmetic preparations documented for modern compliance.",
        editorialIntro: [
          "Traditional Moroccan beauty preparations—such as Blue Nila, Aker Fassi, and Saffron—carry strong cultural recognition in global beauty markets. However, commercializing heritage colourants and powders internationally requires disciplined ingredient transparency.",
          "We supply these traditional formats with clear physical descriptions, format distinctions (such as Blue Nila Powder versus Stone), and documentation support so buyers can evaluate colourant compliance for their destination market.",
        ],
        selectionGuidance: [
          "Always confirm batch INCI declarations and pigment composition before marketing traditional colourants for lip, cheek, or facial applications.",
          "Request contaminant and heavy-metal screening documentation where required by EU, UK, US, or GCC cosmetic regulations.",
        ],
      },
      fr: {
        name: "Beauté Traditionnelle",
        seoTitle: "Produits de Beauté Traditionnels Marocains | Nila, Aker Fassi, Safran",
        seoDescription:
          "Préparations marocaines traditionnelles : Poudre et pierre de Nila bleu, Poudre d'Aker Fassi, Poudre de Sidr et Safran en filaments pour professionnels.",
        shortDescription:
          "Poudres patrimoniales, pigments botaniques et préparations traditionnelles documentées pour l'export.",
        editorialIntro: [
          "Les préparations traditionnelles comme le Nila bleu, l'Aker Fassi et le Safran suscitent un fort intérêt international. Leur commercialisation conforme exige toutefois une transparence rigoureuse sur la composition et les pigments.",
          "Nous fournissons ces références avec une description exacte des formats (poudre vs pierre de Nila) et des documents techniques adaptés à l'évaluation réglementaire.",
        ],
        selectionGuidance: [
          "Confirmez toujours la déclaration INCI et l'adéquation des colorants cosmétiques selon l'usage visé (lèvres, joues, masques).",
          "Demandez les analyses de contaminants et métaux lourds requises par votre marché de destination.",
        ],
      },
      ar: {
        name: "الجمال التقليدي",
        seoTitle: "منتجات التجميل المغربية التقليدية | النيلة والعكر الفاسي والزعفران",
        seoDescription:
          "مستحضرات التجميل المغربية التقليدية: مسحوق وحجر النيلة الزرقاء، مسحوق العكر الفاسي، السدر، والزعفران للتوريد التجاري.",
        shortDescription:
          "مساحيق تراثية وأصباغ نباتية ومستحضرات تقليدية موثقة لمتطلبات التصدير الحديثة.",
        editorialIntro: [
          "تحظى مستحضرات التجميل المغربية التراثية مثل النيلة الزرقاء والعكر الفاسي والزعفران بطلب دولي متنامٍ. غير أن تسويقها تجارياً يتطلب وضوحاً كاملاً في المكونات والمواصفات.",
          "نوفر هذه المنتجات مع توضيح الفروق بين الصيغ المتاحة (مثل مسحوق النيلة مقابل الحجر) وتوفير الوثائق الفنية اللازمة للتقييم التنظيمي.",
        ],
        selectionGuidance: [
          "تحقق دائماً من قائمة المكونات (INCI) وملاءمة الصبغات للاستخدام التجميلي المقصود.",
          "اطلب تقارير فحص المعادن الثقيلة والملوثات وفق متطلبات السوق المستهدف.",
        ],
      },
      es: {
        name: "Belleza Tradicional",
        seoTitle: "Belleza Tradicional Marroquí | Nila Azul, Aker Fassi y Azafrán",
        seoDescription:
          "Preparaciones tradicionales marroquíes: Polvo y piedra de Nila Azul, Polvo de Aker Fassi, Sidr y Azafrán en hebras para venta mayorista.",
        shortDescription:
          "Polvos patrimoniales, pigmentos botánicos y preparaciones tradicionales documentadas para exportación.",
        editorialIntro: [
          "Preparaciones emblemáticas como la Nila Azul, el Aker Fassi y el Azafrán despiertan gran interés comercial. No obstante, su exportación exige transparencia en la composición de pigmentos e ingredientes.",
          "Suministramos estos formatos tradicionales con descripciones precisas (como polvo frente a piedra de Nila) y soporte documental para su evaluación regulatoria.",
        ],
        selectionGuidance: [
          "Confirme siempre la declaración INCI y la idoneidad cosmética de los pigmentos antes de recomendar uso labial o facial.",
          "Solicite análisis de contaminantes y metales pesados según la normativa del mercado de destino.",
        ],
      },
    },
  },
  {
    slug: "hammam-body-care",
    image: "/images/categories/botanical-rose.webp",
    locales: {
      en: {
        name: "Hammam and Body Care",
        seoTitle: "Moroccan Hammam and Body Care Wholesale | Black Soap, Ghassoul, Kessa",
        seoDescription:
          "Complete Moroccan hammam wholesale range: Savon Beldi Black Soap, Ghassoul Clay, Tabrima Powder, Kessa Exfoliating Glove, and Olive Oil.",
        shortDescription:
          "Authentic bathhouse cleansing pastes, mineral clays, herbal body powders, and mechanical exfoliation accessories.",
        editorialIntro: [
          "The Moroccan hammam ritual is a structured sequence of steam preparation, olive-derived Savon Beldi softening, mechanical exfoliation with a Kessa glove, and mineral-clay or botanical-powder body wraps (Ghassoul and Tabrima).",
          "For spas, hotels, and bath-care retailers, sourcing these items as a coordinated collection ensures compatible textures, authentic presentation, and clear guest usage protocols.",
        ],
        selectionGuidance: [
          "Pair Moroccan Black Soap with the Kessa exfoliating glove as a core two-step cleansing duo, adding Ghassoul Clay or Tabrima Powder for treatment tiers.",
          "Distinguish cosmetic preparations (Black Soap, Tabrima) from textile accessories (Kessa Glove) when preparing customs and compliance documentation.",
        ],
      },
      fr: {
        name: "Hammam et Soin du Corps",
        seoTitle: "Produits de Hammam Marocain en Gros | Savon Noir, Ghassoul, Kessa",
        seoDescription:
          "Gamme complète hammam marocain : Savon Noir Beldi, Argile Ghassoul, Poudre Tabrima, Gant Kessa et Huile d'Olive pour spas et marques.",
        shortDescription:
          "Pâtes lavantes traditionnelles, argiles minérales, poudres corporelles et gants exfoliants Kessa.",
        editorialIntro: [
          "Le rituel du hammam marocain suit une progression précise : préparation à la vapeur, application du Savon Noir Beldi à base d'olive, gommage mécanique au gant Kessa, puis enveloppement au Ghassoul ou à la Tabrima.",
          "Pour les spas, hôtels et marques bien-être, l'approvisionnement coordonné garantit des textures complémentaires et des protocoles d'utilisation clairs.",
        ],
        selectionGuidance: [
          "Associez le Savon Noir et le gant Kessa comme duo fondamental, complété par le Ghassoul ou la Tabrima.",
          "Distinguez les produits cosmétiques (Savon Noir, Tabrima) des accessoires textiles (Gant Kessa) dans vos dossiers réglementaires.",
        ],
      },
      ar: {
        name: "الحمام والعناية بالجسم",
        seoTitle: "منتجات الحمام المغربي بالجملة | الصابون البلدي والغاسول والكيس",
        seoDescription:
          "تشكيلة الحمام المغربي الكاملة بالجملة: الصابون البلدي المغربي، الغاسول، مسحوق التبريمة، كيس الحمام المغربي، وزيت الزيتون.",
        shortDescription:
          "صابون بلدي تقليدي، طين معدني، مساحيق أعشاب للجسم، وأدوات تقشير الحمام.",
        editorialIntro: [
          "يعتمد طقس الحمام المغربي على خطوات متكاملة تبدأ بتهيئة البشرة بالبخار، ثم تليينها بالصابون البلدي، فالتقشير الميكانيكي بكيس الحمام، ثم التنظيف أو التغليف بطين الغاسول أو مسحوق التبريمة.",
          "يساعد توفير هذه المجموعة بشكل متناسق المنتجعات والفنادق والعلامات التجارية على تقديم تجربة متكاملة بوثائق واضحة.",
        ],
        selectionGuidance: [
          "اجمع بين الصابون البلدي وكيس الحمام كثنائي أساسي، وأضف الغاسول أو التبريمة لباقات العناية المتقدمة.",
          "افصل بين المستحضرات التجميلية (الصابون والتبريمة) والإكسسوارات النسيجية (كيس الحمام) عند إعداد مستندات التصدير.",
        ],
      },
      es: {
        name: "Hammam y Cuidado Corporal",
        seoTitle: "Productos de Hammam Marroquí al por Mayor | Jabón Negro, Ghassoul, Kessa",
        seoDescription:
          "Gama completa de hammam marroquí: Jabón Negro Beldi, Arcilla Ghassoul, Polvo Tabrima, Guante Kessa y Aceite de Oliva para spas.",
        shortDescription:
          "Pastas limpiadoras tradicionales, arcillas minerales, polvos corporales y guantes exfoliantes Kessa.",
        editorialIntro: [
          "El ritual del hammam marroquí sigue una secuencia precisa: preparación con vapor, aplicación de Jabón Negro Beldi, exfoliación mecánica con guante Kessa y envolturas con arcilla Ghassoul o polvo Tabrima.",
          "Para spas, hoteles y marcas de baño, adquirir la línea de forma coordinada asegura texturas compatibles y protocolos claros.",
        ],
        selectionGuidance: [
          "Combine el Jabón Negro con el guante Kessa como dúo base, añadiendo Ghassoul o Tabrima para tratamientos completos.",
          "Separe los cosméticos (Jabón Negro, Tabrima) de los accesorios textiles (Guante Kessa) en la documentación aduanera.",
        ],
      },
    },
  },
];

export function getCategoryBySlug(slug: string): CategoryRecord | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
