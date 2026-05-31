"use client";

import { AppButton } from "@/components/ui/app-button";
import { SoftwareModulePreviewPanel } from "@/components/software/software-module-preview-panel";
import { homeCardClassName } from "@/lib/home-classes";
import { Link } from "@/i18n/navigation";
import { isCbamDisplaySlug } from "@/lib/software-module-anchors";
import { isSoftwarePortfolioSlug } from "@/lib/software-portfolio";
import { cn } from "@/lib/utils";

export type SoftwarePortfolioProductDto = Readonly<{
  slug: string;
  anchorId?: string;
  pill: string;
  title: string;
  summary: string;
  bullets: readonly string[];
  previewChips: readonly string[];
  previewBadge: string;
  screenshotSrc: string | null;
  screenshotAlt: string;
  demoMailHref: string;
}>;

type Props = Readonly<{
  products: readonly SoftwarePortfolioProductDto[];
  explorePlatformCta: string;
  requestDemoCta: string;
}>;

const ACCENT_CTA_BASE = cn(
  "border border-accent/50 bg-accent text-white shadow-[0_12px_32px_-18px_rgba(8,145,178,0.48)] transition-all duration-200",
  "hover:-translate-y-0.5 hover:border-accent/70 hover:bg-[#0a7e96] hover:shadow-[0_20px_44px_-20px_rgba(8,145,178,0.55)]",
  "active:translate-y-0",
);

const PRIMARY_CARD_CTA = cn(
  "w-full max-w-full justify-center text-center leading-snug whitespace-nowrap px-3 sm:px-4",
  ACCENT_CTA_BASE,
);

const OUTLINE_CARD_BASE = cn(
  "border border-slate-300/90 bg-white/90 text-foreground transition-all duration-200",
  "hover:border-accent/45 hover:bg-[rgba(8,145,178,0.07)] hover:text-primary hover:shadow-sm",
);

const OUTLINE_CARD_CTA = cn(
  "w-full max-w-full justify-center text-center leading-snug whitespace-normal px-3 sm:px-4",
  OUTLINE_CARD_BASE,
);

function PortfolioCardPreviewStrip({
  product,
  priority = false,
}: {
  product: SoftwarePortfolioProductDto;
  priority?: boolean;
}) {
  return (
    <SoftwareModulePreviewPanel
      imageSrc={product.screenshotSrc}
      imageAlt={product.screenshotAlt || product.title}
      fallbackTitle={product.title}
      previewBadge={product.previewBadge}
      fallbackChips={product.previewChips}
      density="card"
      priority={priority}
    />
  );
}

export function SoftwarePortfolioClient({
  products,
  explorePlatformCta,
  requestDemoCta,
}: Props) {
  const cbamProducts = products.filter((p) => isCbamDisplaySlug(p.slug));
  const otherProducts = products.filter((p) => !isCbamDisplaySlug(p.slug));

  function renderProductCard(p: SoftwarePortfolioProductDto, loadPriority = false) {
    const detailHref = isSoftwarePortfolioSlug(p.slug)
      ? (`/software/${p.slug}` as const)
      : "/software";

    return (
      <article
        key={p.slug}
        id={p.anchorId}
        className={cn(
          homeCardClassName(true),
          "flex h-full flex-col overflow-hidden bg-background transition-shadow duration-300",
          "hover:shadow-[0_28px_64px_-44px_rgba(15,23,42,0.28)]",
          p.anchorId && "scroll-mt-32",
        )}
      >
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="shrink-0 px-6 pt-6 sm:px-7 sm:pt-7">
            <PortfolioCardPreviewStrip product={p} priority={loadPriority} />
          </div>
          <div className="flex min-h-0 flex-1 flex-col px-6 pb-6 pt-5 sm:px-7 sm:pb-7 sm:pt-5">
            <div className="shrink-0">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex max-w-[min(100%,18rem)] rounded-full border border-border/80 bg-[var(--section-tint)] px-2.5 py-0.5 text-[0.6875rem] font-semibold tracking-wide text-muted-foreground">
                  {p.pill}
                </span>
              </div>
              <h3 className="mt-3 max-w-prose text-balance text-[1.05rem] font-semibold leading-snug tracking-tight text-foreground sm:text-[1.1rem]">
                {p.title}
              </h3>
              <p className="mt-2.5 text-pretty text-[0.9375rem] leading-relaxed text-muted-foreground sm:text-base sm:leading-[1.58]">
                {p.summary}
              </p>
            </div>
            <ul className="mt-3 min-h-0 flex-1 space-y-2 border-t border-border/60 pt-3 text-sm leading-snug text-foreground/90">
              {p.bullets.map((line) => (
                <li key={line} className="flex gap-2">
                  <span
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/55"
                    aria-hidden
                  />
                  <span className="min-w-0 break-words">{line}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto min-w-0 border-t border-border/60 pt-4 sm:pt-5">
              <div className="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                <AppButton asChild className={PRIMARY_CARD_CTA}>
                  <Link href={detailHref}>{explorePlatformCta}</Link>
                </AppButton>
                <AppButton variant="outline" asChild className={OUTLINE_CARD_CTA}>
                  <a href={p.demoMailHref}>{requestDemoCta}</a>
                </AppButton>
              </div>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="mt-10 space-y-6 sm:mt-12">
      {cbamProducts.length > 0 ? (
        <div id="cbam" className="scroll-mt-32">
          <div className="grid auto-rows-fr gap-6 sm:grid-cols-2">
            {cbamProducts.map((p, index) => renderProductCard(p, index === 0))}
          </div>
        </div>
      ) : null}
      <div className="grid auto-rows-fr gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {otherProducts.map((p, index) =>
          renderProductCard(p, cbamProducts.length === 0 && index === 0),
        )}
      </div>
    </div>
  );
}
