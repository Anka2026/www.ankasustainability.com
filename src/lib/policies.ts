/**
 * Corporate policy registry. Official text lives in the linked PDF.
 */
export type PolicySlug =
  | "environment"
  | "quality"
  | "human-resources"
  | "non-discrimination"
  | "child-forced-labour"
  | "resource-efficiency";

export type PolicyEntry = Readonly<{
  slug: PolicySlug;
  /** i18n key under policiesPage.items.<key> */
  messageKey: string;
  published: boolean;
  documentNo: string;
  issueDate: string;
  revision: string;
  /** Public URL path under /policies/ */
  pdfPath: string;
}>;

export const POLICY_ENTRIES: readonly PolicyEntry[] = [
  {
    slug: "environment",
    messageKey: "environment",
    published: true,
    documentNo: "ANKA-01",
    issueDate: "01.09.2026",
    revision: "00",
    pdfPath: "/policies/anka-01-environment-policy.pdf",
  },
  {
    slug: "quality",
    messageKey: "quality",
    published: true,
    documentNo: "ANKA-02",
    issueDate: "01.09.2026",
    revision: "00",
    pdfPath: "/policies/anka-02-quality-policy.pdf",
  },
  {
    slug: "human-resources",
    messageKey: "humanResources",
    published: true,
    documentNo: "ANKA-03",
    issueDate: "01.09.2026",
    revision: "00",
    pdfPath: "/policies/anka-03-human-resources-policy.pdf",
  },
  {
    slug: "non-discrimination",
    messageKey: "nonDiscrimination",
    published: true,
    documentNo: "ANKA-04",
    issueDate: "01.09.2026",
    revision: "00",
    pdfPath: "/policies/anka-04-non-discrimination-procedure.pdf",
  },
  {
    slug: "child-forced-labour",
    messageKey: "childForcedLabour",
    published: true,
    documentNo: "ANKA-05",
    issueDate: "01.09.2026",
    revision: "00",
    pdfPath: "/policies/anka-05-child-forced-labour-prevention-policy.pdf",
  },
  {
    slug: "resource-efficiency",
    messageKey: "resourceEfficiency",
    published: true,
    documentNo: "ANKA-06",
    issueDate: "01.09.2026",
    revision: "00",
    pdfPath: "/policies/anka-06-resource-efficiency-policy.pdf",
  },
];

export function getPublishedPolicies(): readonly PolicyEntry[] {
  return POLICY_ENTRIES.filter((entry) => entry.published);
}

export function getPolicyBySlug(slug: string): PolicyEntry | undefined {
  return POLICY_ENTRIES.find((entry) => entry.slug === slug);
}
