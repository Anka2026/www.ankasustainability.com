import type { JsonObject } from "@/lib/merge-messages";

export const enSoftwareExpansionPatch: JsonObject = {
  home: {
    software: {
      title: "Specialist platforms built for regulations and standards",
      description:
        "From CBAM embedded emissions to PPWR packaging compliance, from EUDR due diligence to digital product passports, from agricultural climate programmes to campus sustainability and water efficiency—Arvenza brings the data, evidence and approval trail each regulation and standard demands into one workspace",
    },
  },
  softwarePage: {
    meta: {
      description:
        "Arvenza software for CBAM, PPWR, EUDR, Digital Product Passports, agricultural climate programmes, campus sustainability and water efficiency: regulation-based calculation, supplier evidence, approval workflows and auditable records",
    },
    hero: {
      description:
        "Arvenza runs CBAM embedded emissions, PPWR packaging compliance, EUDR due diligence, digital product passports, agricultural climate programmes, campus sustainability and water efficiency with rules traceable to the legal text, supplier evidence and an unbroken audit trail",
    },
    flagship: {
      description:
      "Every Arvenza product is designed around the actual workflow of a single regulation or standard. It defines which data is collected from whom and with what evidence, which rule rests on which article, and whose approval finalises each record",
      products: {
        "cbam-atlas": {
          regulation: "CBAM · Default Values",
          tagline: "Embedded emissions across your import portfolio are calculated in seconds, from a single shipment to thousands of lines",
          description:
            "CBAM Atlas matches importer shipment data with EU default values and benchmarks. Each value is looked up by country, CN code, production route and year; Method A and Method B are applied separately, and the 2026–2027 and 2028–2030 period bands are selected automatically. Single calculations return results instantly, while bulk CSV uploads are previewed and validated before they are saved",
          highlights: [
            "Default value coverage for 570+ CN codes",
            "Lookup keyed by country · CN code · route · year",
            "Method A and Method B calculation",
            "2026–2027 and 2028–2030 period bands",
            "Bulk CSV calculation with preview and validation",
            "Calculation history kept per organisation",
          ],
          stats: [
            { value: "570+", label: "CN Codes Covered" },
            { value: "A / B", label: "Calculation Methods" },
            { value: "2026–2030", label: "Period Bands" },
          ],
        },
        "agri-climate-platform": {
          regulation: "Land Sector · Agri-Climate",
          tagline: "A traceable land-sector inventory and funding readiness are managed in one record, from field to portfolio",
          description:
            "Agri-Climate Platform brings supplier data, parcel boundaries and land management units (LMUs) of agrifood companies and value chains into one record. The land-sector inventory engine calculates emissions and removals separately, the funding readiness engine shows what a programme still lacks, and credit allocation is carried out with a double-counting guard",
          highlights: [
            "Farmer and supplier data collection",
            "Traceability by parcel boundary and LMU",
            "Land-sector inventory of emissions and removals",
            "Funding readiness assessment",
            "Credit allocation with a double-counting guard",
            "Evidence and calculation history isolated per tenant",
          ],
          stats: [
            { value: "LMU", label: "Per Land Management Unit" },
            { value: "tCO₂e", label: "Emissions and Removals Kept Apart" },
            { value: "0", label: "Credits Counted Twice" },
          ],
        },
        lumen: {
          regulation: "ISO 14064-1 · ISO 14046 · THE Impact",
          tagline: "A university's carbon footprint, water footprint, SDG evidence and quality reporting are managed on one platform",
          description:
            "Lumen is a sustainability and quality platform designed for universities. Monthly carbon footprints for campuses and residences are calculated under ISO 14064-1 and water footprints under ISO 14046; wastewater parameters are checked against legal discharge limits. Activities are collected as THE Impact Rankings evidence by SDG and target, strategic plan indicators are tracked, and the institutional self-assessment report (KİDR) is prepared from unit contributions",
          highlights: [
            "Monthly ISO 14064-1 carbon footprint accounting for campuses and residences",
            "ISO 14046 water footprint and wastewater limit checks",
            "THE Impact evidence pool by SDG and target",
            "Strategic plan indicator tracking",
            "Confidential unit contributions for the self-assessment report",
            "Role-based access; Excel and PDF period reports",
          ],
          stats: [
            { value: "17", label: "SDG Evidence Areas" },
            { value: "Monthly", label: "Carbon and Water Accounting" },
            { value: "Excel + PDF", label: "Period Reports" },
          ],
        },
        aquatrack: {
          regulation: "Water Efficiency",
          badge: "Türkiye Only",
          tagline: "Water efficiency compliance for your facilities is managed from meter to certificate in a single centre",
          description:
            "Aquatrack is the water efficiency compliance centre for industrial facilities in Türkiye. Obligations are previewed from the NACE code; a main and sub-meter hierarchy tracks monthly consumption, specific consumption (m³/t) and anomalies. The 5-step system is tracked with evidence, and a readiness score for the Blue, Green and Turquoise certificate levels is calculated per facility. An agency portal gives consultancies their entire client portfolio on one screen",
          highlights: [
            "Obligation preview by NACE code",
            "Main and sub-meter hierarchy with source breakdown",
            "Specific consumption (m³/t) and anomaly alerts",
            "Evidence-based 5-step system tracking",
            "Blue, Green and Turquoise certificate readiness score",
            "Multi-client agency portal for consultants",
          ],
          stats: [
            { value: "5", label: "Step Compliance System" },
            { value: "3", label: "Certificate Levels" },
            { value: "m³/t", label: "Specific Consumption Indicator" },
          ],
        },
      },
    },
    moreModules: {
      description:
        "Modules that share the same data discipline as the core platforms: for import portfolio visibility, supplier data and ESG evidence",
    },
    mocks: {
      atlas: {
        aria: "Example Arvenza CBAM Atlas dashboard",
        product: "CBAM Atlas",
        navSection: "WORKSPACE",
        locale: "en-GB",
        nav: ["Overview", "Single calculation", "Bulk calculation", "Calculation history", "Reference data", "CN coverage", "Settings"],
        title: "Atlas overview",
        subtitle: "Default values · Period 2026–2027",
        period: "2026 · Q1",
        footerTitle: "CN code coverage",
        footerHint: "Default value table",
        kpis: ["Calculations", "Bulk jobs", "Validated rows", "Embedded emissions"],
        kpiValues: ["1,284", "36", "18,420", "12.6k"],
        kpiUnits: ["", "", "", "tCO₂e"],
        kpiHints: ["+214 this month", "3 jobs in preview", "From CSV uploads", "Using default values"],
        chartTitle: "Embedded emissions by sector",
        chartAction: "ktCO₂e",
        chartLegend: ["Embedded emissions"],
        chartLabels: ["Iron & steel", "Aluminium", "Cement", "Fertilisers", "Hydrogen", "Electricity"],
        listTitle: "Recent bulk jobs",
        listAction: "All",
        list: [
          "imports_2026_Q1.csv|4,120 rows · Method A",
          "steel_supply.csv|1,860 rows · validating",
          "aluminium_march.csv|640 rows · 12 route codes missing",
          "fertiliser_shipments.csv|312 rows · Method B",
        ],
        listStatuses: ["Completed", "Preview", "Missing field", "Saved"],
        progressTitle: "Method and period coverage",
        progressAction: "",
        progress: ["Default value match", "Method A", "Method B", "2026–2027 band", "2028–2030 band"],
        tilesTitle: "Value lookup key",
        tiles: ["Country|TR", "CN code|7208 51", "Route|BF-BOF", "Year|2026", "Method|A", "Value|1.94 tCO₂e/t"],
      },
      agri: {
        aria: "Example Arvenza Agri-Climate Platform dashboard",
        product: "Agri-Climate Platform",
        navSection: "WORKSPACE",
        locale: "en-GB",
        nav: ["Overview", "Suppliers", "Parcels and LMUs", "Land inventory", "Funding readiness", "Credit allocation", "Evidence archive"],
        title: "Agri-climate overview",
        subtitle: "Land-sector inventory · 2026 season",
        period: "2026 season",
        footerTitle: "Funding readiness",
        footerHint: "Programme criteria",
        kpis: ["Suppliers", "Parcels", "Net emissions", "Readiness"],
        kpiValues: ["342", "1,906", "8.4k", "72"],
        kpiUnits: ["", "", "tCO₂e", "%"],
        kpiHints: ["+28 this season", "Matched to LMUs", "Net of removals", "+9 points"],
        chartTitle: "Emissions and removals",
        chartAction: "ktCO₂e",
        chartLegend: ["Removals", "Emissions"],
        chartLabels: ["2021", "2022", "2023", "2024", "2025", "2026"],
        listTitle: "Parcel verification",
        listAction: "All",
        list: [
          "Parcel KY-118|Wheat · 42.6 ha · LMU-07",
          "Parcel AD-204|Hazelnut · 18.2 ha · LMU-12",
          "Parcel KN-031|Maize · 63.0 ha · boundary missing",
          "Parcel SU-077|Cotton · 27.4 ha · LMU-03",
        ],
        listStatuses: ["Verified", "In review", "Data missing", "Verified"],
        progressTitle: "Funding readiness criteria",
        progressAction: "",
        progress: ["Supplier data", "Parcel boundaries", "Inventory calculation", "Evidence coverage", "Credit allocation"],
        tilesTitle: "Double-counting guard",
        tiles: ["Allocated|5,240 t", "Reserved|1,180 t", "Overlaps|0", "Programmes|3", "LMUs|48", "Season|2026"],
      },
      lumen: {
        aria: "Example Arvenza Lumen campus sustainability dashboard",
        product: "Lumen",
        navSection: "WORKSPACE",
        locale: "en-GB",
        nav: ["Overview", "Carbon footprint", "Water footprint", "SDG activities", "Strategic plan", "Self-assessment", "Reports"],
        title: "Campus sustainability dashboard",
        subtitle: "ISO 14064-1 · ISO 14046 · 2026",
        period: "2026 · Monthly",
        footerTitle: "Strategic plan",
        footerHint: "Indicator achievement",
        kpis: ["Carbon footprint", "Water footprint", "SDG evidence", "Plan indicators"],
        kpiValues: ["4,812", "186.4k", "214", "68"],
        kpiUnits: ["tCO₂e", "m³", "", "%"],
        kpiHints: ["−6% vs last year", "Campuses and residences", "+38 this period", "42 indicators tracked"],
        chartTitle: "Emissions by category · ISO 14064-1",
        chartAction: "2026",
        chartCenter: "4,812",
        chartLabels: ["Category 1 · Direct", "Category 2 · Energy", "Category 3 · Transport", "Category 4 · Goods and services"],
        listTitle: "SDG evidence",
        listAction: "THE Impact",
        list: [
          "SDG 6 · Clean water|38 activities · 4 targets",
          "SDG 7 · Clean energy|26 activities",
          "SDG 13 · Climate action|19 activities · evidence missing",
          "SDG 4 · Quality education|61 activities",
        ],
        listStatuses: ["Ready", "In review", "Evidence gap", "Ready"],
        progressTitle: "Self-assessment report",
        progressAction: "Unit contributions",
        progress: ["Leadership and governance", "Teaching and learning", "Research and development", "Social contribution", "Institutional summary"],
        tilesTitle: "Wastewater · discharge limits",
        tiles: ["COD|96 / 120 mg/L", "BOD|31 / 45 mg/L", "TSS|38 / 45 mg/L", "Discharge ratio|80%", "Sampling|Monthly", "Status|Within limits"],
      },
      aquatrack: {
        aria: "Example Aquatrack water efficiency dashboard",
        product: "Aquatrack",
        navSection: "WORKSPACE",
        locale: "en-GB",
        nav: ["Overview", "Facilities", "Water data", "5-step system", "Documents", "Agency portal", "Settings"],
        title: "Water efficiency overview",
        subtitle: "12 facilities · 2026",
        period: "Last 12 months",
        footerTitle: "Readiness score",
        footerHint: "Blue certificate target",
        kpis: ["Total consumption", "Specific consumption", "Savings rate", "Readiness score"],
        kpiValues: ["118.4k", "3.8", "12", "78"],
        kpiUnits: ["m³", "m³/t", "%", "/100"],
        kpiHints: ["Last 12 months", "0.4 below target", "+3 points vs last year", "4 evidence items missing"],
        chartTitle: "Monthly water consumption",
        chartAction: "m³",
        chartLegend: ["Consumption", "Target"],
        chartLabels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
        listTitle: "Facilities",
        listAction: "All",
        list: [
          "Ankara production site|NACE 10.51 · 3.4 m³/t",
          "Bursa textile site|NACE 13.30 · 6.1 m³/t",
          "Kocaeli chemicals site|NACE 20.16 · anomaly",
          "İzmir food site|NACE 10.32 · 2.2 m³/t",
        ],
        listStatuses: ["Blue", "Green", "Preparing", "Turquoise"],
        progressTitle: "5-step system",
        progressAction: "Evidence-based",
        progress: ["Team assignment", "Current state", "Targets", "5-year plan", "Training and materials"],
        tilesTitle: "Water sources",
        tiles: ["Mains|54%", "Groundwater|28%", "Recovered|14%", "Rainwater|4%", "Main meters|3", "Sub-meters|17"],
      },
    },
    portfolio: {
      products: {
        "cbam-atlas": {
          title: "Arvenza CBAM Atlas",
          summary:
            "Single and bulk CBAM embedded emissions calculation for importers using EU default values: 570+ CN codes, Methods A and B, 2026–2030 period bands",
          screenshotAlt:
            "Arvenza CBAM Atlas dashboard showing bulk calculation jobs, embedded emissions by sector and the value lookup key",
          heroText:
            "Arvenza CBAM Atlas calculates embedded emissions from an importer's shipment data using EU default values and benchmarks. Every value is looked up by country, CN code, production route and year; the period band is selected automatically and Method A and Method B are applied separately. A single shipment is calculated instantly, while a CSV file with thousands of rows is previewed, validated and saved to your organisation's calculation history. Once actual supplier data arrives, the same portfolio moves to Arvenza CBAM Calculation Engine for a detailed calculation",
          solves: [
            "Importers need to see the CBAM cost of their portfolio before actual supplier data arrives, but default value tables are scattered and change by period",
            "Matching country, CN code and route by hand across hundreds of shipment lines inevitably creates errors and inconsistencies",
            "When nobody records which value table, method and period a calculation used, the results cannot be defended later",
          ],
          capabilities: [
            {
              title: "Single calculation",
              description: "Enter country, CN code, route and quantity; the embedded emissions and the default value used appear instantly",
            },
            {
              title: "Bulk CSV calculation",
              description: "Upload a shipment list; rows are previewed and validated, and clean rows are saved in a single job",
            },
            {
              title: "570+ CN codes",
              description: "Default value tables for iron and steel, aluminium, cement, fertilisers, hydrogen and electricity in one place",
            },
            {
              title: "Keyed value lookup",
              description: "Every value is found by country · CN code · route · year; unmatched rows are clearly flagged",
            },
            {
              title: "Method A and Method B",
              description: "Both calculation methods are applied separately, and every result records which method was used",
            },
            {
              title: "Period bands",
              description: "Values for the 2026–2027 and 2028–2030 periods are selected automatically from the calculation year",
            },
            {
              title: "Calculation history",
              description: "Every calculation is stored for your organisation, so who calculated what, when and with which data stays traceable",
            },
            {
              title: "Reference data management",
              description: "Default value and benchmark tables are imported from the source workbook in an auditable way",
            },
          ],
          howItWorks: [
            { title: "Enter the data", description: "Enter a single shipment in the form or upload the whole list as CSV" },
            { title: "Preview", description: "Rows are matched to the value table; a missing CN code or route shows up immediately" },
            { title: "Calculate", description: "Embedded emissions are calculated per row with the correct period band and method" },
            { title: "Save", description: "Results are written to the calculation history and portfolio totals appear on the dashboard" },
          ],
          whoItsFor: [
            "EU importers of CBAM goods",
            "Procurement and finance teams that need a quick view of portfolio cost",
            "Indirect customs representatives assessing many shipments for their clients",
            "Compliance teams making a first assessment before supplier data arrives",
          ],
          outputs: [
            "Embedded emissions per row, with method and period recorded",
            "Portfolio totals by sector and CN code",
            "Bulk calculation jobs kept with their validation results",
            "A traceable calculation history per organisation",
          ],
          detailPrimaryCta: "Book a Demo",
        },
        "agri-climate-platform": {
          title: "Arvenza Agri-Climate Platform",
          summary:
            "Supplier data, parcel and LMU traceability, land-sector inventory, funding readiness and double-counting-guarded credit allocation for agrifood companies and value chains",
          screenshotAlt:
            "Arvenza Agri-Climate Platform dashboard showing emissions and removals, parcel verification and funding readiness criteria",
          heroText:
            "Arvenza Agri-Climate Platform runs the climate programmes of agrifood companies and value chains in one record, from field to portfolio. Farmer and supplier data is collected, and traceability is built on parcel boundaries and land management units (LMUs). The land-sector inventory engine calculates emissions and removals separately; the funding readiness engine shows what a programme still lacks, and credits are allocated with a double-counting guard",
          solves: [
            "Field data arrives from thousands of farmers in different formats, and it becomes unclear which value belongs to which parcel and season",
            "Without defined parcel boundaries and land management units, emission and removal calculations cannot be defended",
            "When the same removal is allocated to more than one programme or buyer, double counting becomes a real risk",
          ],
          capabilities: [
            { title: "Supplier data collection", description: "Structured data is collected from farmers and suppliers together with its evidence" },
            { title: "Parcel and LMU traceability", description: "Parcel boundaries, geography and land management units are matched in one record" },
            { title: "Land-sector inventory", description: "Emissions and removals are calculated separately and tracked by season and parcel" },
            { title: "Funding readiness", description: "Missing data and evidence are visible against programme criteria, and a readiness score is calculated" },
            { title: "Credit allocation", description: "Removals are allocated to programmes and buyers in a traceable way" },
            { title: "Double-counting guard", description: "The system blocks any attempt to allocate the same removal twice" },
          ],
          howItWorks: [
            { title: "Add suppliers", description: "Create farmer and supplier records and send data requests" },
            { title: "Map parcels", description: "Define parcel boundaries and land management units" },
            { title: "Calculate the inventory", description: "Calculate emissions and removals by season and parcel" },
            { title: "Allocate", description: "Assess funding readiness and allocate credits with the double-counting guard" },
          ],
          whoItsFor: [
            "Agrifood companies and supply chain sustainability teams",
            "Cooperatives and aggregators working with farmer networks",
            "Project developers running agricultural climate programmes",
            "Finance and investment teams assessing programmes",
          ],
          outputs: [
            "Traceable field records per parcel and LMU",
            "A land-sector inventory that keeps emissions and removals apart",
            "A funding readiness score against programme criteria",
            "Credit allocation records checked by the double-counting guard",
          ],
          detailPrimaryCta: "Book a Demo",
        },
        lumen: {
          title: "Arvenza Lumen",
          summary:
            "A sustainability and quality platform for universities that brings carbon and water footprints, SDG evidence, strategic plan tracking and the self-assessment report together",
          screenshotAlt:
            "Arvenza Lumen campus dashboard showing emissions by category, SDG evidence and self-assessment progress",
          heroText:
            "Arvenza Lumen brings a university's sustainability and quality work onto one platform. Monthly carbon footprints for campuses and residences follow ISO 14064-1 and water footprints follow ISO 14046; wastewater measurements are checked against legal discharge limits. Activities are collected as THE Impact Rankings evidence per SDG and target, strategic plan indicators are tracked period by period, and the institutional self-assessment report (KİDR) is prepared from unit contributions while keeping them confidential",
          solves: [
            "Carbon footprint, water footprint, SDG activities and the quality report live in different units and spreadsheets, and pulling them together at period end takes weeks",
            "When evidence for THE Impact Rankings and the self-assessment report is scattered, submissions end up incomplete and inconsistent",
            "As unit contributions become institutional text, nobody can trace who wrote what or which evidence belongs to which indicator",
          ],
          capabilities: [
            { title: "Carbon footprint", description: "Monthly ISO 14064-1 accounting for campuses and residences, covering electricity, fuel, refrigerants and transport" },
            { title: "Water footprint", description: "Water footprint under ISO 14046; wastewater COD, BOD and TSS are compared with legal discharge limits" },
            { title: "SDG evidence pool", description: "Institutional activities are recorded per SDG and target and prepared as THE Impact Rankings evidence" },
            { title: "Strategic plan tracking", description: "Plan indicators are entered per period, stored with their evidence and tracked for achievement" },
            { title: "Self-assessment report", description: "Units submit their contributions and the quality commission writes the institutional text; unit contributions stay confidential" },
            { title: "Role-based access", description: "Each user sees and edits only the data within their own unit and permissions" },
            { title: "Period reports", description: "Carbon footprint, water footprint and indicator reports are prepared in Excel and PDF" },
          ],
          howItWorks: [
            { title: "Set up units", description: "Create campuses, residences, units and user permissions" },
            { title: "Enter the data", description: "Record monthly energy, water and fuel data, activities and indicator values" },
            { title: "Link the evidence", description: "Link every activity to an SDG target and every indicator to its evidence file" },
            { title: "Report", description: "Prepare period reports, THE Impact evidence and the self-assessment draft" },
          ],
          whoItsFor: [
            "Sustainability offices and green campus coordinators",
            "Quality commissions and strategy development units",
            "Teams preparing THE Impact Rankings submissions",
            "Energy, water and facility management units",
          ],
          outputs: [
            "Monthly ISO 14064-1 carbon footprint and ISO 14046 water footprint records",
            "A THE Impact evidence pool organised by SDG and target",
            "Strategic plan indicators tracked with their evidence",
            "A self-assessment draft built from unit contributions",
            "Excel and PDF period reports",
          ],
          detailPrimaryCta: "Book a Demo",
        },
        aquatrack: {
          title: "Aquatrack",
          pill: "Türkiye only",
          summary:
            "A water efficiency compliance centre for industrial facilities in Türkiye: NACE-based obligations, meter hierarchy, the 5-step system and a certificate readiness score",
          screenshotAlt:
            "Aquatrack dashboard showing monthly water consumption, facility certificate status and 5-step system progress",
          heroText:
            "Aquatrack runs water efficiency compliance for industrial facilities in Türkiye from one centre. When a facility is added, its obligations are previewed from the NACE code; a main and sub-meter hierarchy tracks monthly consumption, specific consumption (m³/t), source breakdown and anomalies. The 5-step system is tracked with evidence, and a readiness score for the Blue, Green and Turquoise certificate levels is calculated per facility. Through the agency portal, consultancies see their entire client portfolio and upcoming deadlines on one screen",
          solves: [
            "Water efficiency obligations vary by sector, so it is unclear which facility is obliged to do what",
            "When meter data is scattered across spreadsheets, specific consumption and anomalies are not spotted in time",
            "When the evidence needed for certification is not tracked, deadlines are missed",
          ],
          capabilities: [
            { title: "NACE-based obligation preview", description: "When a facility is added, water audit, efficiency plan and reporting frequency are previewed" },
            { title: "Meter hierarchy", description: "Main and sub-meters are defined, and consumption is tracked by source: mains, groundwater, recovered and rainwater" },
            { title: "Specific consumption and anomalies", description: "The m³/t indicator is compared with the target, and consumption deviations appear as alerts" },
            { title: "5-step system", description: "Every step, from team assignment to training and materials, is tracked with evidence" },
            { title: "Certificate readiness score", description: "Missing items and readiness for the Blue, Green and Turquoise levels are calculated per facility" },
            { title: "Agency portal", description: "Consultancies follow all their clients' facilities, scores and deadlines on one screen" },
          ],
          howItWorks: [
            { title: "Add the facility", description: "Enter the facility details and NACE code, and see the obligation preview" },
            { title: "Connect the meters", description: "Define the main and sub-meter structure and enter monthly consumption" },
            { title: "Complete the steps", description: "Move through the 5-step system by uploading evidence" },
            { title: "Prepare for certification", description: "Follow the readiness score, close the gaps and move towards the target certificate level" },
          ],
          whoItsFor: [
            "Industrial facilities in Türkiye with water efficiency obligations",
            "Multi-site manufacturing groups and energy and environment managers",
            "Firms providing water efficiency consultancy",
            "Sustainability teams that want to manage water consumption against targets",
          ],
          outputs: [
            "A NACE obligation preview per facility",
            "Monthly water consumption records by meter and source",
            "A 5-step system completed with evidence",
            "A readiness score and gap list per certificate level",
          ],
          detailPrimaryCta: "Book a Demo",
        },
      },
    },
  },
};
