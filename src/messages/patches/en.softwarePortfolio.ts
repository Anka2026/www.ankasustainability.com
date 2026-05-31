import type { JsonObject } from "@/lib/merge-messages";

export const enSoftwarePortfolioPatch: JsonObject = {
  home: {
    software: {
      description:
        "Eight Arvenza workspaces centralize supplier data, calculations, evidence and reporting preparation—so sustainability and compliance programmes stay traceable, auditable and practical alongside ANKA advisory.",
      portfolioTitle: "Software aligned with how ANKA delivers advisory",
      portfolioSupport:
        "CBAM, EUDR, DPP, PPWR, supplier evidence, ESG reporting and agri-climate modules are shaped for European compliance realities and delivered in the same cadence as ANKA consulting.",
      items: [
        "Arvenza CBAM Calculation Engine",
        "Arvenza CBAM Compliance Console",
        "Arvenza EUDR Due Diligence & Traceability",
        "Arvenza PPWR & Packaging Compliance",
        "Arvenza Digital Product Passport Platform",
        "Arvenza Supplier Data & Evidence Workflow",
        "Arvenza ESG Evidence & Reporting Workspace",
        "Agri-Climate Platform",
      ],
    },
  },
  softwarePage: {
    meta: {
      title: "Software Solutions",
      description:
        "Arvenza digital workspaces for CBAM, EUDR, packaging, product passport, supplier evidence and ESG reporting—structured data, auditable workflows and reporting-ready outputs for corporate compliance teams.",
    },
    hero: {
      title: "Enterprise software for traceable compliance and sustainability operations",
      description:
        "Beyond advisory, ANKA deploys Arvenza workspaces that centralize supplier data, embedded emissions calculations, due diligence records, evidence files and reporting preparation—so complex regulatory programmes run on disciplined, review-ready workflows.",
      panel: {
        title: "Structured digital workflows",
        description:
          "Practical workspaces alongside advisory: clearer ownership, stronger traceability and outputs your teams can defend in audits and buyer reviews.",
        items: [
          "Supplier data and evidence discipline",
          "Calculation and exposure visibility",
          "Due diligence and traceability records",
          "Reporting and declaration readiness",
        ],
      },
    },
    portfolio: {
      title: "Arvenza Software Portfolio",
      description:
        "Eight modules shaped by real importer, exporter and manufacturer use cases. Each platform structures data models, supplier follow-up, evidence and outputs in one enterprise-ready workspace—card visuals are live product screenshots.",
      actions: {
        viewSolution: "View Solution",
        requestDemo: "Request a Demo",
        explorePlatformStructure: "Explore Platform Structure",
      },
      previewBadge: "Platform preview",
      cardPreview: {
        "cbam-calculation-engine": {
          chips: ["Embedded emissions", "Supplier data model", "Reporting-ready outputs"],
        },
        "cbam-compliance-console": {
          chips: ["Import portfolio view", "Certificate exposure", "Supplier follow-up"],
        },
        "eudr-due-diligence-traceability": {
          chips: ["Origin and geolocation", "Risk classification", "Declaration readiness"],
        },
        "digital-product-passport-platform": {
          chips: ["Product data architecture", "Traceability records", "Passport-aligned fields"],
        },
        "packaging-compliance-tool": {
          chips: ["Packaging inventory", "Material composition", "Market obligation mapping"],
        },
        "supplier-data-evidence-workflow": {
          chips: ["Structured data requests", "Missing-field tracking", "Approval trail"],
        },
        "esg-evidence-reporting-workspace": {
          chips: ["Evidence library", "Ownership tracking", "Disclosure readiness"],
        },
        "agri-climate-platform": {
          chips: ["Land and activity records", "Verification preparation", "Portfolio visibility"],
        },
      },
      products: {
        "cbam-calculation-engine": {
          title: "Arvenza CBAM Calculation Engine",
          summary:
            "Centralizes supplier emissions data, embedded emissions calculations, precursor inputs and evidence in one governed CBAM workspace—so product- and installation-level reporting preparation stays traceable across reporting years.",
          modalVisualCaption:
            "CBAM portfolio dashboard with supplier review, calculation controls and reporting-ready output structure",
          bullets: [
            "Product, installation, CN code and reporting-year record model",
            "Supplier data intake with review, revision and approval workflow",
            "Direct and indirect emissions with precursor and scrap handling",
            "Evidence-linked assumptions, sources and methodology notes",
            "Reporting-ready calculation files and audit-friendly record structure",
          ],
          screenshotAlt:
            "Arvenza CBAM Calculation Engine dashboard showing supplier data, embedded emissions and review workflow",
          heroText:
            "Arvenza CBAM Calculation Engine structures the full path from supplier data collection to embedded emissions calculation and reporting preparation. Importers and suppliers work in one controlled data model—product, installation, CN code, energy, precursors and evidence—so calculation outputs remain explainable, revisable and ready for CBAM reporting cycles without replacing expert methodology judgement.",
          solves: [
            "CBAM-relevant supplier data arrives through email, spreadsheets and disconnected files—with no single record of ownership, assumptions or evidence.",
            "Embedded emissions calculations lose traceability when precursor inputs, energy data and revision history sit outside one governed workflow.",
            "Reporting and verification requests expose gaps when calculation outputs cannot be linked back to sources, approvals and methodology notes.",
          ],
          capabilities: [
            {
              title: "CBAM data model and scope control",
              description:
                "Defines product, installation, CN code and reporting-year records with clear ownership and scope boundaries.",
            },
            {
              title: "Supplier data intake workflow",
              description:
                "Collects production, energy, precursor and facility data through structured requests with review and revision controls.",
            },
            {
              title: "Direct and indirect emissions handling",
              description:
                "Separates and documents direct and indirect emissions inputs with consistent calculation discipline.",
            },
            {
              title: "Precursor, scrap and material inputs",
              description:
                "Tracks precursor chains, scrap flows and material inputs that affect embedded emissions results.",
            },
            {
              title: "Evidence and document linkage",
              description:
                "Links evidence files to data fields, assumptions and approval steps for an auditable trail.",
            },
            {
              title: "Buyer review and approval workflow",
              description:
                "Supports internal review, supplier revision cycles and approval gates before outputs are finalized.",
            },
            {
              title: "Methodology and assumption notes",
              description:
                "Captures calculation assumptions, reference sources and methodology notes alongside numeric outputs.",
            },
            {
              title: "Reporting-ready output packaging",
              description:
                "Prepares structured calculation outputs and record summaries aligned to CBAM reporting preparation.",
            },
          ],
          howItWorks: [
            {
              title: "Define scope and data model",
              description:
                "Establish product, installation, supplier and reporting-year scope with required data fields and evidence rules.",
            },
            {
              title: "Collect and validate supplier inputs",
              description:
                "Run structured data collection, apply validation checks and manage revision cycles with linked evidence.",
            },
            {
              title: "Calculate embedded emissions",
              description:
                "Execute controlled calculation steps with documented assumptions, precursors and energy inputs.",
            },
            {
              title: "Review, approve and package outputs",
              description:
                "Complete approval workflow and prepare reporting-ready calculation files and audit-friendly records.",
            },
          ],
          whoItsFor: [
            "Importers preparing CBAM embedded emissions reporting",
            "Manufacturers responding to buyer CBAM data requests",
            "Sustainability and compliance teams governing calculation methodology",
            "Supply chain teams coordinating supplier data collection",
            "Consultants and verification preparation teams supporting CBAM readiness",
          ],
          outputs: [
            "Product- and installation-level calculation records",
            "Supplier data and assumption documentation",
            "Evidence-linked calculation files",
            "Review and approval audit trail",
            "Reporting-ready CBAM output packages",
          ],
          detailPrimaryCta: "Request a Demo",
        },
        "cbam-compliance-console": {
          title: "Arvenza CBAM Compliance Console",
          summary:
            "Gives importer teams a centralized console for embedded emissions calculations, supplier declaration follow-up, certificate exposure and CBAM readiness across CN codes and import lines.",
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
            "Arvenza CBAM Compliance Console centralizes CN codes, supplier declarations, embedded emissions results and certificate exposure in one importer-facing workspace. Finance, trade and compliance teams gain consistent calculation logic, visible data gaps and management-level readiness signals before declaration periods—without replacing regulatory interpretation.",
          solves: [
            "Import portfolios span hundreds of CN codes and suppliers, but CBAM preparation still runs on fragmented spreadsheets and inbox-driven follow-up.",
            "Embedded emissions calculations and supplier evidence lose consistency when each trade lane applies its own controls and reference checks.",
            "Certificate exposure and cost signals stay hidden from decision-makers until reporting deadlines compress the review window.",
          ],
          capabilities: [
            {
              title: "Import portfolio and CN code mapping",
              description:
                "Organizes in-scope products, CN codes and supplier relationships in one portfolio view.",
            },
            {
              title: "Batch and line-level calculations",
              description:
                "Runs embedded emissions calculations across lines and batches with consistent methodology controls.",
            },
            {
              title: "Supplier declaration intake",
              description:
                "Structures supplier data requests, responses and missing-field follow-up in a traceable workflow.",
            },
            {
              title: "Reference-backed validation checks",
              description:
                "Applies validation logic and reference checks before calculations are accepted for reporting use.",
            },
            {
              title: "Certificate exposure visibility",
              description:
                "Surfaces certificate volume, cost exposure and liability signals for finance and management review.",
            },
            {
              title: "Data gap and status monitoring",
              description:
                "Highlights missing supplier data, open revisions and readiness status by product and supplier.",
            },
            {
              title: "Internal review workflow",
              description:
                "Supports review gates, notes and approval steps before outputs move to reporting preparation.",
            },
            {
              title: "Management readiness dashboard",
              description:
                "Provides executive visibility into CBAM preparation progress, priorities and risk concentration.",
            },
          ],
          howItWorks: [
            {
              title: "Consolidate import scope",
              description:
                "Map CN codes, suppliers and import lines into one CBAM control surface with clear ownership.",
            },
            {
              title: "Intake and validate supplier data",
              description:
                "Collect declarations, apply reference checks and track missing fields through structured follow-up.",
            },
            {
              title: "Calculate and monitor exposure",
              description:
                "Run batch calculations and monitor certificate exposure alongside data quality signals.",
            },
            {
              title: "Review and prepare reporting outputs",
              description:
                "Complete internal review and package calculation outputs for declaration-period preparation.",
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
            "Batch calculation outputs with validation notes",
            "Supplier follow-up and missing-data logs",
            "Certificate exposure summaries",
            "Internal review and approval records",
            "Management readiness dashboards",
          ],
          detailPrimaryCta: "Request a Demo",
        },
        "eudr-due-diligence-traceability": {
          pill: "EUDR",
          status: "selected_use",
          title: "Arvenza EUDR Due Diligence & Traceability Platform",
          summary:
            "Structures EUDR due diligence for in-scope products—linking supplier declarations, origin data, geolocation records, risk classification and evidence into one declaration-readiness workflow.",
          modalTagline:
            "Structures EUDR due diligence for in-scope products—linking supplier declarations, origin data, geolocation records, risk classification and evidence into one declaration-readiness workflow.",
          modalWhatFor:
            "From 1 January 2027, EUDR due diligence requires more than product lists. Supplier declarations, batch matching, origin and geolocation data, risk assessment outcomes and evidence files must be managed in one traceable record model.",
          modalTeamValue:
            "The platform centralizes EUDR product and supply chain data, surfaces missing information, documents risk assessment steps and strengthens the record structure required for declaration readiness.",
          modalPrimaryCta: "Plan EUDR Readiness",
          modalSecondaryCta: "Explore Platform Structure",
          detailPrimaryCta: "Plan EUDR Readiness",
          detailSecondaryCta: "Explore Platform Structure",
          bullets: [
            "Product and HS code scope registry with batch linkage",
            "Supplier declarations and origin data at product level",
            "Geolocation and production-area records with evidence",
            "Risk assessment workflow with status classification",
            "Missing data, revision and approval controls",
            "Management dashboard for declaration readiness",
          ],
          screenshotAlt: "Arvenza EUDR platform dashboard for due diligence and traceability workflows",
          modalVisualCaption:
            "EUDR due diligence dashboard with origin records, risk status and declaration readiness visibility",
          heroText:
            "Arvenza EUDR Due Diligence & Traceability Platform prepares organisations for operational EUDR requirements by centralizing supplier declarations, origin and geolocation data, risk assessment outcomes and evidence files. Teams move from fragmented file collection to a governed workflow where missing fields, revisions and readiness status stay visible—supporting declaration preparation without claiming automated legal compliance.",
          solves: [
            "EUDR-scope product and supply chain data remains scattered across spreadsheets, email threads and supplier portals—with no single readiness view.",
            "Origin, geolocation and risk assessment steps are documented inconsistently, weakening traceability when auditors or customs authorities request evidence.",
            "Declaration preparation stalls when missing supplier data, batch mismatches and revision history cannot be tracked in one auditable workflow.",
          ],
          capabilities: [
            {
              title: "Product and HS code scope registry",
              description:
                "Maintains structured records for in-scope products, code mappings and batch relationships.",
            },
            {
              title: "Supplier declaration management",
              description:
                "Collects and links supplier declarations to products, batches and origin records.",
            },
            {
              title: "Origin and geolocation records",
              description:
                "Manages plot or production-area data with geolocation coordinates and supporting evidence.",
            },
            {
              title: "Risk assessment and classification",
              description:
                "Documents risk assessment outcomes with status classes, rationale and ownership.",
            },
            {
              title: "Evidence file and document tracking",
              description:
                "Keeps certificates, maps and supporting documents traceable to products and control steps.",
            },
            {
              title: "Missing data and revision workflow",
              description:
                "Tracks gaps, supplier revisions and approval steps in a controlled follow-up rhythm.",
            },
            {
              title: "Batch and product matching logic",
              description:
                "Aligns product batches with supplier, origin and risk records for consistent traceability.",
            },
            {
              title: "Declaration readiness dashboard",
              description:
                "Consolidates readiness status, priorities and open findings for management review.",
            },
          ],
          howItWorks: [
            {
              title: "Register scope and product records",
              description:
                "Define in-scope products, HS codes, suppliers and batch structures with data requirements.",
            },
            {
              title: "Collect origin, geolocation and evidence",
              description:
                "Gather supplier declarations, production-area data and evidence files in structured records.",
            },
            {
              title: "Assess risk and classify status",
              description:
                "Run risk assessment steps, assign status classes and document outcomes with ownership.",
            },
            {
              title: "Close gaps and strengthen readiness",
              description:
                "Manage revisions, approvals and missing-field follow-up until declaration records are review-ready.",
            },
          ],
          whoItsFor: [
            "Companies placing EUDR-scope commodities on the EU market",
            "Importers, exporters, manufacturers and trading companies",
            "Procurement and supply chain teams collecting supplier evidence",
            "Compliance teams governing due diligence record discipline",
            "Organisations preparing for EUDR declaration and traceability requirements",
          ],
          outputs: [
            "Structured EUDR product and supply chain records",
            "Risk assessment summaries with status classification",
            "Geolocation and origin evidence packs",
            "Missing data and revision follow-up logs",
            "Declaration readiness dashboards and record exports",
          ],
        },
        "digital-product-passport-platform": {
          title: "Arvenza Digital Product Passport Platform",
          summary:
            "Builds a passport-ready product data architecture—linking materials, components, supplier records, technical documentation and sustainability declarations in one traceable disclosure workspace.",
          modalVisualCaption:
            "Digital Product Passport dashboard with product portfolio completion, traceability records and market readiness",
          bullets: [
            "Product and component data architecture",
            "Material composition and supplier record linkage",
            "Technical documentation and compliance declarations",
            "Traceability and revision history discipline",
            "Passport-aligned data fields and readiness scoring",
          ],
          screenshotAlt:
            "Arvenza Digital Product Passport Platform dashboard showing product portfolio, completion status and traceability records",
          heroText:
            "Arvenza Digital Product Passport Platform structures the product information, technical records and traceability data that Digital Product Passport requirements demand. Product, compliance and supply chain teams work from one data architecture—so material claims, supplier records and disclosure fields stay consistent, revisable and ready for passport-aligned outputs without overpromising regulatory coverage.",
          solves: [
            "Product sustainability and compliance data sits across PLM systems, supplier files and internal spreadsheets—with no passport-aligned structure.",
            "Material, component and supplier records lose traceability when revisions and evidence are not linked to disclosure fields.",
            "Market-specific passport requirements multiply faster than teams can maintain consistent data ownership and update cadence.",
          ],
          capabilities: [
            {
              title: "Product data architecture",
              description:
                "Defines entities, hierarchies and ownership for passport-relevant product and component data.",
            },
            {
              title: "Material and component registry",
              description:
                "Registers materials, BOM structures and component attributes with clear update responsibilities.",
            },
            {
              title: "Supplier and source records",
              description:
                "Links supplier declarations, certificates and source data to product records.",
            },
            {
              title: "Technical documentation linkage",
              description:
                "Associates technical files, test reports and compliance documents with product data objects.",
            },
            {
              title: "Sustainability declaration fields",
              description:
                "Structures sustainability claims and supporting evidence against passport-aligned field sets.",
            },
            {
              title: "Traceability and revision control",
              description:
                "Maintains revision history, evidence links and approval notes for audit-ready records.",
            },
            {
              title: "Market scope and obligation mapping",
              description:
                "Maps product scope to market-specific passport data needs and open requirements.",
            },
            {
              title: "Passport readiness views",
              description:
                "Surfaces completion status, gaps and priority actions at product and portfolio level.",
            },
          ],
          howItWorks: [
            {
              title: "Scope products and markets",
              description:
                "Clarify product scope, target markets and passport data objects that require governance.",
            },
            {
              title: "Structure records and evidence",
              description:
                "Build material, supplier and technical records with linked evidence and ownership.",
            },
            {
              title: "Validate and close data gaps",
              description:
                "Run readiness checks, track missing fields and manage supplier follow-up in one workspace.",
            },
            {
              title: "Prepare passport-aligned outputs",
              description:
                "Export structured data packages and readiness summaries for disclosure and review steps.",
            },
          ],
          whoItsFor: [
            "Product compliance and regulatory affairs teams",
            "Sustainability teams preparing product-level disclosures",
            "Technical documentation and quality teams",
            "Supply chain teams managing supplier product data",
            "Manufacturers building passport-ready data foundations",
          ],
          outputs: [
            "Structured product and component data views",
            "Traceability and evidence record summaries",
            "Passport-aligned data field exports",
            "Readiness and gap-tracking dashboards",
            "Revision and approval audit trails",
          ],
          detailPrimaryCta: "Request a Demo",
        },
        "packaging-compliance-tool": {
          title: "Arvenza PPWR & Packaging Compliance Platform",
          summary:
            "Centralizes packaging recipes, material composition, supplier declarations and market-specific PPWR obligations—replacing spreadsheet tracking with a governed compliance workspace and actionable findings.",
          modalVisualCaption:
            "PPWR and packaging compliance workspace with inventory, supplier documents and market obligation mapping",
          bullets: [
            "Packaging and material inventory with component hierarchy",
            "Recycled content and recyclability evidence tracking",
            "Supplier declaration and document follow-up workflow",
            "Country- and market-level obligation mapping",
            "Open findings, ownership and management dashboard",
          ],
          screenshotAlt:
            "Arvenza PPWR and Packaging Compliance Platform dashboard with compliance overview and open findings",
          heroText:
            "Arvenza PPWR & Packaging Compliance Platform gives procurement, quality and regulatory teams one workspace for packaging data, supplier documentation and market-specific obligations. Teams replace inbox-driven tracking with structured inventories, evidence-linked material records and visible open findings—improving PPWR and packaging compliance readiness without asserting automatic legal conformity.",
          solves: [
            "Packaging compliance data is fragmented across suppliers, SKUs and national rules—with no single inventory or evidence structure.",
            "Recycled content, recyclability and material composition claims lack traceable supplier documentation when audits or customer requests arrive.",
            "Market-specific PPWR obligations and open findings are tracked informally, delaying responses and obscuring ownership.",
          ],
          capabilities: [
            {
              title: "Packaging inventory and BOM structure",
              description:
                "Models packaging components, materials and hierarchies with clear product linkage.",
            },
            {
              title: "Material composition records",
              description:
                "Captures material types, weights and composition data with revision discipline.",
            },
            {
              title: "Recycled content and recyclability evidence",
              description:
                "Links supplier declarations and test evidence to recycled content and recyclability fields.",
            },
            {
              title: "Supplier document workflow",
              description:
                "Tracks document requests, submissions, gaps and follow-up with supplier ownership.",
            },
            {
              title: "Market and country obligation mapping",
              description:
                "Maps packaging scope to country- and market-level requirements and control points.",
            },
            {
              title: "Compliance findings and action list",
              description:
                "Prioritizes open findings with owners, due dates and status for operational follow-through.",
            },
            {
              title: "Document preparation tracking",
              description:
                "Monitors technical files, declarations and output packs required for review cycles.",
            },
            {
              title: "Management compliance dashboard",
              description:
                "Provides portfolio-level visibility into readiness, risks and completion status.",
            },
          ],
          howItWorks: [
            {
              title: "Build the packaging data set",
              description:
                "Define components, materials, suppliers and market scope in a governed inventory.",
            },
            {
              title: "Collect declarations and evidence",
              description:
                "Run supplier document workflows and link evidence to material and recyclability fields.",
            },
            {
              title: "Map obligations and run checks",
              description:
                "Apply market-specific control points and record findings with clear ownership.",
            },
            {
              title: "Prioritize actions and prepare outputs",
              description:
                "Close gaps, prepare summary reports and package outputs for internal and customer review.",
            },
          ],
          whoItsFor: [
            "Packaging and product development teams",
            "Procurement teams managing packaging suppliers",
            "Quality and regulatory compliance teams",
            "Sustainability teams reporting on packaging impacts",
            "Trade and market access teams monitoring national obligations",
          ],
          outputs: [
            "Packaging inventory and material composition views",
            "Supplier declaration and evidence packs",
            "Market obligation mapping summaries",
            "Open findings and action tracking logs",
            "Management compliance dashboards and report exports",
          ],
          detailPrimaryCta: "Request a Demo",
        },
        "supplier-data-evidence-workflow": {
          pill: "Supplier data",
          title: "Arvenza Supplier Data Collection & Evidence Workflow",
          summary:
            "Replaces inbox-driven supplier follow-up with structured data requests, missing-field tracking, evidence linkage and approval workflows—for Scope 3, buyer questionnaires and supply chain compliance programmes.",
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
            "Arvenza Supplier Data Collection & Evidence Workflow centralizes how organisations request, validate and approve supplier data. Sustainability, procurement and compliance teams move from scattered email exchanges to structured requests with visible gaps, linked evidence and approval history—strengthening responses to Scope 3 programmes, buyer audits and regulatory data needs.",
          solves: [
            "Supplier data programmes stall when requests, responses and evidence live in email threads without status visibility or ownership.",
            "Missing fields and revision cycles are hard to track at scale, delaying buyer responses and compliance deadlines.",
            "Evidence discipline breaks down when documents cannot be linked to specific data fields, suppliers and approval steps.",
          ],
          capabilities: [
            {
              title: "Structured data request templates",
              description:
                "Deploys standardized field sets and request logic tailored to programme or buyer requirements.",
            },
            {
              title: "Supplier response intake",
              description:
                "Collects responses with validation rules, field-level notes and supplier communication history.",
            },
            {
              title: "Missing-field and gap tracking",
              description:
                "Surfaces incomplete fields with owners, priorities and follow-up status in one panel.",
            },
            {
              title: "Evidence file management",
              description:
                "Links certificates, declarations and supporting files to requests, fields and approvals.",
            },
            {
              title: "Revision and approval workflow",
              description:
                "Manages review gates, revision cycles and sign-off steps with a clear audit trail.",
            },
            {
              title: "Supplier communication visibility",
              description:
                "Records request history, reminders and supplier interactions alongside data records.",
            },
            {
              title: "Programme and buyer request mapping",
              description:
                "Aligns supplier data collection to Scope 3, CBAM, EUDR or buyer-specific requirements.",
            },
            {
              title: "Readiness and completion dashboard",
              description:
                "Shows completion rates, open gaps and approval status for management review.",
            },
          ],
          howItWorks: [
            {
              title: "Define request scope and templates",
              description:
                "Set supplier scope, required fields, evidence rules and ownership for each programme.",
            },
            {
              title: "Issue requests and collect responses",
              description:
                "Send structured requests, intake responses and track missing fields in real time.",
            },
            {
              title: "Link evidence and run review",
              description:
                "Attach documents, run validation checks and manage revision cycles with reviewers.",
            },
            {
              title: "Approve and export readiness outputs",
              description:
                "Complete approvals and prepare structured records for reporting or buyer submission.",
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
          detailPrimaryCta: "Request a Demo",
        },
        "esg-evidence-reporting-workspace": {
          pill: "ESG",
          title: "Arvenza ESG Evidence & Reporting Workspace",
          summary:
            "Creates a CSRD/ESRS-oriented workspace for evidence libraries, disclosure field ownership, gap tracking and reporting readiness—so corporate sustainability reporting runs on auditable records.",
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
            "Arvenza ESG Evidence & Reporting Workspace structures the evidence, ownership and readiness discipline that CSRD/ESRS-oriented reporting demands. ESG, finance and compliance teams centralize documents, disclosure fields and approval steps in one workspace—improving reporting preparation and audit readiness without replacing materiality judgement or assurance work.",
          solves: [
            "ESG evidence and disclosure data is scattered across shared drives, email and departmental tools—with weak linkage to reporting fields.",
            "Ownership, gaps and approval status are invisible across disclosure areas, slowing CSRD/ESRS preparation cycles.",
            "Revision history and source documentation are incomplete when auditors or internal review teams request defensible records.",
          ],
          capabilities: [
            {
              title: "Evidence library and field linkage",
              description:
                "Links documents and data sources to disclosure fields, metrics and control steps.",
            },
            {
              title: "Disclosure field structure",
              description:
                "Organizes ESRS/CSRD-oriented data fields with definitions, owners and update cadence.",
            },
            {
              title: "Ownership and task management",
              description:
                "Assigns responsibilities, deadlines and approval tasks across reporting workstreams.",
            },
            {
              title: "Gap and readiness tracking",
              description:
                "Surfaces missing data, open questions and completion status by disclosure area.",
            },
            {
              title: "Approval and revision workflow",
              description:
                "Manages review cycles, sign-offs and revision notes with a traceable history.",
            },
            {
              title: "Double materiality record support",
              description:
                "Structures inputs and evidence linked to materiality assessment and disclosure decisions.",
            },
            {
              title: "Cross-team collaboration views",
              description:
                "Aligns sustainability, finance, legal and operations teams on shared reporting records.",
            },
            {
              title: "Reporting readiness dashboard",
              description:
                "Consolidates progress, priorities and open findings for leadership review.",
            },
          ],
          howItWorks: [
            {
              title: "Define disclosure scope and fields",
              description:
                "Map reporting requirements, field ownership and evidence expectations to the workspace.",
            },
            {
              title: "Collect evidence and data inputs",
              description:
                "Gather documents, metrics and source records with linked ownership and status.",
            },
            {
              title: "Review, approve and close gaps",
              description:
                "Run approval workflows, track revisions and resolve missing fields systematically.",
            },
            {
              title: "Prepare reporting-ready outputs",
              description:
                "Export structured records, readiness summaries and evidence packs for disclosure steps.",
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
          detailPrimaryCta: "Request a Demo",
        },
        "agri-climate-platform": {
          title: "Agri-Climate Platform",
          summary:
            "Connects land parcels, agricultural activities, calculation inputs and verification evidence in one traceable workspace—for climate, land-use and supply chain programmes that require defensible field records.",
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
            "Agri-Climate Platform structures land-based climate and sustainability programmes where field data, activity records and verification evidence must stay aligned. Project teams, suppliers and advisors work from one record discipline—strengthening traceability from parcel-level inputs to portfolio readiness signals without replacing technical verification judgement.",
          solves: [
            "Agricultural and land-use project data fragments across spreadsheets, field notes and supplier files—with no consistent parcel-level record model.",
            "Calculation inputs and evidence lose linkage when activity records and supporting documents are managed separately.",
            "Verification preparation exposes gaps when portfolio progress and missing evidence are not visible to project owners.",
          ],
          capabilities: [
            {
              title: "Parcel and land registry",
              description:
                "Registers land parcels, boundaries and ownership with structured metadata and update controls.",
            },
            {
              title: "Activity and practice records",
              description:
                "Captures cultivation, land-use changes and activity data with date-stamped record discipline.",
            },
            {
              title: "Calculation input management",
              description:
                "Organizes emission and climate calculation inputs with methodology notes and sources.",
            },
            {
              title: "Evidence and document linkage",
              description:
                "Links field evidence, remote sensing outputs and documents to activity records.",
            },
            {
              title: "Validation and quality checkpoints",
              description:
                "Applies data quality checks and review points before records enter calculation workflows.",
            },
            {
              title: "Verification preparation workflow",
              description:
                "Tracks verification requirements, open gaps and readiness steps in a structured flow.",
            },
            {
              title: "Supplier and farm-level coordination",
              description:
                "Coordinates data collection across farms and suppliers with visible ownership.",
            },
            {
              title: "Portfolio readiness dashboard",
              description:
                "Surfaces programme progress, evidence gaps and priority actions at portfolio level.",
            },
          ],
          howItWorks: [
            {
              title: "Register land and programme scope",
              description:
                "Define parcels, activities, suppliers and data requirements for the programme.",
            },
            {
              title: "Collect field data and evidence",
              description:
                "Gather activity records, calculation inputs and supporting documents in linked records.",
            },
            {
              title: "Validate and prepare calculations",
              description:
                "Run quality checks and align inputs with methodology before calculation steps.",
            },
            {
              title: "Track verification readiness",
              description:
                "Monitor gaps, complete review steps and prepare portfolio readiness outputs.",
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
          detailPrimaryCta: "Request a Demo",
        },
      },
    },
    workflows: {
      eyebrow: "Operational logic",
      title: "How Arvenza workspaces support real compliance operations",
      description:
        "Each module follows the same operational logic: structure data, strengthen traceability, run controlled calculations or assessments, and prepare outputs your teams can review, approve and defend.",
      c1: "Structured data intake",
      c2: "Evidence and traceability",
      c3: "Calculations and assessments",
      c4: "Review and approval",
      c5: "Reporting readiness",
      c6: "Management visibility",
    },
    consultingSoftware: {
      title: "Advisory and software in one delivery model",
      description:
        "ANKA combines regulatory expertise with Arvenza workspaces—so methodology, data discipline and digital workflow design stay aligned from scoping through reporting preparation.",
    },
    detail: {
      backToSoftware: "Back To Software Solutions",
      whoSupportingNote:
        "Arvenza platforms structure data, evidence and workflows—they complement expert advisory and do not replace regulatory interpretation, assurance or legal judgement.",
      finalCta: {
        title: "Discuss the right platform scope for your organisation",
        description:
          "Share your regulatory exposure, data landscape and operational priorities—we will align the module, access model and rollout path with your team.",
      },
    },
    finalCta: {
      title: "Define the digital setup your compliance programme needs",
      description:
        "Whether you are preparing for CBAM, EUDR, packaging rules, product passport requirements or ESG reporting—we will assess your data structure and priorities to recommend the right Arvenza workspace.",
      primaryCta: "Book A Call",
      secondaryCta: "Contact Us",
    },
  },
};
