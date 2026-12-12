import type { IntlTranslator } from "@/lib/i18n-types";

type RawCapable = { raw: (key: string) => unknown; has?: (key: string) => boolean };

/** Missing keys resolve to `undefined`; next-intl would otherwise echo the key path back. */
export function readRaw(t: IntlTranslator, key: string): unknown {
  const tr = t as unknown as RawCapable;
  try {
    if (typeof tr.has === "function" && !tr.has(key)) return undefined;
    return tr.raw(key);
  } catch {
    return undefined;
  }
}

export function readRawString(t: IntlTranslator, key: string): string {
  const v = readRaw(t, key);
  return typeof v === "string" ? v : "";
}

export function readRawStringList(t: IntlTranslator, key: string): string[] {
  const v = readRaw(t, key);
  if (!Array.isArray(v)) return [];
  return v.filter((x): x is string => typeof x === "string" && x.trim().length > 0);
}

export function readRawRecord(t: IntlTranslator, key: string): Record<string, unknown> {
  const v = readRaw(t, key);
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : {};
}

export function readRawRecordList(t: IntlTranslator, key: string): Record<string, unknown>[] {
  const v = readRaw(t, key);
  if (!Array.isArray(v)) return [];
  return v.filter((x): x is Record<string, unknown> => Boolean(x) && typeof x === "object");
}
