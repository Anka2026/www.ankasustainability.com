import { useLocale } from "next-intl";

import type { IntlTranslator } from "@/lib/i18n-types";
import { readRawRecord } from "@/lib/intl-raw";
import type { SoftwareFlagshipSlug } from "@/lib/software-flagship";

type Props = Readonly<{
  /** Translator bound to the `softwarePage` namespace. */
  t: IntlTranslator;
  slug: SoftwareFlagshipSlug;
  priority?: boolean;
}>;

const MOCK_KEY: Record<SoftwareFlagshipSlug, string> = {
  "cbam-calculation-engine": "cbam",
  "cbam-atlas": "atlas",
  "packaging-compliance-tool": "ppwr",
  "eudr-due-diligence-traceability": "eudr",
  "digital-product-passport-platform": "dpp",
  "agri-climate-platform": "agri",
  lumen: "lumen",
  aquatrack: "aquatrack",
};

const DASHBOARD_LOCALES = new Set(["tr", "en", "nl"]);

export function FlagshipMock({ t, slug, priority = false }: Props) {
  const locale = useLocale();
  const labels = readRawRecord(t, `mocks.${MOCK_KEY[slug]}`);
  const alt = typeof labels.aria === "string" ? labels.aria : "";
  const base = `/images/software/dashboards/${slug}.${DASHBOARD_LOCALES.has(locale) ? locale : "en"}`;

  return (
    // eslint-disable-next-line @next/next/no-img-element -- images are unoptimized; srcSet keeps cards light and heroes sharp
    <img
      src={`${base}-1200.webp`}
      srcSet={`${base}-1200.webp 1200w, ${base}.webp 2400w`}
      sizes="(min-width: 1280px) 72rem, 100vw"
      width={1600}
      height={1000}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className="block h-auto w-full"
    />
  );
}
