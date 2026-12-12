import { getTranslations, setRequestLocale } from "next-intl/server";

import { Container } from "@/components/container";
import { LegalHero, LegalProseSection } from "@/components/legal";
import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { getPublishedPolicies } from "@/lib/policies";
import { SECTION_PAD_STANDARD, SECTION_PAD_STRIP } from "@/lib/section-layout";
import { cn } from "@/lib/utils";

type PageProps = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as AppLocale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "policiesPage" });

  return {
    title: t("meta.title"),
    description: t("meta.description"),
  };
}

export default async function PoliciesPage({ params }: PageProps) {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations("policiesPage");
  const published = getPublishedPolicies();

  return (
    <>
      <LegalHero
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        titleId="policies-heading"
      />
      <section
        className={cn("bg-background", SECTION_PAD_STRIP)}
        aria-labelledby="policies-intro"
      >
        <Container>
          <p
            id="policies-intro"
            className="max-w-3xl text-sm leading-[1.65] text-muted-foreground sm:text-[0.9375rem] sm:leading-[1.7]"
          >
            {t("intro")}
          </p>
        </Container>
      </section>

      <section
        className={cn("bg-surface", SECTION_PAD_STANDARD)}
        aria-labelledby="policies-list-heading"
      >
        <Container>
          <h2
            id="policies-list-heading"
            className="text-xs font-semibold tracking-[0.2em] text-primary uppercase"
          >
            {t("list.title")}
          </h2>
          <ul className="mt-6 max-w-3xl divide-y divide-border/70 border-y border-border/70">
            {published.map((entry) => (
              <li key={entry.slug}>
                <Link
                  href={`/policies/${entry.slug}`}
                  className="group flex flex-col gap-1 py-4 transition-colors sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground group-hover:text-primary sm:text-[0.9375rem]">
                      {t(`items.${entry.messageKey}.title`)}
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">
                      {t("list.documentMeta", {
                        documentNo: entry.documentNo,
                        issueDate: entry.issueDate,
                        revision: entry.revision,
                      })}
                    </span>
                  </span>
                  <span className="text-sm text-muted-foreground sm:max-w-[16rem] sm:text-right">
                    {t(`items.${entry.messageKey}.summary`)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <LegalProseSection id="related" title={t("related.title")}>
        <ul className="space-y-2">
          <li>
            <Link
              href="/privacy"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {t("related.privacy")}
            </Link>
          </li>
          <li>
            <Link
              href="/terms"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {t("related.terms")}
            </Link>
          </li>
          <li>
            <Link
              href="/legal-notice"
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              {t("related.legalNotice")}
            </Link>
          </li>
        </ul>
      </LegalProseSection>

      <LegalProseSection id="contact" title={t("contact.title")}>
        <p>{t("contact.body")}</p>
      </LegalProseSection>
    </>
  );
}
