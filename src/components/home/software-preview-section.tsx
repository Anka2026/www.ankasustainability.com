import { ArrowRight, ArrowUpRight } from "lucide-react";

import { AppButton } from "@/components/ui/app-button";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { FlagshipMock } from "@/components/software/mocks/flagship-mock";
import type { IntlTranslator } from "@/lib/i18n-types";
import { readRawString } from "@/lib/intl-raw";
import { SECTION_PAD_EMPHASIS } from "@/lib/section-layout";
import { Link } from "@/i18n/navigation";
import {
  SOFTWARE_FLAGSHIP_ACCENT,
  SOFTWARE_FLAGSHIP_SLUGS,
  SOFTWARE_SUPPORTING_SLUGS,
} from "@/lib/software-flagship";
import { softwareHrefForDisplaySlug } from "@/lib/software-module-anchors";
import { cn } from "@/lib/utils";

type Props = Readonly<{
  t: IntlTranslator;
  tSoftware: IntlTranslator;
}>;

export function SoftwarePreviewSection({ t, tSoftware }: Props) {
  return (
    <section
      className={cn(
        "bg-gradient-to-b from-[var(--section-tint)] via-[var(--section-tint)] to-[var(--section-deep)]",
        SECTION_PAD_EMPHASIS,
      )}
    >
      <Container className="max-w-7xl xl:max-w-[86rem] 2xl:max-w-[92rem]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <SectionHeading
            titleAs="h2"
            accentRule
            align="left"
            eyebrow={t("software.eyebrow")}
            title={t("software.title")}
            description={t("software.description")}
            descriptionClassName="max-w-[min(100%,52rem)] text-pretty text-[0.9375rem] leading-relaxed sm:text-lg sm:leading-[1.65]"
          />
          <AppButton asChild className="shrink-0 self-start lg:self-auto">
            <Link href="/software">
              {t("software.cta")}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </AppButton>
        </div>

        <ul className="mt-10 grid gap-6 sm:mt-12 md:grid-cols-2 xl:grid-cols-4 lg:gap-7">
          {SOFTWARE_FLAGSHIP_SLUGS.map((slug) => {
            const title = readRawString(tSoftware, `portfolio.products.${slug}.title`);
            const regulation = readRawString(tSoftware, `flagship.products.${slug}.regulation`);
            const tagline = readRawString(tSoftware, `flagship.products.${slug}.tagline`);
            const badge = readRawString(tSoftware, `flagship.products.${slug}.badge`);
            const accent = SOFTWARE_FLAGSHIP_ACCENT[slug];
            return (
              <li key={slug} className="min-w-0">
                <Link
                  href={`/software/${slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border/70 bg-white shadow-[0_24px_60px_-44px_rgba(15,23,42,0.5)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-[0_34px_80px_-44px_rgba(15,23,42,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  style={{ borderTopColor: accent, borderTopWidth: 3 }}
                >
                  <div className="border-b border-border/60 bg-gradient-to-b from-slate-50 to-white p-3 sm:p-4">
                    <div className="overflow-hidden rounded-xl ring-1 ring-slate-900/[0.06]">
                      <FlagshipMock t={tSoftware} slug={slug} />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col px-5 py-5 sm:px-6">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {regulation ? (
                        <span
                          className="inline-flex w-fit items-center gap-2 rounded-full px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-[0.06em]"
                          style={{ backgroundColor: `${accent}14`, color: accent }}
                        >
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accent }} aria-hidden />
                          {regulation}
                        </span>
                      ) : null}
                      {badge ? (
                        <span className="inline-flex w-fit items-center rounded-full bg-primary px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-[0.04em] text-primary-foreground">
                          {badge}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-3 text-balance text-lg font-semibold leading-snug tracking-tight text-foreground">
                      {title}
                    </p>
                    {tagline ? (
                      <p className="mt-1.5 text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[0.9375rem]">
                        {tagline}
                      </p>
                    ) : null}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-semibold text-primary transition-colors group-hover:text-accent">
                      {readRawString(tSoftware, "flagship.exploreCta")}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-border/70 bg-background/80 px-5 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:px-6">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {t("software.moreLabel")}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {SOFTWARE_SUPPORTING_SLUGS.map((slug) => (
              <li key={slug}>
                <Link
                  href={softwareHrefForDisplaySlug(slug)}
                  className="inline-flex items-center gap-1 text-sm font-medium text-foreground/85 transition-colors hover:text-accent"
                >
                  {readRawString(tSoftware, `portfolio.products.${slug}.title`)}
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
