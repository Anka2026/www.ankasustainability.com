import type { JsonObject } from "@/lib/merge-messages";

export const enSoftwareShowcasePatch: JsonObject = {
  home: {
    software: {
      eyebrow: "Arvenza software",
      title: "Specialist platforms built for EU regulation",
      description:
        "From CBAM embedded emissions to PPWR packaging compliance, from EUDR due diligence to digital product passports—Arvenza brings the data, evidence and approval trail each regulation demands into one workspace",
      cta: "Explore all software",
      moreLabel: "Supporting modules",
    },
  },
  softwarePage: {
    meta: {
      title: "Software Solutions",
      description:
        "Arvenza software for CBAM, PPWR, EUDR and Digital Product Passports: regulation-based calculation, supplier evidence, approval workflows and auditable records in one workspace",
    },
    hero: {
      eyebrow: "The Arvenza software family",
      title: "Software that turns regulation into data, and data into evidence",
      description:
        "Arvenza manages CBAM embedded emissions, PPWR packaging compliance, EUDR due diligence and digital product passports with rules traceable to the regulation, supplier evidence and an unbroken audit trail",
      primaryCta: "Book a Demo",
      secondaryCta: "Explore the products",
      trust: [
        "Rules traceable to regulatory articles",
        "Supplier portal and approval workflow",
        "Version-controlled, auditable records",
      ],
    },
    regulations: {
      label: "Regulations covered",
      items: [
        { code: "CBAM", name: "(EU) 2023/956" },
        { code: "PPWR", name: "(EU) 2025/40" },
        { code: "EUDR", name: "(EU) 2023/1115" },
        { code: "Batteries", name: "(EU) 2023/1542" },
        { code: "ESPR", name: "(EU) 2024/1781" },
        { code: "CSRD / ESRS", name: "(EU) 2022/2464" },
      ],
    },
    flagship: {
      eyebrow: "Software",
      title: "A specialist platform for every regulation",
      description:
      "Each Arvenza product is designed around the actual workflow of a single EU regulation. It defines which data is collected from whom and with what evidence, which rule rests on which article, and whose approval finalises each record",
      exploreCta: "Explore the Product",
      products: {
        "cbam-calculation-engine": {
          regulation: "CBAM · (EU) 2023/956",
          tagline: "Manage the full embedded emissions chain in one engine, from supplier declaration to certificate obligation",
          description:
            "Buyer and supplier portals calculate direct, indirect and total specific embedded emissions (SEE) for each installation and process. Precursors are processed with actual data, electricity-only or Annex IV default values, while free allocation adjustment, carbon price deduction and certificate obligation are calculated in dedicated engines and consolidated in a single audit trail",
          highlights: [
            "Supplier declarations flowing Draft → Review → Approved → Finalised",
            "Direct, indirect and total SEE per installation and process",
            "Actual, electricity-only and Annex IV methods for precursors",
            "Free allocation, carbon price deduction and certificate engines",
            "Annual declaration preparation across sections A–I",
            "Reference data snapshot and hash stored with every result",
          ],
          stats: [
            { value: "570+", label: "CN Codes Covered" },
            { value: "A–I", label: "Annual Declaration Sections" },
            { value: "TR / EN", label: "Interface Languages" },
          ],
        },
        "packaging-compliance-tool": {
          regulation: "PPWR · (EU) 2025/40",
          tagline: "Prepare the Technical File, EU Declaration of Conformity and evidence chain for each packaging configuration in one place",
          description:
            "The compliance object is the packaging configuration, not the individual product: a single Technical File covers every product that uses the same packaging. Recycled content, heavy metals, REACH/SVHC and PFAS declarations are collected per component with supporting evidence, and the document set based on Article 5 and Annex VII Module A is generated in Word and PDF, bilingual and under revision control",
          highlights: [
            "One Technical File per packaging configuration (BOM)",
            "Substance and content declarations per component, with evidence",
            "Article 5: heavy metals, PFAS and substances of concern",
            "EU Declaration of Conformity per Annex VII Module A",
            "Ready / Partial / Gap classification and 17 validation rules",
            "EPR records per country and Excel import",
          ],
          stats: [
            { value: "17", label: "Validation Rules" },
            { value: "Word + PDF", label: "Bilingual Document Set" },
            { value: "R00 → R01", label: "Revision Control" },
          ],
        },
        "eudr-due-diligence-traceability": {
          regulation: "EUDR · (EU) 2023/1115",
          tagline: "Manage traceable, audit-ready due diligence from plot of land to shipment",
          description:
            "The factory chain, from goods receipt and stock to production, lots and shipments, is tracked through mass balance. Places of production are recorded as points, polygons or multipolygons; JRC GFC2020 and Whisp screening indicators, (EU) 2025/1093 country benchmarking and six risk criteria support your assessment team's decision",
          highlights: [
            "Point, polygon and multipolygon geolocation; 4 ha rule",
            "JRC GFC2020 and Whisp indicators against the 31.12.2020 cut-off",
            "(EU) 2025/1093 country benchmarking and six risk criteria",
            "Goods receipt → stock → production → lot → shipment mass balance",
            "Supplier portal with polygon drawing, virus-scanned documents",
            "Annex II/III DDS drafts, GeoJSON and evidence archive",
          ],
          stats: [
            { value: "7", label: "Commodities With CN 2026 Codes" },
            { value: "6", label: "Risk Criteria" },
            { value: "10", label: "Defined Roles" },
          ],
        },
        "digital-product-passport-platform": {
          regulation: "Battery Regulation · ESPR",
          tagline: "Publish access-controlled product passports that meet the requirements of the Battery Regulation and ESPR",
          description:
            "The battery area manages carbon footprint (Article 7), recycled content (Article 8), QR access (Article 13) and the Annex XIII data set, while the DPP area runs ESPR sector templates from textiles to cement. Each field is assigned an access class, passports are published through four-eyes approval and every version is preserved as a snapshot",
          highlights: [
            "Battery Regulation Articles 7, 8, 13 and the Annex XIII data set",
            "Textiles, metals, electronics, construction and other ESPR templates",
            "Four access classes, assigned per field",
            "Draft → Review → Approved → Published, with four-eyes approval",
            "Public passport page with QR code and supplier portal",
            "CSV/Excel bulk import, public API and API keys",
          ],
          stats: [
            { value: "9", label: "ESPR Sector Templates" },
            { value: "4", label: "Access Classes" },
            { value: "2FA", label: "Multi-Tenant Isolation" },
          ],
        },
      },
    },
    moreModules: {
      eyebrow: "Supporting modules",
      title: "Workspaces that complete your programme",
      description:
        "Modules that share the same data discipline as the core platforms: for import portfolio visibility, supplier data, ESG evidence and agricultural climate programmes",
      items: {
        "cbam-compliance-console":
          "An importer-focused CBAM control surface for import portfolios, CN codes and certificate exposure",
        "supplier-data-evidence-workflow":
          "Structured data requests, missing-field tracking and an evidence-linked approval workflow",
        "esg-evidence-reporting-workspace":
          "An evidence repository linked to CSRD/ESRS disclosure fields, with ownership and readiness tracking",
        "agri-climate-platform":
          "Brings plots, activities and verification evidence together in traceable field records",
      },
    },
    foundations: {
      eyebrow: "Shared foundations",
      title: "Audit-ready infrastructure in every product",
      description:
        "Every Arvenza product rests on the same engineering principles: data is never silently corrected, every decision is tracked, every document is kept with its version",
      items: [
        {
          title: "Fail-closed validation",
          description:
            "Missing or conflicting data is never silently replaced by a default; the process stops with a coded message and is routed to the owner",
        },
        {
          title: "Unbroken audit trail",
          description:
            "Every change is recorded with who, when and why; critical records are protected by hash chains and snapshots",
        },
        {
          title: "Role-based access and isolation",
          description:
            "Buyer, supplier, reviewer and administrator roles are separated; each organisation's data is isolated in a multi-tenant structure",
        },
        {
          title: "Excel and CSV import",
          description:
            "Your existing spreadsheets come in through mapping and validation steps—no need to re-enter data from scratch",
        },
        {
          title: "Word and PDF documents",
          description:
            "Technical files, declarations and summaries are prepared as editable Word and PDF, each with a revision number",
        },
        {
          title: "Multilingual interface",
          description:
            "Interface and documents work in English and Turkish, so your teams and suppliers can work in their own language",
        },
      ],
    },
    consultingSoftware: {
      title: "Advisory and software, one team",
      description:
        "ANKA's regulatory expertise and Arvenza software work together: methodology, data discipline and workflow design stay with the same team from scoping to reporting",
    },
    detail: {
      sections: {
        whatItSolves: "What it solves",
        outputs: "What your team gets",
      },
    },
    mocks: {
      cbam: {
        aria: "Example Arvenza CBAM Calculation Engine dashboard",
        product: "CBAM Calculation Engine",
        navSection: "WORKSPACE",
        locale: "en-GB",
        nav: [
          "Overview",
          "Supplier declarations",
          "Installations",
          "Precursors",
          "Calculations",
          "Annual declaration",
          "Reference data",
        ],
        title: "CBAM overview",
        subtitle: "Embedded emissions · Reporting year 2026",
        period: "2026 · Annual",
        footerTitle: "Annual declaration",
        footerHint: "Sections A–I",
        kpis: ["Declarations", "In review", "Approved", "Embedded emissions"],
        kpiHints: ["+12 this month", "4 revisions requested", "18 records finalised", "Direct + indirect"],
        months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        legend: ["Direct SEE", "Indirect SEE", "Default value"],
        chartTitle: "Specific embedded emissions (SEE)",
        queueTitle: "Review queue",
        queueAction: "View all",
        queue: [
          "Flat steel|7208 · Installation TR-04",
          "Aluminium profile|7604 · Installation TR-11",
          "Cement clinker|2523 · Installation TR-02",
          "Hydrogen|2804 · Installation TR-07",
        ],
        statuses: ["Submitted", "Revision", "Approved", "Finalised"],
        methodTitle: "Precursor calculation method",
        methods: ["Actual data", "Electricity only", "Default (Annex IV)"],
        liabilityTitle: "Certificate obligation",
        liabilityValue: "38,940",
        liabilityHint: "Estimated CBAM certificates · 2026",
        liabilityRows: ["Free allocation adjustment", "Carbon price deduction"],
      },
      ppwr: {
        aria: "Example Arvenza PPWR and Packaging Compliance dashboard",
        product: "PPWR Compliance",
        navSection: "WORKSPACE",
        locale: "en-GB",
        nav: [
          "Overview",
          "Packaging sets",
          "Components",
          "Supplier declarations",
          "Document set",
          "EPR records",
          "Validation rules",
        ],
        title: "Packaging compliance overview",
        subtitle: "Regulation (EU) 2025/40 · Article 5 and Annex VII",
        period: "Revision R01",
        footerTitle: "Declaration coverage",
        footerHint: "Components declared",
        kpis: ["Packaging sets", "Components", "Revisions", "Suppliers"],
        kpiHints: ["One Technical File each", "Matched to declarations", "R00 → R01 tracked", "Actively declaring"],
        tableTitle: "Packaging set readiness",
        tableAction: "17 rules",
        columns: ["Set", "Components", "Declaration coverage", "Status"],
        statuses: ["Ready", "Partial", "Gap"],
        docsTitle: "Document set",
        documents: ["Technical File", "EU Declaration", "Label", "Shipment Statement"],
        substancesTitle: "Substance and content declarations",
        substances: ["Heavy metals", "PFAS test", "REACH / SVHC", "Recycled content"],
        substancesHint: "Components with linked evidence",
        eprTitle: "EPR records · countries",
        eprStatuses: ["Draft", "Submitted", "Accepted", "Gap"],
      },
      eudr: {
        aria: "Example Arvenza EUDR Due Diligence dashboard",
        product: "EUDR Due Diligence",
        navSection: "WORKSPACE",
        locale: "en-GB",
        nav: [
          "Overview",
          "Places of production",
          "Suppliers",
          "Lots and shipments",
          "Risk assessment",
          "DDS drafts",
          "Audit trail",
        ],
        title: "EUDR due diligence",
        subtitle: "Regulation (EU) 2023/1115 · Cut-off date 31.12.2020",
        period: "All commodities",
        footerTitle: "Application date",
        footerHint: "For large operators",
        kpis: ["Places of production", "Suppliers", "Lots", "DDS drafts"],
        kpiHints: ["7 missing geometry", "Active in portal", "Mass-balanced", "Ready for review"],
        mapTitle: "Places of production and geolocation",
        legend: ["Forest cover 2020", "Verified polygon", "Screening alert"],
        plotTitle: "Plot P-0412 · 3.8 ha",
        plotLine1: "JRC GFC2020: check required",
        plotLine2: "Whisp indicator: in review",
        riskTitle: "Risk criteria",
        criteria: [
          "Country benchmark",
          "Deforestation indicator",
          "Document consistency",
          "Chain complexity",
          "Legality evidence",
          "Mixing risk",
        ],
        levels: ["Low", "Low", "Review", "OK", "OK", "Standard"],
        commodityTitle: "Commodities in scope",
        commodities: ["Cocoa", "Coffee", "Oil palm", "Rubber", "Soya", "Wood", "Cattle"],
        flowTitle: "Mass balance · Lot L-2318",
        flow: ["Goods receipt", "Production", "Shipment"],
      },
      dpp: {
        aria: "Example Arvenza Digital Product Passport dashboard",
        product: "Digital Product Passport",
        navSection: "WORKSPACE",
        locale: "en-GB",
        nav: [
          "Overview",
          "Passports",
          "Battery area",
          "Sector templates",
          "Supplier requests",
          "Approvals",
          "API and access",
        ],
        title: "Passport overview",
        subtitle: "Battery Regulation 2023/1542 · ESPR 2024/1781",
        period: "All product families",
        footerTitle: "Published passports",
        footerHint: "Accessible via QR",
        kpis: ["Published", "Awaiting approval", "Data required", "Supplier requests"],
        kpiHints: ["+64 this month", "Four-eyes approval", "Mandatory fields open", "9 evidence items expiring"],
        passportTitle: "Battery passport · LFP 48V",
        publicPage: "Public passport page",
        fields: ["Chemistry", "Rated capacity", "Carbon footprint", "State of health", "Recycled content"],
        access: ["Public", "Legit. interest", "Authority", "Internal"],
        queueTitle: "Priority work",
        queueAction: "View all",
        queue: [
          "Industrial battery|BAT-IND-2207 · >2 kWh",
          "EV module|BAT-EV-0918",
          "LMT battery pack|BAT-LMT-0331",
          "Textile product family|TXT-0144 · ESPR",
          "Steel profile|MTL-0087 · ESPR",
        ],
        queueStatuses: ["Data required", "In review", "Approved", "Evidence expiry", "Published"],
        stagesTitle: "Passport lifecycle",
        stagesAction: "Snapshot per version",
        stages: ["Draft", "In review", "Approved", "Published"],
        templatesTitle: "Sector templates",
        templates: ["Batteries", "Textiles", "Metals", "Electronics", "Construction", "Cement", "Furniture", "Tyres"],
      },
    },
    portfolio: {
      products: {
        "cbam-calculation-engine": {
          title: "Arvenza CBAM Calculation Engine",
          summary:
            "Runs CBAM embedded emissions—from supplier declarations to the certificate obligation—in one regulation-based, auditable engine",
          screenshotAlt:
            "Arvenza CBAM Calculation Engine dashboard showing supplier declarations, an embedded emissions chart and the certificate obligation",
          heroText:
            "Arvenza CBAM Calculation Engine brings importers and their suppliers into the same workspace. Suppliers enter installation, process, precursor, scrap and energy data with evidence through a step-by-step wizard; the engine calculates direct, indirect and total specific embedded emissions and shows the free allocation adjustment, the carbon price paid and the certificate obligation separately. Every result is stored with a snapshot and hash of the reference data used; the official declaration is filed in the EU CBAM Registry",
          solves: [
            "CBAM data arrives from suppliers by email and spreadsheet; which value belongs to which installation, evidence file and revision gets lost",
            "When precursors, electricity consumption and grid factors are handled inconsistently, the embedded emissions result can no longer be defended",
            "When default values, free allocation and carbon price deductions sit in separate spreadsheets, the certificate obligation stays unpredictable",
          ],
          capabilities: [
            {
              title: "Buyer and supplier portals",
              description:
                "In a multi-tenant set-up buyers invite their suppliers; each supplier only sees its own installations and declarations",
            },
            {
              title: "Step-by-step supplier wizard",
              description:
                "Complete declarations are collected through process, precursor, scrap, evidence, calculation and submission steps",
            },
            {
              title: "Direct, indirect and total SEE",
              description:
                "Direct emissions are calculated per process; indirect emissions from MWh consumed and the grid emission factor",
            },
            {
              title: "Precursor calculation methods",
              description:
                "Actual data, electricity-only, Annex IV default or self-calculated methods are chosen and recorded per precursor",
            },
            {
              title: "Free allocation and carbon price",
              description:
                "The free allocation adjustment and the carbon price paid in the country of origin are calculated in separate, traceable engines",
            },
            {
              title: "Certificate obligation",
              description:
                "The certificate obligation and holding requirement are derived from embedded emissions and adjustments",
            },
            {
              title: "Annual declaration preparation",
              description:
                "An annual declaration draft structured in sections A–I is prepared for transfer to the EU CBAM Registry",
            },
            {
              title: "Reference data traceable to the law",
              description:
                "Default values and rules are tied to the relevant implementing acts; every result is stored with a reference data snapshot and hash",
            },
          ],
          howItWorks: [
            {
              title: "Invite your suppliers",
              description: "Define product, CN code and installation scope, then invite your suppliers to the portal",
            },
            {
              title: "Collect declarations with evidence",
              description:
                "Suppliers use the wizard to enter process, precursor, scrap and energy data, attach evidence and submit",
            },
            {
              title: "Review and approve",
              description:
                "Review declarations, request revisions, approve and finalise; every step is written to the audit trail",
            },
            {
              title: "Calculate the obligation",
              description:
                "Calculate embedded emissions, free allocation, carbon price deduction and the certificate obligation, then prepare the annual declaration",
            },
          ],
          whoItsFor: [
            "EU importers of iron and steel, aluminium, cement, fertilisers, hydrogen and electricity",
            "Non-EU producers whose buyers request CBAM data",
            "Sustainability and compliance teams that own embedded emissions methodology",
            "Finance and procurement teams that need to forecast certificate costs",
            "Indirect customs representatives taking on CBAM declaration responsibility",
          ],
          outputs: [
            "Verifiable embedded emissions records per installation and process",
            "Finalised supplier declarations linked to evidence",
            "Certificate obligation and cost forecast",
            "Annual declaration draft across sections A–I",
            "A complete audit trail with reference data snapshots",
          ],
          detailPrimaryCta: "Book a Demo",
        },
        "packaging-compliance-tool": {
          title: "Arvenza PPWR and Packaging Compliance Platform",
          summary:
            "Manages supplier declarations, substance restrictions, the Technical File and the EU Declaration of Conformity per packaging configuration in one revision-controlled workspace",
          screenshotAlt:
            "Arvenza PPWR and Packaging Compliance Platform dashboard showing packaging set readiness, the document set and EPR records",
          heroText:
            "Arvenza PPWR builds the compliance evidence required by Regulation (EU) 2025/40 around the packaging configuration: one Technical File covers every product that uses the same packaging. For each component, recycled content, heavy metals, REACH/SVHC and PFAS test results are collected from the supplier with evidence. The platform classifies readiness as Ready, Partial or Gap and prepares the Technical File, EU Declaration of Conformity, label and shipment statement in Word and PDF, bilingual and with a revision number",
          solves: [
            "When packaging compliance is tracked across hundreds of SKUs, the same evidence is collected again and again for the same packaging",
            "When heavy metal, PFAS and SVHC declarations from component suppliers stay scattered, Article 5 compliance cannot be demonstrated",
            "When the Technical File and EU Declaration of Conformity are prepared by hand, consistency is lost between revisions and customer requests",
          ],
          capabilities: [
            {
              title: "Configuration-based compliance model",
              description:
                "The packaging set (BOM) is the compliance object; one Technical File covers every product that uses that set",
            },
            {
              title: "Supplier declarations per component",
              description:
                "Recycled content percentage, heavy metals, REACH/SVHC and PFAS test results are collected with evidence files",
            },
            {
              title: "Article 5 substance checks",
              description: "Heavy metal limits, PFAS and substances of concern are tracked at component level",
            },
            {
              title: "Documents per Annex VII Module A",
              description:
                "Technical File, EU Declaration of Conformity, label and shipment statement are prepared in Word and PDF, in two languages",
            },
            {
              title: "Revision control",
              description:
                "R00, R01 and later revisions are kept with the reason for change; previous versions always stay accessible",
            },
            {
              title: "Readiness classification",
              description:
                "17 validation rules classify every set as Ready, Partial or Gap and show exactly which evidence is missing",
            },
            {
              title: "EPR records per country",
              description:
                "Extended producer responsibility records are tracked per country with Draft, Submitted, Accepted or Gap status",
            },
            {
              title: "Excel import and flexible deployment",
              description:
                "Existing packaging lists come in from Excel; the platform runs on web, desktop or Docker, on-premise or in the cloud",
            },
          ],
          howItWorks: [
            {
              title: "Define packaging sets",
              description: "Import components, materials and the products using each set from Excel, or create them directly",
            },
            {
              title: "Collect supplier declarations",
              description: "Request content and substance declarations with evidence for every component and match them",
            },
            {
              title: "Run the rules",
              description: "Classify every set with 17 validation rules and assign open gaps to their owners",
            },
            {
              title: "Prepare the document set",
              description:
                "Prepare the Technical File, EU Declaration of Conformity, label and shipment statement with a revision number",
            },
          ],
          whoItsFor: [
            "Manufacturers and exporters placing packaged products on the EU market",
            "Suppliers producing packaging and packaging components",
            "Quality, product compliance and regulatory affairs teams",
            "Procurement teams managing packaging suppliers",
            "Teams tracking EPR obligations country by country",
          ],
          outputs: [
            "An up-to-date Technical File per packaging set",
            "A bilingual EU Declaration of Conformity in Word and PDF",
            "Component declarations linked to evidence",
            "Customer-specific document archives (ZIP)",
            "EPR status per country at a glance",
          ],
          detailPrimaryCta: "Book a Demo",
        },
        "eudr-due-diligence-traceability": {
          pill: "EUDR",
          title: "Arvenza EUDR Due Diligence and Traceability Platform",
          summary:
            "Manages EUDR due diligence—from geolocation of places of production to lots and shipments—with mass balance, screening indicators and a hash-chained audit trail",
          screenshotAlt:
            "Arvenza EUDR platform dashboard showing a map of places of production, risk criteria and mass balance",
          heroText:
            "Arvenza EUDR builds the traceability required by Regulation (EU) 2023/1115 on the factory's real flow: goods receipt, stock, production, lot and shipment are linked through mass balance. Places of production are recorded as points, polygons or multipolygons; JRC GFC2020 and Whisp screening indicators, (EU) 2025/1093 country benchmarking and six risk criteria give your assessment team decision support. The final decision always stays with your team; Annex II/III DDS drafts, GeoJSON and the evidence archive are prepared for transfer to TRACES",
          solves: [
            "Geolocation data arrives from suppliers in different formats; missing or invalid polygons are only noticed at declaration time",
            "When lots are not tracked with mass balance from goods receipt to shipment, you cannot prove which shipment rests on which plot",
            "When risk assessments and evidence files stay scattered, requests from competent authorities cannot be answered quickly and consistently",
          ],
          capabilities: [
            {
              title: "Factory chain and mass balance",
              description:
                "Goods receipt, stock, production, lot and shipment are linked by mass balance; every shipment is traceable to its source",
            },
            {
              title: "Points, polygons and multipolygons",
              description:
                "Places of production are recorded as points or polygons according to the 4-hectare rule, and geometry errors are flagged",
            },
            {
              title: "Screening indicators",
              description:
                "JRC GFC2020 v4 and Whisp indicators against the 31 December 2020 cut-off raise flags for review—never an automatic verdict",
            },
            {
              title: "Country benchmarking and risk criteria",
              description:
                "(EU) 2025/1093 country classification and six risk criteria are recorded with a rationale in every assessment",
            },
            {
              title: "Supplier portal",
              description: "Suppliers draw their places of production on a map and upload declarations and documents directly",
            },
            {
              title: "Versioned, scanned documents",
              description: "Every document is versioned and virus-scanned, and validity dates are tracked",
            },
            {
              title: "DDS drafts and evidence archive",
              description: "DDS drafts per Annex II/III, a statement pack, GeoJSON and an evidence archive are prepared",
            },
            {
              title: "Hash-chained audit trail",
              description:
                "Every action is stored in a tamper-evident chain; ten defined roles keep permissions separated",
            },
          ],
          howItWorks: [
            {
              title: "Define scope and suppliers",
              description: "Set scope by the seven commodities and their CN 2026 codes, then invite your suppliers to the portal",
            },
            {
              title: "Collect places of production",
              description: "Receive points and polygons from suppliers together with legality and origin evidence",
            },
            {
              title: "Screen and assess",
              description:
                "Assess screening indicators, country benchmarking and the six risk criteria, and record your rationale",
            },
            {
              title: "Link lots, prepare the statement",
              description: "Link lots to shipments through mass balance and prepare the DDS draft and evidence archive",
            },
          ],
          whoItsFor: [
            "Companies placing cocoa, coffee, oil palm, rubber, soya, wood or cattle products on the EU market",
            "Manufacturers and factories processing these commodities",
            "Importers, exporters and traders",
            "Procurement and supply chain teams managing supplier evidence",
            "Compliance teams running the due diligence system",
          ],
          outputs: [
            "Verified geolocation records at plot level",
            "Mass-balanced lot and shipment traceability",
            "Risk assessment records with documented rationale",
            "DDS drafts per Annex II/III and GeoJSON",
            "An evidence archive ready for competent authority requests",
          ],
          detailPrimaryCta: "Book a Demo",
        },
        "digital-product-passport-platform": {
          title: "Arvenza Digital Product Passport Platform",
          summary:
            "Prepares digital product passports for the Battery Regulation and ESPR with access classes, four-eyes approval and version snapshots, and publishes them via QR",
          screenshotAlt:
            "Arvenza Digital Product Passport dashboard showing a battery passport with QR code, the lifecycle and sector templates",
          heroText:
            "Arvenza DPP works in two areas. The Battery area manages carbon footprint (Article 7), recycled content (Article 8), QR access (Article 13) and the Annex XIII data set under Regulation (EU) 2023/1542, separating EV and LMT batteries and industrial batteries above 2 kWh through scope checks. The DPP area offers ESPR (EU) 2024/1781 templates for textiles, metals, electronics, construction, cement, furniture, tyres, paints and packaging. Every field is assigned an access class; passports are published through four-eyes approval and every version is kept as a snapshot",
          solves: [
            "Passport data is scattered across PLM, ERP, supplier files and spreadsheets; who may see which field remains undefined",
            "When fields such as carbon footprint and recycled content are not linked to supplier evidence, published information cannot be defended",
            "When a product changes, nobody knows which passport needs updating; published versions and internal records drift apart",
          ],
          capabilities: [
            {
              title: "Battery area",
              description:
                "Article 7 carbon footprint, Article 8 recycled content, Article 13 QR and Annex XIII fields in one data model",
            },
            {
              title: "ESPR sector templates",
              description:
                "Ready field sets for textiles, metals, electronics, construction, cement, furniture, tyres, paints and packaging",
            },
            {
              title: "Access classes per field",
              description: "Every field is classified as Public, Legitimate interest, Authority or Internal",
            },
            {
              title: "Four-eyes approval and lifecycle",
              description:
                "Draft, In review, Approved, Published, Superseded and Withdrawn states move forward under approval rules",
            },
            {
              title: "Snapshots and change impact",
              description:
                "Every publication is kept as a snapshot; when source data changes, affected passports are flagged",
            },
            {
              title: "Public page with QR",
              description: "A published passport opens via QR on a public page filtered by access class",
            },
            {
              title: "Supplier portal and bulk import",
              description: "Suppliers upload data and evidence; CSV and Excel files are bulk-imported with field mapping",
            },
            {
              title: "Public API and security",
              description: "Integration with API keys, an audit log, two-factor authentication and multi-tenant isolation",
            },
          ],
          howItWorks: [
            {
              title: "Scope your product families",
              description: "Choose battery scope and ESPR templates, then define your product families and models",
            },
            {
              title: "Collect data and evidence",
              description: "Import fields via CSV or Excel and request missing items through the supplier portal",
            },
            {
              title: "Manage access and approval",
              description: "Set the access class for each field and route passports through four-eyes approval",
            },
            {
              title: "Publish and keep current",
              description: "Publish the passport via QR and keep versions current with change-impact flags",
            },
          ],
          whoItsFor: [
            "Manufacturers and importers of EV, LMT and industrial batteries",
            "Producers of textiles, metals, electronics and construction products in ESPR scope",
            "Product compliance and regulatory affairs teams",
            "Supply chain teams managing supplier product data",
            "IT teams connecting passport data to their own systems",
          ],
          outputs: [
            "Publish-ready digital product passports accessible via QR",
            "A data set with access control per field",
            "A complete audit trail with approval and version history",
            "A current passport portfolio with change-impact alerts",
            "Passport data connected to your own systems via API",
          ],
          detailPrimaryCta: "Book a Demo",
        },
      },
    },
  },
};
