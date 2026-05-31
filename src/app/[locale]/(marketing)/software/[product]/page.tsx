import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import {
  loadSoftwareProductDetail,
  SoftwareProductDetailView,
} from "@/components/software/software-product-detail-view";
import { routing } from "@/i18n/routing";
import type { IntlTranslator } from "@/lib/i18n-types";
import { isSoftwarePortfolioSlug, SOFTWARE_PORTFOLIO_SLUGS } from "@/lib/software-portfolio";

type PageProps = Readonly<{
  params: Promise<{ locale: string; product: string }>;
}>;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    SOFTWARE_PORTFOLIO_SLUGS.map((product) => ({ locale, product })),
  );
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, product } = await params;
  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) return {};
  if (!isSoftwarePortfolioSlug(product)) return {};

  const t = await getTranslations({ locale, namespace: "softwarePage" });
  const tt = t as IntlTranslator & ((key: string) => string);
  const model = loadSoftwareProductDetail(tt, product);

  return {
    title: `${model.title} | ${tt("meta.title")}`,
    description: model.heroText,
  };
}

export default async function SoftwareProductPage({ params }: PageProps) {
  const { locale, product } = await params;

  if (!routing.locales.includes(locale as (typeof routing.locales)[number])) notFound();
  setRequestLocale(locale);

  if (!isSoftwarePortfolioSlug(product)) notFound();

  const t = await getTranslations({ locale, namespace: "softwarePage" });
  const tt = t as IntlTranslator & ((key: string) => string);
  const model = loadSoftwareProductDetail(tt, product);

  return <SoftwareProductDetailView t={t} model={model} />;
}
