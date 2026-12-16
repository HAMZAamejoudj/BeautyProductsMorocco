import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "fr", "ar", "es"],
  defaultLocale: "en",
  localePrefix: "as-needed",
});

export type AppLocale = (typeof routing.locales)[number];

export const LOCALE_LABELS: Record<
  AppLocale,
  { name: string; nativeName: string; dir: "ltr" | "rtl"; ogLocale: string }
> = {
  en: { name: "English", nativeName: "English", dir: "ltr", ogLocale: "en_US" },
  fr: { name: "French", nativeName: "Français", dir: "ltr", ogLocale: "fr_FR" },
  ar: { name: "Arabic", nativeName: "العربية", dir: "rtl", ogLocale: "ar_MA" },
  es: { name: "Spanish", nativeName: "Español", dir: "ltr", ogLocale: "es_ES" },
};
