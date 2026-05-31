import type { AppLocale } from "@/i18n/routing";

const LOCALE_BCP47: Record<AppLocale, string> = {
  tr: "tr-TR",
  en: "en-US",
  nl: "nl-NL",
};

export function localeUpperCase(value: string, locale: AppLocale): string {
  return value.toLocaleUpperCase(LOCALE_BCP47[locale]);
}

export function localeLowerCase(value: string, locale: AppLocale): string {
  return value.toLocaleLowerCase(LOCALE_BCP47[locale]);
}
