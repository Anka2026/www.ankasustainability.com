import type { JsonObject } from "@/lib/merge-messages";

export const enSoftwarePortfolioPatch: JsonObject = {
  softwarePage: {
    portfolio: {
      title: "Arvenza Software Portfolio",
      description:
        "Eight modules shaped by real importer, exporter and manufacturer use cases. Each platform structures data models, supplier follow-up, evidence and approval trail in one enterprise-ready workspace",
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
            "Gives importer teams a centralized console for embedded emissions calculations, supplier declaration follow-up, certificate exposure and CBAM readiness across CN codes and import lines",
          modalVisualCaption:
            "CBAM Compliance Console dashboard with import portfolio exposure, supplier status and calculation monitoring",
          bullets: [
            "Import portfolio and CN code exposure visibility",
            "Line-level and batch embedded emissions calculations",
            "Supplier declaration intake with validation checks",
            "Certificate cost and liability exposure signals",
            "Management dashboard for reporting-period readiness",
          ],
          screenshotAlt:
            "Arvenza CBAM Compliance Console showing import exposure, supplier data status and CBAM workflow monitoring",
          heroText:
            "Arvenza CBAM Compliance Console centralizes CN codes, supplier declarations, embedded emissions results and certificate exposure in one importer-facing workspace. Finance, trade and compliance teams gain consistent calculation logic, visible data gaps and management-level readiness signals before declaration periods—without replacing regulatory interpretation",
          solves: [
            "Import portfolios span hundreds of CN codes and suppliers, but CBAM preparation still runs on fragmented spreadsheets and inbox-driven follow-up",
            "Embedded emissions calculations and supplier evidence lose consistency when each trade lane applies its own controls and reference checks",
            "Certificate exposure and cost signals stay hidden from decision-makers until reporting deadlines compress the review window",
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
                "Runs embedded emissions calculations across lines and batches with consistent methodology controls",
            },
            {
              title: "Supplier declaration intake",
              description:
                "Structures supplier data requests, responses and missing-field follow-up in a traceable workflow",
            },
            {
              title: "Reference-backed validation checks",
              description:
                "Applies validation logic and reference checks before calculations are accepted for reporting use",
            },
            {
              title: "Certificate exposure visibility",
              description:
                "Surfaces certificate volume, cost exposure and liability signals for finance and management review",
            },
            {
              title: "Data gap and status monitoring",
              description:
                "Highlights missing supplier data, open revisions and readiness status by product and supplier",
            },
            {
              title: "Internal review workflow",
              description:
                "Supports review gates, notes and approval steps before results move to reporting preparation",
            },
            {
              title: "Management readiness dashboard",
              description:
                "Provides executive visibility into CBAM preparation progress, priorities and risk concentration",
            },
          ],
          howItWorks: [
            {
              title: "Consolidate import scope",
              description:
                "Map CN codes, suppliers and import lines into one CBAM control surface with clear ownership",
            },
            {
              title: "Intake and validate supplier data",
              description:
                "Collect declarations, apply reference checks and track missing fields through structured follow-up",
            },
            {
              title: "Calculate and monitor exposure",
              description:
                "Run batch calculations and monitor certificate exposure alongside data quality signals",
            },
            {
              title: "Review and prepare for reporting",
              description:
                "Complete internal review and get calculation results ready for the declaration period",
            },
          ],
          whoItsFor: [
            "Importer and trade operations teams",
            "Finance teams assessing CBAM cost exposure",
            "Compliance teams governing CBAM calculation discipline",
            "Procurement teams coordinating supplier declarations",
            "Management teams requiring portfolio-level readiness visibility",
          ],
          outputs: [
            "Batch calculation results with validation notes",
            "Supplier follow-up and missing-data logs",
            "Certificate exposure summaries",
            "Internal review and approval records",
            "Management readiness dashboards",
          ],
          detailPrimaryCta: "Book a Demo",
        },
        "supplier-data-evidence-workflow": {
          pill: "Supplier data",
          title: "Arvenza Supplier Data Collection & Evidence Workflow",
          summary:
            "Replaces inbox-driven supplier follow-up with structured data requests, missing-field tracking, evidence linkage and approval workflows—for Scope 3, buyer questionnaires and supply chain compliance programmes",
          modalVisualCaption:
            "Supplier data workspace with request tracking, missing fields, evidence files and approval status",
          bullets: [
            "Template-based supplier data requests and response intake",
            "Missing-field tracking with owner assignment and due dates",
            "Evidence file linkage to responses and control steps",
            "Revision, approval and audit trail discipline",
            "Readiness panel for buyer and compliance requests",
          ],
          screenshotAlt:
            "Arvenza Supplier Data Collection and Evidence Workflow dashboard with request status and evidence tracking",
          heroText:
            "Arvenza Supplier Data Collection & Evidence Workflow centralizes how organisations request, validate and approve supplier data. Sustainability, procurement and compliance teams move from scattered email exchanges to structured requests with visible gaps, linked evidence and approval history—strengthening responses to Scope 3 programmes, buyer audits and regulatory data needs",
          solves: [
            "Supplier data programmes stall when requests, responses and evidence live in email threads without status visibility or ownership",
            "Missing fields and revision cycles are hard to track at scale, delaying buyer responses and compliance deadlines",
            "Evidence discipline breaks down when documents cannot be linked to specific data fields, suppliers and approval steps",
          ],
          capabilities: [
            {
              title: "Structured data request templates",
              description:
                "Deploys standardized field sets and request logic tailored to programme or buyer requirements",
            },
            {
              title: "Supplier response intake",
              description:
                "Collects responses with validation rules, field-level notes and supplier communication history",
            },
            {
              title: "Missing-field and gap tracking",
              description:
                "Surfaces incomplete fields with owners, priorities and follow-up status in one panel",
            },
            {
              title: "Evidence file management",
              description:
                "Links certificates, declarations and supporting files to requests, fields and approvals",
            },
            {
              title: "Revision and approval workflow",
              description:
                "Manages review gates, revision cycles and sign-off steps with a clear audit trail",
            },
            {
              title: "Supplier communication visibility",
              description:
                "Records request history, reminders and supplier interactions alongside data records",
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
                "Set supplier scope, required fields, evidence rules and ownership for each programme",
            },
            {
              title: "Issue requests and collect responses",
              description:
                "Send structured requests, intake responses and track missing fields in real time",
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
            "Operations teams coordinating multi-supplier data collection",
          ],
          outputs: [
            "Structured supplier data records with field-level history",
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
            "Creates a CSRD/ESRS-oriented workspace for evidence libraries, disclosure field ownership, gap tracking and reporting readiness—so corporate sustainability reporting runs on auditable records",
          modalVisualCaption:
            "ESG reporting workspace with evidence library, disclosure field ownership and readiness visibility",
          bullets: [
            "Evidence library linked to disclosure and data fields",
            "Ownership, tasks and approval workflow for reporting teams",
            "Gap tracking and readiness visibility by disclosure area",
            "Double materiality and data collection record structure",
            "Revision history and audit-ready documentation trail",
          ],
          screenshotAlt:
            "Arvenza ESG Evidence and Reporting Workspace dashboard with evidence library and readiness panel",
          heroText:
            "Arvenza ESG Evidence & Reporting Workspace structures the evidence, ownership and readiness discipline that CSRD/ESRS-oriented reporting demands. ESG, finance and compliance teams centralize documents, disclosure fields and approval steps in one workspace—improving reporting preparation and audit readiness without replacing materiality judgement or assurance work",
          solves: [
            "ESG evidence and disclosure data is scattered across shared drives, email and departmental tools—with weak linkage to reporting fields",
            "Ownership, gaps and approval status are invisible across disclosure areas, slowing CSRD/ESRS preparation cycles",
            "Revision history and source documentation are incomplete when auditors or internal review teams request defensible records",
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
                "Organizes ESRS/CSRD-oriented data fields with definitions, owners and update cadence",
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
              title: "Double materiality record support",
              description:
                "Structures inputs and evidence linked to materiality assessment and disclosure decisions",
            },
            {
              title: "Cross-team collaboration views",
              description:
                "Aligns sustainability, finance, legal and operations teams on shared reporting records",
            },
            {
              title: "Reporting readiness dashboard",
              description:
                "Consolidates progress, priorities and open findings for leadership review",
            },
          ],
          howItWorks: [
            {
              title: "Define disclosure scope and fields",
              description:
                "Map reporting requirements, field ownership and evidence expectations to the workspace",
            },
            {
              title: "Collect evidence and data inputs",
              description:
                "Gather documents, metrics and source records with linked ownership and status",
            },
            {
              title: "Review, approve and close gaps",
              description:
                "Run approval workflows, track revisions and resolve missing fields systematically",
            },
            {
              title: "Prepare reporting-ready records",
              description:
                "Export structured records, readiness summaries and evidence packs for disclosure steps",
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
            "Ownership and task tracking records",
            "Gap analysis and readiness dashboards",
            "Approval and revision audit trails",
            "Reporting preparation export packages",
          ],
          detailPrimaryCta: "Book a Demo",
        },
        "agri-climate-platform": {
          title: "Agri-Climate Platform",
          summary:
            "Connects land parcels, agricultural activities, calculation inputs and verification evidence in one traceable workspace—for climate, land-use and supply chain programmes that require defensible field records",
          modalVisualCaption:
            "Agri-Climate workspace with land records, activity tracking and verification preparation views",
          bullets: [
            "Parcel and land-use activity record structure",
            "Calculation inputs with methodology-linked evidence",
            "Document and field evidence visibility",
            "Verification preparation workflow and gap tracking",
            "Portfolio-level progress and readiness dashboard",
          ],
          screenshotAlt: "Agri-Climate Platform interface with land records and verification preparation workflow",
          heroText:
            "Agri-Climate Platform structures land-based climate and sustainability programmes where field data, activity records and verification evidence must stay aligned. Project teams, suppliers and advisors work from one record discipline—strengthening traceability from parcel-level inputs to portfolio readiness signals without replacing technical verification judgement",
          solves: [
            "Agricultural and land-use project data fragments across spreadsheets, field notes and supplier files—with no consistent parcel-level record model",
            "Calculation inputs and evidence lose linkage when activity records and supporting documents are managed separately",
            "Verification preparation exposes gaps when portfolio progress and missing evidence are not visible to project owners",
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
                "Captures cultivation, land-use changes and activity data with date-stamped record discipline",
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
                "Coordinates data collection across farms and suppliers with visible ownership",
            },
            {
              title: "Portfolio readiness dashboard",
              description:
                "Surfaces programme progress, evidence gaps and priority actions at portfolio level",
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
        "Arvenza platforms structure data, evidence and workflows—they complement expert advisory and do not replace regulatory interpretation, assurance or legal judgement",
      finalCta: {
        title: "Discuss the right platform scope for your organisation",
        description:
          "Share your regulatory exposure, data landscape and operational priorities—we will align the module, access model and rollout path with your team",
      },
    },
    finalCta: {
      title: "Define the digital setup your compliance programme needs",
      description:
        "Whether you are preparing for CBAM, EUDR, packaging rules, product passport requirements or ESG reporting—we will assess your data structure and priorities to recommend the right Arvenza workspace",
      primaryCta: "Book A Call",
      secondaryCta: "Contact Us",
    },
  },
};
