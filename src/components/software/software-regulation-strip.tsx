import { Container } from "@/components/container";
import type { IntlTranslator } from "@/lib/i18n-types";
import { readRawRecordList, readRawString } from "@/lib/intl-raw";

type Props = Readonly<{
  t: IntlTranslator;
}>;

export function SoftwareRegulationStrip({ t }: Props) {
  const label = readRawString(t, "regulations.label");
  const items = readRawRecordList(t, "regulations.items")
    .map((i) => ({
      code: typeof i.code === "string" ? i.code : "",
      name: typeof i.name === "string" ? i.name : "",
    }))
    .filter((i) => i.code);

  if (items.length === 0) return null;

  return (
    <section className="border-b border-border bg-[var(--section-tint)]" aria-label={label || undefined}>
      <Container className="max-w-7xl py-6 xl:max-w-[86rem] 2xl:max-w-[92rem]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
          {label ? (
            <p className="shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {label}
            </p>
          ) : null}
          <ul className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {items.map((i) => (
              <li
                key={i.code}
                className="rounded-xl border border-border/80 bg-surface/90 px-3.5 py-2.5 shadow-[0_10px_30px_-26px_rgba(15,23,42,0.4)]"
              >
                <p className="text-sm font-semibold tracking-tight text-foreground">{i.code}</p>
                {i.name ? <p className="mt-0.5 text-[0.75rem] leading-snug text-muted-foreground">{i.name}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
