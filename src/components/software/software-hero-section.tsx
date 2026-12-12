import { Check } from "lucide-react";

import { AppButton } from "@/components/ui/app-button";
import { Container } from "@/components/container";
import { FlagshipMock } from "@/components/software/mocks/flagship-mock";
import type { IntlTranslator } from "@/lib/i18n-types";
import { readRawStringList, readRawString } from "@/lib/intl-raw";
import { Link } from "@/i18n/navigation";
import { COMPANY_BOOKING_URL } from "@/lib/company";
import { cn } from "@/lib/utils";

type Props = Readonly<{
  t: IntlTranslator;
}>;

export function SoftwareHeroSection({ t }: Props) {
  const trust = readRawStringList(t, "hero.trust").slice(0, 3);
  const eyebrow = readRawString(t, "hero.eyebrow");

  return (
    <section
      className="relative overflow-hidden border-b border-white/10 bg-[#0b1b30] text-white"
      aria-labelledby="software-hero-heading"
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-0",
          "bg-[radial-gradient(900px_520px_at_12%_0%,rgba(8,145,178,0.32),transparent_62%),radial-gradient(760px_480px_at_92%_18%,rgba(99,102,241,0.22),transparent_60%),linear-gradient(180deg,#0b1b30_0%,#0d223b_55%,#0b1b30_100%)]",
        )}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:linear-gradient(rgba(148,163,184,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.16)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_78%)]"
        aria-hidden
      />

      <Container className="relative z-[1] max-w-7xl pt-14 pb-16 sm:pt-16 sm:pb-20 xl:max-w-[86rem] 2xl:max-w-[92rem]">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
          <div className="min-w-0">
            {eyebrow ? (
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-cyan-200/90">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" aria-hidden />
                {eyebrow}
              </p>
            ) : null}
            <h1
              id="software-hero-heading"
              className="mt-5 max-w-[36rem] text-balance text-[2.15rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[2.85rem] lg:text-[3.1rem]"
            >
              {t("hero.title")}
            </h1>
            <p className="mt-5 max-w-[38rem] text-pretty text-[1.0625rem] leading-relaxed text-slate-300 sm:text-lg sm:leading-[1.7]">
              {t("hero.description")}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <AppButton
                asChild
                className="border border-cyan-300/40 bg-accent text-white shadow-[0_18px_44px_-18px_rgba(34,211,238,0.6)] hover:bg-[#0a7e96]"
              >
                <a href={COMPANY_BOOKING_URL} target="_blank" rel="noopener noreferrer">
                  {t("hero.primaryCta")}
                </a>
              </AppButton>
              <AppButton
                variant="inverseOutline"
                asChild
                className="border-white/25 bg-white/[0.04] text-white hover:bg-white/[0.1]"
              >
                <Link href="/software#software-solution-areas">{t("hero.secondaryCta")}</Link>
              </AppButton>
            </div>

            {trust.length > 0 ? (
              <ul className="mt-9 grid gap-2.5 text-sm text-slate-300 sm:grid-cols-3 sm:gap-4">
                {trust.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" strokeWidth={2.4} aria-hidden />
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="relative min-w-0 pb-10 sm:pb-16">
            <div
              className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(34,211,238,0.22),transparent)] blur-2xl"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-2xl shadow-[0_40px_120px_-40px_rgba(0,0,0,0.75)] ring-1 ring-white/15">
              <FlagshipMock t={t} slug="cbam-calculation-engine" priority />
            </div>
            <div className="absolute -bottom-2 left-[-4%] hidden w-[52%] overflow-hidden rounded-xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-white/20 sm:block">
              <FlagshipMock t={t} slug="digital-product-passport-platform" priority />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
