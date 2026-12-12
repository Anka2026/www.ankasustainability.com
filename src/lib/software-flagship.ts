import type { SoftwarePortfolioDisplaySlug } from "@/lib/software-module-anchors";
import type { SoftwarePortfolioSlug } from "@/lib/software-portfolio";

/** Production-grade platforms showcased first on /software and on the home page. */
export const SOFTWARE_FLAGSHIP_SLUGS = [
  "cbam-calculation-engine",
  "cbam-atlas",
  "packaging-compliance-tool",
  "eudr-due-diligence-traceability",
  "digital-product-passport-platform",
  "agri-climate-platform",
  "lumen",
  "aquatrack",
] as const satisfies readonly SoftwarePortfolioSlug[];

export type SoftwareFlagshipSlug = (typeof SOFTWARE_FLAGSHIP_SLUGS)[number];

/** Supporting workspaces listed after the flagship platforms. */
export const SOFTWARE_SUPPORTING_SLUGS = [
  "cbam-compliance-console",
  "supplier-data-evidence-workflow",
  "esg-evidence-reporting-workspace",
] as const satisfies readonly SoftwarePortfolioDisplaySlug[];

export function isSoftwareFlagshipSlug(value: string): value is SoftwareFlagshipSlug {
  return (SOFTWARE_FLAGSHIP_SLUGS as readonly string[]).includes(value);
}

/** Product accent used inside the drawn workspace previews. */
export const SOFTWARE_FLAGSHIP_ACCENT: Record<SoftwareFlagshipSlug, string> = {
  "cbam-calculation-engine": "#0891b2",
  "cbam-atlas": "#2563eb",
  "packaging-compliance-tool": "#0d9488",
  "eudr-due-diligence-traceability": "#15803d",
  "digital-product-passport-platform": "#4f46e5",
  "agri-climate-platform": "#65a30d",
  lumen: "#d97706",
  aquatrack: "#0284c7",
};
