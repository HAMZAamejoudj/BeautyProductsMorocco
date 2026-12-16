import type { AppLocale } from "@/i18n/routing";

export const QUOTE_LABELS: Record<
  AppLocale,
  {
    selectedProducts: string;
    addProduct: string;
    chooseProduct: string;
    emptyShortlist: string;
    qty: string;
    unit: string;
    packaging: string;
    contactDetails: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    country: string;
    privateLabelCheck: string;
    docsNeeded: string;
    notes: string;
    submitBtn: string;
    submitting: string;
    whatsappFallback: string;
    emailFallback: string;
  }
> = {
  en: {
    selectedProducts: "Selected Products and Quantities",
    addProduct: "Add Another Product",
    chooseProduct: "Select a product to add...",
    emptyShortlist: "No products in your shortlist yet. Add products from the dropdown below or from the catalog.",
    qty: "Quantity",
    unit: "Unit",
    packaging: "Packaging Preference",
    contactDetails: "Buyer and Project Details",
    name: "Full Name *",
    company: "Company / Brand Name",
    email: "Business Email *",
    phone: "Telephone / WhatsApp",
    country: "Destination Country *",
    privateLabelCheck: "Include Private Label / custom branding options",
    docsNeeded: "Documentation Requested",
    notes: "Additional Project Details (target formats, delivery terms, timeline)",
    submitBtn: "Submit Quotation Request",
    submitting: "Submitting...",
    whatsappFallback: "Send Shortlist via WhatsApp",
    emailFallback: "Open Shortlist in Email",
  },
  fr: {
    selectedProducts: "Produits Sélectionnés et Quantités",
    addProduct: "Ajouter un Produit",
    chooseProduct: "Sélectionner un produit...",
    emptyShortlist: "Aucun produit sélectionné. Ajoutez des références ci-dessous ou depuis le catalogue.",
    qty: "Quantité",
    unit: "Unité",
    packaging: "Conditionnement Souhaité",
    contactDetails: "Coordonnées et Détails Projet",
    name: "Nom Complet *",
    company: "Entreprise / Marque",
    email: "Email Professionnel *",
    phone: "Téléphone / WhatsApp",
    country: "Pays de Destination *",
    privateLabelCheck: "Inclure les options Marque Blanche / étiquetage personnalisé",
    docsNeeded: "Documents Souhaités",
    notes: "Détails Complémentaires (formats, Incoterms, délais)",
    submitBtn: "Envoyer la Demande de Devis",
    submitting: "Envoi en cours...",
    whatsappFallback: "Envoyer via WhatsApp",
    emailFallback: "Ouvrir par Email",
  },
  ar: {
    selectedProducts: "المنتجات المختارة والكميات",
    addProduct: "إضافة منتج آخر",
    chooseProduct: "اختر منتجاً لإضافته...",
    emptyShortlist: "لا توجد منتجات في قائمتك بعد. أضف منتجات من القائمة أدناه أو من الكتالوج.",
    qty: "الكمية",
    unit: "الوحدة",
    packaging: "تفضيل التغليف",
    contactDetails: "بيانات المشتري والمشروع",
    name: "الاسم الكامل *",
    company: "اسم الشركة / العلامة التجارية",
    email: "البريد الإلكتروني للعمل *",
    phone: "الهاتف / واتساب",
    country: "بلد الوجهة *",
    privateLabelCheck: "تضمين خيارات العلامة التجارية الخاصة",
    docsNeeded: "الوثائق المطلوبة",
    notes: "تفاصيل إضافية حول المشروع",
    submitBtn: "إرسال طلب عرض السعر",
    submitting: "جاري الإرسال...",
    whatsappFallback: "إرسال القائمة عبر واتساب",
    emailFallback: "فتح الطلب عبر البريد",
  },
  es: {
    selectedProducts: "Productos Seleccionados y Cantidades",
    addProduct: "Añadir Otro Producto",
    chooseProduct: "Seleccione un producto...",
    emptyShortlist: "Aún no hay productos en su lista. Añada referencias abajo o desde el catálogo.",
    qty: "Cantidad",
    unit: "Unidad",
    packaging: "Preferencia de Envase",
    contactDetails: "Datos del Comprador y Proyecto",
    name: "Nombre Completo *",
    company: "Empresa / Marca",
    email: "Correo Profesional *",
    phone: "Teléfono / WhatsApp",
    country: "País de Destino *",
    privateLabelCheck: "Incluir opciones de Marca Blanca",
    docsNeeded: "Documentación Solicitada",
    notes: "Detalles Adicionales del Proyecto",
    submitBtn: "Enviar Solicitud de Presupuesto",
    submitting: "Enviando...",
    whatsappFallback: "Enviar Lista por WhatsApp",
    emailFallback: "Abrir en Correo",
  },
};

export const DOC_OPTIONS = ["COA", "TDS", "SDS", "INCI", "Certificate of Origin"];

