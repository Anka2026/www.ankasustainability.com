import { headers } from "next/headers";
import { getLocale } from "next-intl/server";

import { routing, type AppLocale } from "@/i18n/routing";

const LOCALE_HEADER_NAMES = ["x-next-intl-locale", "X-NEXT-INTL-LOCALE"] as const;

function parseLocaleFromPath(value: string): AppLocale | undefined {
  if (!value) return undefined;

  let pathname = value;
  try {
    pathname = value.startsWith("http") ? new URL(value).pathname : value;
  } catch {
    pathname = value;
  }

  const segment = pathname.replace(/^\//, "").split("/")[0];
  if (segment && routing.locales.includes(segment as AppLocale)) {
    return segment as AppLocale;
  }

  return undefined;
}

/** Resolve active locale for the root `<html lang>` attribute (SSR + direct loads). */
export async function resolveRequestLocale(): Promise<AppLocale> {
  try {
    const locale = await getLocale();
    if (routing.locales.includes(locale as AppLocale)) {
      return locale as AppLocale;
    }
  } catch {
    // Root layout may run before next-intl request context is ready.
  }

  const headerStore = await headers();

  for (const name of LOCALE_HEADER_NAMES) {
    const value = headerStore.get(name);
    if (value && routing.locales.includes(value as AppLocale)) {
      return value as AppLocale;
    }
  }

  for (const name of ["x-url", "next-url", "x-middleware-request-url", "referer"] as const) {
    const fromUrl = parseLocaleFromPath(headerStore.get(name) ?? "");
    if (fromUrl) return fromUrl;
  }

  const fromPathname = parseLocaleFromPath(headerStore.get("x-pathname") ?? "");
  if (fromPathname) return fromPathname;

  return routing.defaultLocale;
}
