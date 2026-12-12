import { ArrowUpRight, BarChart3, ClipboardList, Landmark } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { Link } from "@/i18n/navigation";
import type { IntlTranslator } from "@/lib/i18n-types";
import { readRawString } from "@/lib/intl-raw";
import { SOFTWARE_SUPPORTING_SLUGS } from "@/lib/software-flagship";
import { softwareHrefForDisplaySlug, SOFTWARE_DISPLAY_TO_ANCHOR } from "@/lib/software-module-anchors";

type Props = Readonly<{
  t: IntlTranslator;
}>;

const ICONS: Record<(typeof SOFTWARE_SUPPORTING_SLUGS)[number], LucideIcon> = {
  "cbam-compliance-console": Landmark,
  "supplier-data-evidence-workflow": ClipboardList,
  "esg-evidence-reporting-workspace": BarChart3,
};

export function SoftwareMoreModules({ t }: Props) {
  return (
    <section className="border-b border-border bg-[var(--section-tint)] py-14 sm:py-16" aria-labelledby="software-more-heading">
      <Container className="max-w-7xl xl:max-w-[86rem] 2xl:max-w-[92rem]">
        <SectionHeading
          titleAs="h2"
          titleId="software-more-heading"
          accentRule
          eyebrow={t("moreModules.eyebrow")}
          title={t("moreModules.title")}
          description={t("moreModules.description")}
          descriptionClassName="max-w-[min(100%,48rem)] text-pretty sm:text-base sm:leading-[1.65]"
        />
        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOFTWARE_SUPPORTING_SLUGS.map((slug) => {
            const Icon = ICONS[slug];
            const title = readRawString(t, `portfolio.products.${slug}.title`);
            const summary = readRawString(t, `moreModules.items.${slug}`);
            return (
              <li key={slug} id={SOFTWARE_DISPLAY_TO_ANCHOR[slug]} className="scroll-mt-28">
                <Link
                  href={softwareHrefForDisplaySlug(slug)}
                  className="group flex h-full flex-col rounded-2xl border border-border/80 bg-surface p-5 shadow-[0_16px_44px_-36px_rgba(15,23,42,0.45)] transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_24px_56px_-36px_rgba(8,145,178,0.4)] motion-reduce:transition-none"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.08] text-primary">
                      <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.85} aria-hidden />
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-accent"
                      aria-hidden
                    />
                  </div>
                  <p className="mt-4 text-[0.9375rem] font-semibold leading-snug text-foreground">{title}</p>
                  {summary ? (
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{summary}</p>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
