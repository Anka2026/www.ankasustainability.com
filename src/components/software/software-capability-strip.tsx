import { FileSpreadsheet, FileText, FolderLock, History, Languages, ShieldCheck } from "lucide-react";

import { Container } from "@/components/container";
import type { IntlTranslator } from "@/lib/i18n-types";
import { readRawRecordList } from "@/lib/intl-raw";

type Props = Readonly<{
  t: IntlTranslator;
}>;

const ICONS = [ShieldCheck, History, FolderLock, FileSpreadsheet, FileText, Languages] as const;

export function SoftwareCapabilityStrip({ t }: Props) {
  const items = readRawRecordList(t, "foundations.items")
    .map((i) => ({
      title: typeof i.title === "string" ? i.title : "",
      description: typeof i.description === "string" ? i.description : "",
    }))
    .filter((i) => i.title)
    .slice(0, ICONS.length);

  return (
    <section
      className="relative overflow-hidden border-b border-border bg-[#0b1b30] py-14 text-white sm:py-16"
      aria-labelledby="software-foundations-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(760px_380px_at_85%_0%,rgba(8,145,178,0.25),transparent_60%)]"
        aria-hidden
      />
      <Container className="relative max-w-7xl xl:max-w-[86rem] 2xl:max-w-[92rem]">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-cyan-200/85">
          {t("foundations.eyebrow")}
        </p>
        <h2
          id="software-foundations-heading"
          className="mt-3 max-w-3xl text-balance text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] sm:text-[2.1rem]"
        >
          {t("foundations.title")}
        </h2>
        <p className="mt-4 max-w-3xl text-pretty text-[0.9375rem] leading-relaxed text-slate-300 sm:text-base sm:leading-[1.7]">
          {t("foundations.description")}
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <li
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 ring-1 ring-inset ring-white/[0.03] backdrop-blur-sm"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-200">
                  <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.85} aria-hidden />
                </span>
                <p className="mt-4 text-[0.9375rem] font-semibold leading-snug">{item.title}</p>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-slate-300">{item.description}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}