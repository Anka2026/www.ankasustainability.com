import Image from "next/image";
import {
  ArrowRight,
  Check,
  FileCheck2,
  Info,
  Layers3,
  Target,
} from "lucide-react";

import { AppButton } from "@/components/ui/app-button";
import { AgriClimateProductScreenshot } from "@/components/software/agri-climate-product-screenshot";
import { CbamComplianceConsoleProductVisual } from "@/components/software/cbam-compliance-console-product-visual";
import { EudrProductScreenshot } from "@/components/software/eudr-product-screenshot";
import { SoftwareModulePreviewPanel } from "@/components/software/software-module-preview-panel";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { Link } from "@/i18n/navigation";
import type { IntlTranslator } from "@/lib/i18n-types";
import { COMPANY_BOOKING_URL } from "@/lib/company";
import type { SoftwarePortfolioSlug } from "@/lib/software-portfolio";
import {
  softwareDetailAudienceItemClassName,
  softwareDetailAudiencePanelClassName,
  softwareDetailCardBodyClassName,
  softwareDetailCardTitleClassName,
  softwareDetailFeatureCardClassName,
  softwareDetailFinalCtaPanelClassName,
  softwareDetailFinalCtaSectionClassName,
  softwareDetailIconBadgeClassName,
  softwareDetailInsightBodyClassName,
  softwareDetailInsightCardClassName,
  softwareDetailOutputCardClassName,
  softwareDetailSectionClassName,
  softwareDetailSectionGridClassName,
  softwareDetailSupportingNoteClassName,
  softwareDetailWorkflowCardClassName,
  softwareDetailWorkflowStepBadgeClassName,
} from "@/lib/software-product-detail-classes";
import {
  CBAM_CALCULATION_ENGINE_DASHBOARD_SRC,
  getSoftwareDashboardImageSrc,
} from "@/lib/software-visual-assets";

type TranslatorLike = IntlTranslator & ((key: string) => string);

type Capability = Readonly<{ title: string; description: string }>;
type HowStep = Readonly<{ title: string; description: string }>;

export type SoftwareProductDetailModel = Readonly<{
  slug: SoftwarePortfolioSlug;
  pill?: string;
  title: string;
  heroText: string;
  solves: string[];
  capabilities: Capability[];
  howItWorks: HowStep[];
  whoItsFor: string[];
  outputs: string[];
  screenshotAlt: string;
  visualCaption?: string;
  detailPrimaryCta?: string;
}>;

function optionalString(t: TranslatorLike, key: string): string | undefined {
  const tAny = t as unknown as { has?: (k: string) => boolean };
  if (typeof tAny.has === "function" && !tAny.has(key)) {
    return undefined;
  }
  try {
    const v = t(key).trim();
    if (!v || v === key) return undefined;
    return v;
  } catch {
    return undefined;
  }
}

function HeroCtaRow({ t, model }: { t: TranslatorLike; model: SoftwareProductDetailModel }) {
  const primaryLabel =
    model.detailPrimaryCta ?? t("portfolio.actions.requestDemo");
  const backLabel = t("detail.backToSoftware");

  return (
    <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
      <AppButton
        asChild
        className="border border-accent/45 bg-accent text-accent-foreground shadow-[0_14px_36px_-20px_rgba(8,145,178,0.55)] hover:border-accent hover:bg-accent hover:brightness-[1.03]"
      >
        <Link href="/contact">{primaryLabel}</Link>
      </AppButton>
      <AppButton variant="outline" asChild>
        <Link href="/software">{backLabel}</Link>
      </AppButton>
    </div>
  );
}

function ProductHeroVisual({
  t,
  model,
  priority = true,
}: {
  t: TranslatorLike;
  model: SoftwareProductDetailModel;
  priority?: boolean;
}) {
  const previewBadge = t("portfolio.previewBadge");
  const imageSrc = getSoftwareDashboardImageSrc(model.slug);

  if (model.slug === "cbam-compliance-console") {
    return (
      <CbamComplianceConsoleProductVisual
        alt={model.screenshotAlt}
        priority={priority}
        className="w-full max-w-2xl lg:max-w-none xl:max-w-[min(100%,36rem)]"
      />
    );
  }

  if (model.slug === "agri-climate-platform") {
    return (
      <div className="w-full max-w-5xl">
        <AgriClimateProductScreenshot alt={model.screenshotAlt} priority={priority} />
      </div>
    );
  }

  if (model.slug === "eudr-due-diligence-traceability") {
    return (
      <div className="w-full max-w-5xl">
        <EudrProductScreenshot alt={model.screenshotAlt} priority={priority} />
        {model.visualCaption ? (
          <p className="mx-auto mt-3 max-w-3xl text-pretty text-center text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {model.visualCaption}
          </p>
        ) : null}
      </div>
    );
  }

  if (model.slug === "cbam-calculation-engine") {
    return (
      <div className="w-full max-w-5xl">
        <div className="overflow-hidden rounded-3xl border border-slate-200/75 bg-gradient-to-b from-slate-50/40 to-white p-1 shadow-[0_26px_70px_-44px_rgba(15,23,42,0.36)] ring-1 ring-inset ring-slate-900/[0.035] sm:p-1.5">
          <div className="flex w-full justify-center rounded-2xl bg-white px-1 py-2 sm:px-2 sm:py-2.5">
            <Image
              src={CBAM_CALCULATION_ENGINE_DASHBOARD_SRC}
              alt={model.screenshotAlt}
              width={1920}
              height={1080}
              quality={100}
              className="h-auto w-full max-h-[min(72vh,44rem)] object-contain object-center sm:max-h-[min(72vh,48rem)]"
              sizes="(max-width: 1024px) 100vw, min(896px, 90vw)"
              priority={priority}
            />
          </div>
        </div>
        {model.visualCaption ? (
          <p className="mx-auto mt-3 max-w-3xl text-pretty text-center text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {model.visualCaption}
          </p>
        ) : null}
      </div>
    );
  }

  if (imageSrc) {
    return (
      <div className="w-full max-w-5xl">
        <SoftwareModulePreviewPanel
          imageSrc={imageSrc}
          imageAlt={model.screenshotAlt}
          fallbackTitle={model.title}
          previewBadge={previewBadge}
          fallbackChips={model.solves.slice(0, 3)}
          density="modal"
          priority={priority}
        />
        {model.visualCaption ? (
          <p className="mx-auto mt-3 max-w-3xl text-pretty text-center text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {model.visualCaption}
          </p>
        ) : null}
      </div>
    );
  }

  return null;
}

type Props = Readonly<{
  t: IntlTranslator;
  model: SoftwareProductDetailModel;
}>;

export function SoftwareProductDetailView({ t, model }: Props) {
  const tt = t as TranslatorLike;

  const splitHero = model.slug === "cbam-compliance-console";

  return (
    <>
      <section className="border-b border-border/80 bg-surface py-11 sm:py-13">
        <Container className="max-w-7xl xl:max-w-[86rem] 2xl:max-w-[92rem]">
          <div className="flex items-center justify-between gap-4">
            {model.pill ? (
              <span className="inline-flex rounded-full border border-accent/28 bg-accent/[0.10] px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-wide text-primary">
                {model.pill}
              </span>
            ) : (
              <span aria-hidden className="inline-block min-w-0" />
            )}
            <Link
              href="/software"
              className="shrink-0 text-sm font-medium text-accent transition-colors hover:text-primary"
            >
              {tt("detail.backToSoftware")}
            </Link>
          </div>

          {splitHero ? (
            <div className="mt-5 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-12 xl:gap-14">
              <div className="min-w-0">
                <h1 className="max-w-5xl text-balance text-pretty text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {model.title}
                </h1>
                <p className="mt-4 max-w-5xl text-pretty text-[1.0625rem] leading-relaxed text-muted-foreground sm:text-lg sm:leading-[1.65]">
                  {model.heroText}
                </p>
                <HeroCtaRow t={tt} model={model} />
              </div>
              <div className="min-w-0 lg:justify-self-end lg:max-w-none">
                <ProductHeroVisual t={tt} model={model} />
              </div>
            </div>
          ) : (
            <>
              <h1 className="mt-5 max-w-5xl text-balance text-pretty text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {model.title}
              </h1>
              <p className="mt-4 max-w-5xl text-pretty text-[1.0625rem] leading-relaxed text-muted-foreground sm:text-lg sm:leading-[1.65]">
                {model.heroText}
              </p>
              <HeroCtaRow t={tt} model={model} />
              <div className="mt-8">
                <ProductHeroVisual t={tt} model={model} />
              </div>
            </>
          )}
        </Container>
      </section>

      <section className={softwareDetailSectionClassName("tint")}>
        <Container className="max-w-7xl xl:max-w-[86rem] 2xl:max-w-[92rem]">
          <SectionHeading
            titleAs="h2"
            accentRule
            eyebrow=""
            title={tt("detail.sections.whatItSolves")}
            description=""
          />
          <div className={softwareDetailSectionGridClassName("three")}>
            {model.solves.map((p) => (
              <article key={p} className={softwareDetailInsightCardClassName()}>
                <div className="flex items-start gap-3.5">
                  <span className={softwareDetailIconBadgeClassName("accent")} aria-hidden>
                    <Target className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.85} />
                  </span>
                  <p className={softwareDetailInsightBodyClassName()}>{p}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section
        id="product-capabilities"
        className={`scroll-mt-24 ${softwareDetailSectionClassName("surface")}`}
      >
        <Container className="max-w-7xl xl:max-w-[86rem] 2xl:max-w-[92rem]">
          <SectionHeading
            titleAs="h2"
            accentRule
            eyebrow=""
            title={tt("detail.sections.keyCapabilities")}
            description=""
          />
          <div className={softwareDetailSectionGridClassName("three")}>
            {model.capabilities.map((c) => (
              <article key={c.title} className={softwareDetailFeatureCardClassName()}>
                <div className="flex items-start gap-3.5">
                  <span className={softwareDetailIconBadgeClassName("accent")} aria-hidden>
                    <Layers3 className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.85} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className={softwareDetailCardTitleClassName()}>{c.title}</h3>
                    <p className={softwareDetailCardBodyClassName()}>{c.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={softwareDetailSectionClassName("tint")}>
        <Container className="max-w-7xl xl:max-w-[86rem] 2xl:max-w-[92rem]">
          <SectionHeading
            titleAs="h2"
            accentRule
            eyebrow=""
            title={tt("detail.sections.howItWorks")}
            description=""
          />
          <div className={softwareDetailSectionGridClassName("workflow")}>
            {model.howItWorks.map((s, idx) => (
              <article key={s.title} className={softwareDetailWorkflowCardClassName()}>
                <div className="flex items-start gap-3.5">
                  <span className={softwareDetailWorkflowStepBadgeClassName()} aria-hidden>
                    {idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className={softwareDetailCardTitleClassName()}>{s.title}</h3>
                      {idx < model.howItWorks.length - 1 ? (
                        <ArrowRight
                          className="hidden h-4 w-4 shrink-0 text-accent/45 xl:inline"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                      ) : null}
                    </div>
                    <p className={softwareDetailCardBodyClassName()}>{s.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={softwareDetailSectionClassName("surface")}>
        <Container className="max-w-7xl xl:max-w-[86rem] 2xl:max-w-[92rem]">
          <SectionHeading
            titleAs="h2"
            accentRule
            eyebrow=""
            title={tt("detail.sections.whoItsFor")}
            description=""
          />
          <div className="mt-7 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-6">
            <div className={softwareDetailAudiencePanelClassName()}>
              <ul className="space-y-1">
                {model.whoItsFor.map((b) => (
                  <li key={b} className={softwareDetailAudienceItemClassName()}>
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-accent"
                      strokeWidth={2.25}
                      aria-hidden
                    />
                    <span className="text-[0.9375rem] leading-[1.62] text-foreground sm:text-base sm:leading-[1.65]">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <aside className={softwareDetailSupportingNoteClassName()}>
              <div className="flex items-start gap-3.5">
                <span className={softwareDetailIconBadgeClassName("primary")} aria-hidden>
                  <Info className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.85} />
                </span>
                <p className={softwareDetailCardBodyClassName()}>
                  {tt("detail.whoSupportingNote")}
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className={softwareDetailSectionClassName("tint")}>
        <Container className="max-w-7xl xl:max-w-[86rem] 2xl:max-w-[92rem]">
          <SectionHeading
            titleAs="h2"
            accentRule
            eyebrow=""
            title={tt("detail.sections.outputs")}
            description=""
          />
          <div className={softwareDetailSectionGridClassName("four")}>
            {model.outputs.map((o) => (
              <article key={o} className={softwareDetailOutputCardClassName()}>
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/[0.08] text-accent transition-colors duration-300 group-hover:border-accent/35 group-hover:bg-accent/[0.12]"
                    aria-hidden
                  >
                    <FileCheck2 className="h-4 w-4" strokeWidth={1.85} />
                  </span>
                  <p className="text-[0.9375rem] font-medium leading-[1.62] text-foreground sm:text-base sm:leading-[1.65]">
                    {o}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className={softwareDetailFinalCtaSectionClassName()}>
        <Container className="relative z-[1] flex max-w-3xl flex-col items-center justify-center text-center">
          <div className={softwareDetailFinalCtaPanelClassName()}>
            <h2 className="mx-auto max-w-[min(100%,38rem)] text-balance text-pretty text-[1.25rem] font-semibold leading-snug tracking-[-0.015em] text-primary-foreground sm:text-2xl sm:leading-snug md:text-[1.625rem]">
              {tt("detail.finalCta.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-primary-foreground/88 sm:mt-5 sm:text-lg sm:leading-[1.65]">
              {tt("detail.finalCta.description")}
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-7 sm:flex-row sm:gap-4">
              <AppButton variant="inverseSolid" asChild size="lg">
                <a href={COMPANY_BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  {tt("finalCta.primaryCta")}
                </a>
              </AppButton>
              <AppButton variant="inverseOutline" asChild size="lg">
                <Link href="/software">{tt("detail.backToSoftware")}</Link>
              </AppButton>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export function loadSoftwareProductDetail(
  t: TranslatorLike,
  slug: SoftwarePortfolioSlug,
): SoftwareProductDetailModel {
  const base = `portfolio.products.${slug}`;

  const readStringArray = (key: string): string[] => {
    const raw = (t as unknown as { raw: (k: string) => unknown }).raw(key);
    if (!Array.isArray(raw)) return [];
    return raw.filter((v): v is string => typeof v === "string");
  };

  const readObjectArray = (key: string): Array<Record<string, unknown>> => {
    const raw = (t as unknown as { raw: (k: string) => unknown }).raw(key);
    if (!Array.isArray(raw)) return [];
    return raw.filter((v): v is Record<string, unknown> => typeof v === "object" && v !== null);
  };

  const readHeroText = (): string => {
    try {
      return t(`${base}.heroText`);
    } catch {
      return t(`${base}.value`);
    }
  };

  let screenshotAlt = "";
  try {
    screenshotAlt = t(`${base}.screenshotAlt`).trim();
  } catch {
    screenshotAlt = t(`${base}.title`);
  }

  return {
    slug,
    pill: optionalString(t, `${base}.pill`),
    title: t(`${base}.title`),
    heroText: readHeroText(),
    solves: readStringArray(`${base}.solves`),
    capabilities: readObjectArray(`${base}.capabilities`)
      .map((obj) => {
        const title = obj.title;
        const description = obj.description;
        if (typeof title !== "string" || typeof description !== "string") return null;
        return { title, description };
      })
      .filter((v): v is Capability => Boolean(v)),
    howItWorks: readObjectArray(`${base}.howItWorks`)
      .map((obj) => {
        const title = obj.title;
        const description = obj.description;
        if (typeof title !== "string" || typeof description !== "string") return null;
        return { title, description };
      })
      .filter((v): v is HowStep => Boolean(v)),
    whoItsFor: readStringArray(`${base}.whoItsFor`),
    outputs: readStringArray(`${base}.outputs`),
    screenshotAlt,
    visualCaption: optionalString(t, `${base}.modalVisualCaption`),
    detailPrimaryCta: optionalString(t, `${base}.detailPrimaryCta`),
  };
}
