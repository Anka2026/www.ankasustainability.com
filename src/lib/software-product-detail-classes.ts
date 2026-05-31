import { cn } from "@/lib/utils";

/** Shared hover polish for interactive detail cards (graceful on touch — no layout shift required). */
export const softwareDetailCardHoverClassName = cn(
  "transition-[transform,box-shadow,border-color,background-color] duration-300 ease-out",
  "motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-[var(--shadow-card-hover)]",
  "motion-safe:hover:border-accent/22",
);

export function softwareDetailSectionClassName(variant: "tint" | "surface") {
  return cn(
    "border-b border-border/80 py-11 sm:py-13",
    variant === "tint" && "bg-[var(--section-tint)]",
    variant === "surface" && "bg-surface",
  );
}

export function softwareDetailSectionGridClassName(columns: "three" | "two" | "four" | "workflow") {
  return cn(
    "mt-7",
    columns === "three" && "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6",
    columns === "two" && "grid gap-5 sm:grid-cols-2 lg:gap-6",
    columns === "four" &&
      "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6",
    columns === "workflow" &&
      "grid gap-5 sm:grid-cols-2 xl:grid-cols-3 xl:gap-6 xl:[&>article]:relative",
  );
}

/** “Why it exists” — insight / problem cards with left accent. */
export function softwareDetailInsightCardClassName() {
  return cn(
    "group relative overflow-hidden rounded-[1.35rem] border border-accent/14 p-6 sm:p-7 lg:p-8",
    "bg-gradient-to-br from-[var(--section-teal-wash)] via-surface to-background",
    "shadow-[0_18px_52px_-34px_rgba(8,145,178,0.28),0_12px_40px_-28px_rgba(15,23,42,0.12)]",
    "ring-1 ring-inset ring-accent/10",
    "before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-gradient-to-b before:from-accent before:via-accent/55 before:to-primary/25",
    softwareDetailCardHoverClassName,
  );
}

/** Key capabilities — structured feature cards. */
export function softwareDetailFeatureCardClassName() {
  return cn(
    "group relative overflow-hidden rounded-[1.35rem] border border-border/80 p-6 sm:p-7 lg:p-8",
    "bg-gradient-to-b from-surface via-surface to-[color-mix(in_srgb,var(--accent-soft)_14%,var(--surface))]",
    "shadow-[var(--shadow-card)] ring-1 ring-inset ring-primary/[0.05]",
    "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-accent/35 before:to-transparent",
    softwareDetailCardHoverClassName,
  );
}

/** Core workflow — directional step cards. */
export function softwareDetailWorkflowCardClassName() {
  return cn(
    "group relative overflow-hidden rounded-[1.35rem] border border-border/80 p-6 sm:p-7 lg:p-8",
    "bg-surface shadow-[var(--shadow-card)] ring-1 ring-inset ring-primary/[0.05]",
    "xl:before:pointer-events-none xl:before:absolute xl:before:top-[2.65rem] xl:before:-right-3 xl:before:z-[1] xl:before:hidden xl:before:h-px xl:before:w-6 xl:before:bg-gradient-to-r xl:before:from-accent/35 xl:before:to-accent/10 xl:last:before:hidden",
    softwareDetailCardHoverClassName,
  );
}

export function softwareDetailWorkflowStepBadgeClassName() {
  return cn(
    "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/28",
    "bg-gradient-to-br from-accent/[0.14] to-accent/[0.06] text-sm font-semibold tabular-nums text-primary",
    "shadow-[0_10px_24px_-16px_rgba(8,145,178,0.45),inset_0_1px_0_0_rgba(255,255,255,0.85)]",
    "ring-1 ring-inset ring-accent/12 transition-colors duration-300 group-hover:border-accent/40 group-hover:bg-accent/[0.16]",
  );
}

/** Who it is for — grouped audience panel. */
export function softwareDetailAudiencePanelClassName() {
  return cn(
    "rounded-[1.35rem] border border-border/80 bg-gradient-to-br from-surface via-surface to-[color-mix(in_srgb,var(--accent-soft)_10%,var(--surface))]",
    "p-6 shadow-[var(--shadow-card)] ring-1 ring-inset ring-primary/[0.05] sm:p-7 lg:p-8",
  );
}

export function softwareDetailAudienceItemClassName() {
  return cn(
    "flex gap-3 rounded-xl border border-transparent px-3 py-2.5 transition-colors duration-200",
    "hover:border-accent/12 hover:bg-accent/[0.05]",
  );
}

export function softwareDetailSupportingNoteClassName() {
  return cn(
    "relative overflow-hidden rounded-[1.35rem] border border-primary/12 p-6 sm:p-7 lg:p-8",
    "bg-gradient-to-br from-primary/[0.04] via-surface to-[color-mix(in_srgb,var(--accent-soft)_12%,var(--surface))]",
    "shadow-[0_16px_44px_-32px_rgba(15,23,42,0.14)] ring-1 ring-inset ring-primary/[0.06]",
    "before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-[3px] before:bg-gradient-to-b before:from-primary/35 before:to-accent/25",
  );
}

/** Outputs — tangible deliverable tiles. */
export function softwareDetailOutputCardClassName() {
  return cn(
    "group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-accent/16 p-5 sm:p-6",
    "bg-gradient-to-br from-[color-mix(in_srgb,var(--accent-soft)_22%,var(--surface))] via-surface to-background",
    "shadow-[0_14px_40px_-28px_rgba(8,145,178,0.22),0_8px_24px_-20px_rgba(15,23,42,0.1)]",
    "ring-1 ring-inset ring-accent/10",
    softwareDetailCardHoverClassName,
  );
}

export function softwareDetailIconBadgeClassName(variant: "accent" | "primary" = "accent") {
  return cn(
    "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
    variant === "accent" &&
      "border-accent/22 bg-accent/[0.1] text-accent shadow-[0_10px_26px_-18px_rgba(8,145,178,0.42),inset_0_1px_0_0_rgba(255,255,255,0.88)]",
    variant === "primary" &&
      "border-primary/15 bg-primary/[0.06] text-primary shadow-[0_10px_26px_-18px_rgba(47,61,74,0.25),inset_0_1px_0_0_rgba(255,255,255,0.88)]",
    "transition-[transform,box-shadow,border-color] duration-300 group-hover:scale-[1.02] group-hover:border-accent/35",
  );
}

export function softwareDetailCardTitleClassName() {
  return "text-[1.02rem] font-semibold leading-snug tracking-tight text-foreground sm:text-[1.0625rem]";
}

export function softwareDetailCardBodyClassName() {
  return "mt-3 text-[0.9375rem] leading-[1.68] text-muted-foreground sm:text-base sm:leading-[1.7]";
}

export function softwareDetailInsightBodyClassName() {
  return "text-[0.9375rem] leading-[1.68] text-foreground/88 sm:text-base sm:leading-[1.7]";
}

export function softwareDetailFinalCtaSectionClassName() {
  return cn(
    "relative overflow-hidden border-t border-primary/20 bg-primary text-primary-foreground",
    "pt-10 pb-8 sm:pt-11 sm:pb-9 md:pt-12 md:pb-10",
    "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(900px_320px_at_50%_0%,rgba(8,145,178,0.22),transparent_62%)]",
    "after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-accent/45 after:to-transparent",
  );
}

export function softwareDetailFinalCtaPanelClassName() {
  return cn(
    "relative rounded-[1.5rem] border border-white/10 bg-white/[0.04] px-6 py-8 sm:px-8 sm:py-9",
    "shadow-[0_24px_64px_-40px_rgba(0,0,0,0.35)] ring-1 ring-inset ring-white/10 backdrop-blur-[2px]",
  );
}
