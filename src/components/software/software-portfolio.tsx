import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import type { IntlTranslator } from "@/lib/i18n-types";
import {
  SOFTWARE_DISPLAY_TO_ANCHOR,
  SOFTWARE_PORTFOLIO_DISPLAY_ORDER,
  type SoftwarePortfolioDisplaySlug,
} from "@/lib/software-module-anchors";
import { getSoftwareDashboardImageSrc } from "@/lib/software-visual-assets";
import { cn } from "@/lib/utils";

import { ArvenzaAnnouncement } from "@/components/software/arvenza-announcement";
import {
  SoftwarePortfolioClient,
  type SoftwarePortfolioProductDto,
} from "@/components/software/software-portfolio-client";

type TranslatorLike = IntlTranslator & ((key: string, values?: Record<string, string>) => string);

type Props = Readonly<{
  t: IntlTranslator;
}>;

const DEMO_MAIL_TO = "info@ankasustainability.com";

function buildDemoMailHref(tt: TranslatorLike, productTitle: string): string {
  const subject = tt("portfolio.demoMailSubject", { product: productTitle });
  const body = tt("portfolio.demoMailBody", { product: productTitle });
  const q = (s: string) => encodeURIComponent(s);
  return `mailto:${DEMO_MAIL_TO}?subject=${q(subject)}&body=${q(body)}`;
}

function readStringArray(t: TranslatorLike, key: string): string[] {
  const raw = (t as unknown as { raw: (k: string) => unknown }).raw(key);
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((v): v is string => typeof v === "string")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function SoftwarePortfolio({ t }: Props) {
  const tt = t as TranslatorLike;
  const previewBadge = tt("portfolio.previewBadge");

  const products: SoftwarePortfolioProductDto[] = SOFTWARE_PORTFOLIO_DISPLAY_ORDER.map((slug) => {
    const base = `portfolio.products.${slug}`;
    const bullets = readStringArray(tt, `${base}.bullets`).slice(0, 6);
    const screenshotSrc = getSoftwareDashboardImageSrc(slug as SoftwarePortfolioDisplaySlug);
    const previewChips = readStringArray(tt, `portfolio.cardPreview.${slug}.chips`).slice(0, 3);

    let screenshotAlt = "";
    try {
      screenshotAlt = tt(`${base}.screenshotAlt`).trim();
    } catch {
      screenshotAlt = "";
    }
    if (!screenshotAlt && screenshotSrc) {
      screenshotAlt = tt(`${base}.title`);
    }

    return {
      slug,
      anchorId: SOFTWARE_DISPLAY_TO_ANCHOR[slug as SoftwarePortfolioDisplaySlug],
      pill: tt(`${base}.pill`),
      title: tt(`${base}.title`),
      summary: tt(`${base}.summary`),
      bullets,
      previewChips,
      previewBadge,
      screenshotSrc,
      screenshotAlt: screenshotAlt || tt(`${base}.title`),
      demoMailHref: buildDemoMailHref(tt, tt(`${base}.title`)),
    };
  });

  return (
    <section
      id="software-solution-areas"
      className={cn("scroll-mt-24 border-b border-border bg-[var(--section-tint)] py-10 sm:py-12")}
    >
      <Container className="max-w-7xl xl:max-w-[86rem] 2xl:max-w-[92rem]">
        <SectionHeading
          titleAs="h2"
          accentRule
          title={tt("portfolio.title")}
          description={tt("portfolio.description")}
          descriptionClassName="max-w-[min(100%,56rem)] text-pretty text-[0.9375rem] leading-relaxed sm:text-base sm:leading-[1.65]"
        />

        <ArvenzaAnnouncement t={t} />

        <SoftwarePortfolioClient
          products={products}
          explorePlatformCta={tt("portfolio.actions.explorePlatformStructure")}
          requestDemoCta={tt("portfolio.actions.requestDemo")}
        />
      </Container>
    </section>
  );
}
