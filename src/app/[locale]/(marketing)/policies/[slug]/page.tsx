import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Container } from "@/components/container";
import { LegalHero, LegalProseSection } from "@/components/legal";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { getPolicyBySlug, getPublishedPolicies } from "@/lib/policies";
import { SECTION_PAD_STRIP } from "@/lib/section-layout";
import { cn } from "@/lib/utils";

type PageProps = Readonly<{
  params: Promise<{ locale: string; slug: string }>;
}>;

export function generateStaticParams() {
  return getPublishedPolicies().map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, slug } = await params;

  if (!routing.locales.includes(locale as AppLocale)) {
    return {};
  }

  const entry = getPolicyBySlug(slug);
  if (!entry?.published) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "policiesPage" });

  return {
    title: t(`items.${entry.messageKey}.title`),
    description: t(`items.${entry.messageKey}.summary`),
  };
}

export default async function PolicyDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;

  setRequestLocale(locale);

  const entry = getPolicyBySlug(slug);
  if (!entry?.published) {
    notFound();
  }

  const t = await getTranslations("policiesPage");
  const title = t(`items.${entry.messageKey}.title`);
  const body = t(`items.${entry.messageKey}.body`);

  return (
    <>
      <LegalHero
        eyebrow={t("hero.eyebrow")}
        title={title}
        titleId={`policy-${entry.slug}-heading`}
      />
      <section className={cn("bg-background", SECTION_PAD_STRIP)}>
        <Container>
          <p className="text-xs font-medium tracking-[0.04em] text-muted-foreground">
            {t("detail.documentMeta", {
              documentNo: entry.documentNo,
              issueDate: entry.issueDate,
              revision: entry.revision,
            })}
          </p>
          <p className="mt-5 max-w-3xl whitespace-pre-line text-sm leading-[1.65] text-muted-foreground sm:text-[0.9375rem] sm:leading-[1.7]">
            {body}
          </p>
          <p className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={entry.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t("detail.openPdf")}
            </a>
            <Link
              href="/policies"
              className="text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              {t("detail.backToPolicies")}
            </Link>
          </p>
          <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">
            {t("detail.pdfNote")}
          </p>
        </Container>
      </section>
      <LegalProseSection id="contact" title={t("contact.title")}>
        <p>{t("contact.body")}</p>
      </LegalProseSection>
    </>
  );
}
