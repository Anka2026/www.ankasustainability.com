import { ArrowRight, Check } from "lucide-react";

import { AppButton } from "@/components/ui/app-button";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { FlagshipMock } from "@/components/software/mocks/flagship-mock";
import { Link } from "@/i18n/navigation";
import type { IntlTranslator } from "@/lib/i18n-types";
import { readRawRecordList, readRawString, readRawStringList } from "@/lib/intl-raw";
import {
  SOFTWARE_FLAGSHIP_ACCENT,
  SOFTWARE_FLAGSHIP_SLUGS,
  type SoftwareFlagshipSlug,
} from "@/lib/software-flagship";
import { SOFTWARE_DISPLAY_TO_ANCHOR } from "@/lib/software-module-anchors";
import { cn } from "@/lib/utils";

type Props = Readonly<{
  t: IntlTranslator;
}>;

const DEMO_MAIL_TO = "info@ankasustainability.com";

function demoMailHref(t: IntlTranslator, product: string): string {
  const tt = t as unknown as (key: string, values?: Record<string, string>) => string;
  const subject = encodeURIComponent(tt("portfolio.demoMailSubject", { product }));
  const body = encodeURIComponent(tt("portfolio.demoMailBody", { product }));
  return `mailto:${DEMO_MAIL_TO}?subject=${subject}&body=${body}`;
}

function FlagshipRow({
  t,
  slug,
  index,
}: Readonly<{ t: IntlTranslator; slug: SoftwareFlagshipSlug; index: number }>) {
  const base = `flagship.products.${slug}`;
  const title = readRawString(t, `portfolio.products.${slug}.title`);
  const regulation = readRawString(t, `${base}.regulation`);
  const tagline = readRawString(t, `${base}.tagline`);
  const badge = readRawString(t, `${base}.badge`);
  const description = readRawString(t, `${base}.description`);
  const highlights = readRawStringList(t, `${base}.highlights`).slice(0, 6);
  const stats = readRawRecordList(t, `${base}.stats`)
    .map((s) => ({
      value: typeof s.value === "string" ? s.value : "",
      label: typeof s.label === "string" ? s.label : "",
    }))
    .filter((s) => s.value && s.label)
    .slice(0, 3);
  const accent = SOFTWARE_FLAGSHIP_ACCENT[slug];
  const reversed = index % 2 === 1;

  // Two-row grid on lg: row 1 = text | image, row 2 = stats | buttons.
  // Row 2 items are vertically centred so stats and buttons share one level.
  const textCol = reversed ? "lg:col-start-2" : "lg:col-start-1";
  const mediaCol = reversed ? "lg:col-start-1" : "lg:col-start-2";

  return (
    <article
      id={SOFTWARE_DISPLAY_TO_ANCHOR[slug]}
      className="scroll-mt-28 border-t border-border/70 py-9 first:border-t-0 first:pt-2 sm:py-10 lg:py-12"
      aria-labelledby={`flagship-${slug}-title`}
    >
      <div
        className={cn(
          "grid gap-x-8 gap-y-6 lg:items-start lg:gap-x-10 xl:gap-x-12",
          reversed
            ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
            : "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]",
        )}
      >
        <div className={cn("min-w-0 lg:row-start-1", textCol)}>
          <div className="flex flex-wrap items-center gap-2">
            {regulation ? (
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.08em]"
                style={{ borderColor: `${accent}40`, backgroundColor: `${accent}12`, color: accent }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} aria-hidden />
                {regulation}
              </span>
            ) : null}
            {badge ? (
              <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-[0.6875rem] font-semibold tracking-[0.06em] text-primary-foreground">
                {badge}
              </span>
            ) : null}
          </div>
          <h3
            id={`flagship-${slug}-title`}
            className="mt-4 text-balance text-[1.65rem] font-semibold leading-[1.15] tracking-[-0.02em] text-foreground sm:text-[2rem]"
          >
            {title}
          </h3>
          {tagline ? (
            <p className="mt-3 text-pretty text-lg font-medium leading-snug text-foreground/85 sm:text-xl">
              {tagline}
            </p>
          ) : null}
          {description ? (
            <p className="mt-4 max-w-[40rem] text-pretty text-[0.9375rem] leading-relaxed text-muted-foreground sm:text-base sm:leading-[1.7]">
              {description}
            </p>
          ) : null}

          {highlights.length > 0 ? (
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm leading-snug text-foreground/90 sm:text-[0.9375rem]">
                  <span
                    className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: `${accent}18`, color: accent }}
                    aria-hidden
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className="min-w-0">{h}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {stats.length > 0 ? (
          <dl
            className={cn(
              "grid grid-cols-3 gap-3 border-y border-border/70 py-4 lg:row-start-2 lg:self-start",
              textCol,
            )}
          >
            {stats.map((s) => (
              <div key={s.label} className="min-w-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-[1.35rem] font-semibold tracking-tight text-foreground sm:text-[1.6rem]">
                  {s.value}
                </dd>
                <dd className="mt-1 text-xs leading-snug text-muted-foreground sm:text-[0.8125rem]">{s.label}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        <div className={cn("relative min-w-0 lg:row-start-1", mediaCol)}>
          <div
            className="pointer-events-none absolute -inset-5 rounded-[2.5rem] opacity-70 blur-2xl"
            style={{ background: `radial-gradient(closest-side, ${accent}30, transparent)` }}
            aria-hidden
          />
          <Link
            href={`/software/${slug}`}
            className="group relative block overflow-hidden rounded-2xl bg-white shadow-[0_34px_90px_-48px_rgba(15,23,42,0.55)] ring-1 ring-slate-900/[0.06] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            aria-label={title}
          >
            <FlagshipMock t={t} slug={slug} />
          </Link>
        </div>

        <div
          className={cn(
            "flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:row-start-2 lg:self-stretch lg:items-end",
            mediaCol,
          )}
        >
          <AppButton asChild className="h-11">
            <Link href={`/software/${slug}`}>
              {t("flagship.exploreCta")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </AppButton>
          <AppButton variant="outline" asChild className="h-11">
            <a href={demoMailHref(t, title)}>{t("portfolio.actions.requestDemo")}</a>
          </AppButton>
        </div>
      </div>
    </article>
  );
}

export function SoftwareFlagshipShowcase({ t }: Props) {
  return (
    <section
      id="software-solution-areas"
      className="scroll-mt-24 border-b border-border bg-surface pt-14 pb-6 sm:pt-16 lg:pt-20"
      aria-labelledby="software-flagship-heading"
    >
      <Container className="max-w-7xl xl:max-w-[86rem] 2xl:max-w-[92rem]">
        <SectionHeading
          titleAs="h2"
          titleId="software-flagship-heading"
          accentRule
          eyebrow={t("flagship.eyebrow")}
          title={t("flagship.title")}
          description={t("flagship.description")}
          descriptionClassName="max-w-[min(100%,52rem)] text-pretty text-[0.9375rem] leading-relaxed sm:text-lg sm:leading-[1.65]"
        />
        <div className="mt-6">
          {SOFTWARE_FLAGSHIP_SLUGS.map((slug, index) => (
            <FlagshipRow key={slug} t={t} slug={slug} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
