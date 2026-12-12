import type { JsonObject } from "@/lib/merge-messages";

export const enSoftwarePortfolioPatch: JsonObject = {
  softwarePage: {
    portfolio: {
      title: "Arvenza Software Portfolio",
      description:
        "Platforms designed around the day-to-day compliance work of importers, exporters and manufacturers. Each one brings your data model, supplier follow-up, evidence and approval history together in a single workspace dedicated to your organisation",
      actions: {
        viewSolution: "View Solution",
        requestDemo: "Book a Demo",
        explorePlatformStructure: "Explore Platform Structure",
      },
      previewBadge: "Platform preview",
      products: {
        "cbam-compliance-console": {
          title: "Arvenza CBAM Compliance Console",
          summary:
            "One console for importer teams: embedded emissions calculations by CN code and import line, supplier declaration follow-up, an early estimate of certificate obligations and CBAM declaration preparation",
          modalVisualCaption:
            "CBAM Compliance Console dashboard showing the import portfolio, supplier declaration status and calculation tracking",
          bullets: [
            "Import portfolio view by CN code",
            "Line-level and batch embedded emissions calculations",
            "Supplier declaration collection with validation checks",
            "Certificate cost and obligation estimates",
            "Management dashboard for declaration-period preparation",
          ],
          screenshotAlt:
            "Arvenza CBAM Compliance Console showing the import portfolio, supplier data status and CBAM workflow tracking",
          heroText:
            "Arvenza CBAM Compliance Console brings CN codes, supplier declarations, embedded emissions results and certificate obligations into one workspace built around the importer's needs. Finance, trade and compliance teams work from the same calculation logic, see missing data in time and give management a clear picture of preparation before the declaration period. The platform does not replace regulatory interpretation",
          solves: [
            "Import portfolios span hundreds of CN codes and suppliers, yet CBAM preparation still runs on scattered spreadsheets and email chains",
            "When each import line is checked a different way, embedded emissions calculations and supplier evidence stop matching up",
            "Certificate obligations and their cost impact often reach decision-makers only when the reporting deadline is close and little time is left for review",
          ],
          capabilities: [
            {
              title: "Import portfolio and CN code mapping",
              description:
                "Organizes in-scope products, CN codes and supplier relationships in one portfolio view",
            },
            {
              title: "Batch and line-level calculations",
              description:
                "Calculates embedded emissions for every import line and batch under the same methodology controls",
            },
            {
              title: "Supplier declaration intake",
              description:
                "Keeps supplier data requests, responses and missing-field follow-up in one traceable workflow",
            },
            {
              title: "Validation against reference data",
              description:
                "Runs every calculation through validation rules and reference data checks before it is used for reporting",
            },
            {
              title: "Certificate obligation overview",
              description:
                "Shows certificate volumes, cost impact and estimated obligations on one screen for finance and management review",
            },
            {
              title: "Data gap and status monitoring",
              description:
                "Highlights missing supplier data, open revisions and preparation status by product and supplier",
            },
            {
              title: "Internal review workflow",
              description:
                "Manages review steps, notes and approvals in one flow before results move into reporting",
            },
            {
              title: "Management readiness dashboard",
              description:
                "Gives management a summary of CBAM preparation progress, priorities and where risk is concentrated",
            },
          ],
          howItWorks: [
            {
              title: "Consolidate import scope",
              description:
                "Map CN codes, suppliers and import lines, each with a named owner, in one CBAM workspace",
            },
            {
              title: "Intake and validate supplier data",
              description:
                "Collect declarations, apply reference checks and track missing fields through structured follow-up",
            },
            {
              title: "Calculate and track obligations",
              description:
                "Run batch calculations and track certificate obligations alongside data quality indicators",
            },
            {
              title: "Review and prepare for reporting",
              description:
                "Complete internal review and get calculation results ready for the declaration period",
            },
          ],
          whoItsFor: [
            "Importer and trade operations teams",
            "Finance teams assessing the cost impact of CBAM",
            "Compliance teams responsible for consistent CBAM calculations",
            "Procurement teams coordinating supplier declarations",
            "Executives who need a clear view of preparation across the portfolio",
          ],
          outputs: [
            "Batch calculation results with validation notes",
            "Supplier follow-up and missing-data logs",
            "Certificate obligation summaries",
            "Internal review and approval records",
            "Management readiness dashboards",
          ],
          detailPrimaryCta: "Book a Demo",
        },
        "supplier-data-evidence-workflow": {
          pill: "Supplier data",
          title: "Arvenza Supplier Data Collection & Evidence Workflow",
          summary:
            "Replaces supplier follow-up by email with structured data requests, missing-field tracking, linked evidence and an approval flow. Built for Scope 3, buyer questionnaires and supply chain compliance programmes",
          modalVisualCaption:
            "Supplier data workspace with request tracking, missing fields, evidence files and approval status",
          bullets: [
            "Template-based supplier data requests and response intake",
            "Missing-field tracking with a named owner and due date",
            "Evidence files linked to responses and control steps",
            "Revision, approval and audit trail records",
            "Readiness panel for buyer and compliance requests",
          ],
          screenshotAlt:
            "Arvenza Supplier Data Collection and Evidence Workflow dashboard with request status and evidence tracking",
          heroText:
            "Arvenza Supplier Data Collection & Evidence Workflow brings the requesting, validating and approving of supplier data into one place. Sustainability, procurement and compliance teams leave scattered email traffic behind and work with structured requests in which gaps are visible, evidence is linked to the relevant field and approval history is kept. As a result, Scope 3 programmes, buyer audits and regulatory data requests receive more consistent answers",
          solves: [
            "When requests, responses and evidence sit in email threads, no one can see who is waiting on what, and the supplier data programme stalls",
            "Across many suppliers, missing fields and revision rounds slip out of view, delaying both buyer responses and the compliance timeline",
            "When documents are not linked to the relevant data field, supplier and approval step, it becomes unclear which evidence supports what",
          ],
          capabilities: [
            {
              title: "Structured data request templates",
              description:
                "Sends requests consistently using standard field sets tailored to each programme or buyer",
            },
            {
              title: "Supplier response intake",
              description:
                "Collects responses with validation rules, field-level notes and supplier communication history",
            },
            {
              title: "Missing-field and gap tracking",
              description:
                "Shows incomplete fields with their owner, priority and follow-up status in one panel",
            },
            {
              title: "Evidence file management",
              description:
                "Links certificates, declarations and supporting files to requests, fields and approvals",
            },
            {
              title: "Revision and approval workflow",
              description:
                "Manages review, revision and sign-off steps with a complete audit trail",
            },
            {
              title: "Supplier communication history",
              description:
                "Keeps request history, reminders and supplier interactions alongside the data records",
            },
            {
              title: "Programme and buyer request mapping",
              description:
                "Aligns supplier data collection to Scope 3, CBAM, EUDR or buyer-specific requirements",
            },
            {
              title: "Readiness and completion dashboard",
              description:
                "Shows completion rates, open gaps and approval status for management review",
            },
          ],
          howItWorks: [
            {
              title: "Define request scope and templates",
              description:
                "For each programme, set the supplier scope, required fields, evidence rules and owners",
            },
            {
              title: "Issue requests and collect responses",
              description:
                "Send structured requests, receive responses and track missing fields in real time",
            },
            {
              title: "Link evidence and run review",
              description:
                "Attach documents, run validation checks and manage revision cycles with reviewers",
            },
            {
              title: "Approve and export records",
              description:
                "Complete approvals and prepare structured records for reporting or buyer submission",
            },
          ],
          whoItsFor: [
            "Supply chain and procurement teams",
            "Sustainability teams running Scope 3 data programmes",
            "Compliance teams responding to buyer and regulatory requests",
            "Quality teams validating supplier declarations",
            "Operations teams coordinating data collection across many suppliers",
          ],
          outputs: [
            "Supplier data records with field-level change history",
            "Missing-field and follow-up logs",
            "Evidence packs linked to responses",
            "Approval and revision audit trails",
            "Readiness dashboards and export files",
          ],
          detailPrimaryCta: "Book a Demo",
        },
        "esg-evidence-reporting-workspace": {
          pill: "ESG",
          title: "Arvenza ESG Evidence & Reporting Workspace",
          summary:
            "Brings the evidence library, disclosure field owners, gap tracking and preparation status for CSRD/ESRS reporting into one workspace, so your corporate sustainability report rests on auditable records",
          modalVisualCaption:
            "ESG reporting workspace showing the evidence library, disclosure field owners and preparation status",
          bullets: [
            "Evidence library linked to disclosure and data fields",
            "Responsibilities, tasks and approval flow for reporting teams",
            "Gap tracking and preparation status by disclosure area",
            "Double materiality and data collection records",
            "Revision history and audit-ready documentation",
          ],
          screenshotAlt:
            "Arvenza ESG Evidence and Reporting Workspace dashboard with evidence library and readiness panel",
          heroText:
            "Arvenza ESG Evidence & Reporting Workspace gives CSRD/ESRS reporting the evidence structure, clear responsibilities and preparation tracking it requires. ESG, finance and compliance teams manage documents, disclosure fields and approval steps in one place. The platform brings order to reporting preparation; it does not replace the materiality assessment or assurance work",
          solves: [
            "ESG evidence and disclosure data are spread across shared drives, email and departmental tools, so it is unclear which document supports which disclosure",
            "When no one can see who owns each disclosure area, what is missing and what has been approved, CSRD/ESRS preparation drags on",
            "When auditors or internal reviewers ask for records with a clear source, revision history and supporting documents turn out to be incomplete",
          ],
          capabilities: [
            {
              title: "Evidence library and field linkage",
              description:
                "Links documents and data sources to disclosure fields, metrics and control steps",
            },
            {
              title: "Disclosure field structure",
              description:
                "Defines ESRS/CSRD data fields and sets an owner and update frequency for each",
            },
            {
              title: "Ownership and task management",
              description:
                "Assigns responsibilities, deadlines and approval tasks across reporting workstreams",
            },
            {
              title: "Gap and readiness tracking",
              description:
                "Surfaces missing data, open questions and completion status by disclosure area",
            },
            {
              title: "Approval and revision workflow",
              description:
                "Manages review cycles, sign-offs and revision notes with a traceable history",
            },
            {
              title: "Double materiality records",
              description:
                "Structures inputs and evidence linked to materiality assessment and disclosure decisions",
            },
            {
              title: "Cross-team collaboration",
              description:
                "Brings sustainability, finance, legal and operations teams together on the same reporting records",
            },
            {
              title: "Reporting readiness dashboard",
              description:
                "Brings progress, priorities and open findings into one view for senior management review",
            },
          ],
          howItWorks: [
            {
              title: "Define disclosure scope and fields",
              description:
                "Set out reporting requirements, field owners and evidence expectations in the workspace",
            },
            {
              title: "Collect evidence and data inputs",
              description:
                "Gather documents, metrics and source records, each with a clear owner and status",
            },
            {
              title: "Review, approve and close gaps",
              description:
                "Run approval workflows, track revisions and resolve missing fields systematically",
            },
            {
              title: "Prepare reporting-ready records",
              description:
                "Export structured records, preparation summaries and evidence packs for use in the disclosure process",
            },
          ],
          whoItsFor: [
            "ESG and corporate sustainability reporting teams",
            "Organisations preparing CSRD/ESRS disclosures",
            "Finance teams coordinating sustainability reporting data",
            "Compliance and legal teams governing disclosure evidence",
            "Consultants supporting double materiality and reporting readiness",
          ],
          outputs: [
            "Evidence libraries linked to disclosure fields",
            "Responsibility and task tracking records",
            "Gap analysis and readiness dashboards",
            "Approval and revision audit trails",
            "Exportable reporting preparation packages",
          ],
          detailPrimaryCta: "Book a Demo",
        },
        "agri-climate-platform": {
          title: "Agri-Climate Platform",
          summary:
            "Brings land parcels, agricultural activities, calculation inputs and verification evidence together in one workspace. Built for climate, land-use and supply chain programmes that need reliable field records",
          modalVisualCaption:
            "Agri-Climate workspace with land records, activity tracking and verification preparation views",
          bullets: [
            "Parcel and land-use activity records",
            "Calculation inputs linked to methodology and evidence",
            "Documents and field evidence in one view",
            "Verification preparation and gap tracking",
            "Portfolio-level progress and readiness dashboard",
          ],
          screenshotAlt: "Agri-Climate Platform interface with land records and verification preparation workflow",
          heroText:
            "Agri-Climate Platform structures land-based climate and sustainability programmes in which field data, activity records and verification evidence must stay consistent. Project teams, suppliers and advisors follow the same record-keeping standard, so every step from parcel-level input to portfolio readiness can be traced. The platform does not replace technical verification judgement",
          solves: [
            "Agricultural and land-use project data is split across spreadsheets, field notes and supplier files, with no consistent parcel-level record model",
            "When activity records and supporting documents are managed separately, calculation inputs lose their link to the evidence",
            "When project owners cannot see portfolio progress or missing evidence, gaps only surface during verification preparation",
          ],
          capabilities: [
            {
              title: "Parcel and land registry",
              description:
                "Registers land parcels, boundaries and ownership with structured metadata and update controls",
            },
            {
              title: "Activity and practice records",
              description:
                "Records cultivation, land-use change and activity data as date-stamped entries",
            },
            {
              title: "Calculation input management",
              description:
                "Organizes emission and climate calculation inputs with methodology notes and sources",
            },
            {
              title: "Evidence and document linkage",
              description:
                "Links field evidence, remote sensing data and documents to activity records",
            },
            {
              title: "Validation and quality checkpoints",
              description:
                "Applies data quality checks and review points before records enter calculation workflows",
            },
            {
              title: "Verification preparation workflow",
              description:
                "Tracks verification requirements, open gaps and readiness steps in a structured flow",
            },
            {
              title: "Supplier and farm-level coordination",
              description:
                "Coordinates data collection across farms and suppliers, with a clear owner for each task",
            },
            {
              title: "Portfolio readiness dashboard",
              description:
                "Shows programme progress, evidence gaps and priority actions at portfolio level",
            },
          ],
          howItWorks: [
            {
              title: "Register land and programme scope",
              description:
                "Define parcels, activities, suppliers and data requirements for the programme",
            },
            {
              title: "Collect field data and evidence",
              description:
                "Gather activity records, calculation inputs and supporting documents in linked records",
            },
            {
              title: "Validate and prepare calculations",
              description:
                "Run quality checks and align inputs with methodology before calculation steps",
            },
            {
              title: "Track verification readiness",
              description:
                "Monitor gaps, complete review steps and keep the portfolio readiness view current",
            },
          ],
          whoItsFor: [
            "Agricultural supply chain and procurement teams",
            "Sustainability teams running land-use climate programmes",
            "Project developers preparing verification documentation",
            "Consultants supporting MRV and field data collection",
            "Organisations managing multi-site agricultural portfolios",
          ],
          outputs: [
            "Parcel and activity record exports",
            "Calculation input and methodology documentation",
            "Evidence packs linked to field records",
            "Verification preparation gap reports",
            "Portfolio readiness dashboards",
          ],
          detailPrimaryCta: "Book a Demo",
        },
      },
    },
    detail: {
      backToSoftware: "Back To Software Solutions",
      whoSupportingNote:
        "Arvenza platforms structure data, evidence and workflows and work alongside expert advisory. They do not replace regulatory interpretation, assurance or legal judgement",
      finalCta: {
        title: "Discuss the right platform scope for your organisation",
        description:
          "Tell us which regulations affect you, how your data is organised and what your operational priorities are. We will agree the right module, access model and rollout plan with your team",
      },
    },
    finalCta: {
      title: "Define the digital setup your compliance programme needs",
      description:
        "Whether you are preparing for CBAM, EUDR, PPWR packaging rules, the Digital Product Passport or ESG reporting, we will review your data structure and priorities and recommend the right Arvenza platform",
      primaryCta: "Book A Call",
      secondaryCta: "Contact Us",
    },
  },
};
