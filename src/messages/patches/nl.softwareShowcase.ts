import type { JsonObject } from "@/lib/merge-messages";

export const nlSoftwareShowcasePatch: JsonObject = {
  home: {
    software: {
      eyebrow: "Arvenza-software",
      title: "Gespecialiseerde platforms, gebouwd voor EU-regelgeving",
      description:
        "Van CBAM-ingebedde emissies tot PPWR-verpakkingscompliance, van EUDR-zorgvuldigheid tot digitale productpaspoorten—Arvenza brengt de data, het bewijs en het goedkeuringsspoor dat elke verordening vraagt samen in één zakelijke werkomgeving",
      cta: "Bekijk alle software",
      moreLabel: "Aanvullende modules",
    },
  },
  softwarePage: {
    meta: {
      title: "Softwareoplossingen",
      description:
        "Arvenza-software voor CBAM, PPWR, EUDR en digitale productpaspoorten: berekeningen op basis van regelgeving, leveranciersbewijs, goedkeuringsworkflows en controleerbare dossiers in één werkomgeving",
    },
    hero: {
      eyebrow: "De Arvenza-softwarefamilie",
      title: "Software die regelgeving omzet in data, en data in bewijs",
      description:
        "Arvenza beheert CBAM-ingebedde emissies, PPWR-verpakkingscompliance, EUDR-zorgvuldigheid en digitale productpaspoorten met regels die herleidbaar zijn tot de verordening, leveranciersbewijs en een ononderbroken audittrail",
      primaryCta: "Demo plannen",
      secondaryCta: "Ontdek de producten",
      trust: [
        "Regels herleidbaar tot wetsartikelen",
        "Leveranciersportaal en goedkeuringsflow",
        "Versiebeheerde, controleerbare dossiers",
      ],
    },
    regulations: {
      label: "Gedekte regelgeving",
      items: [
        { code: "CBAM", name: "(EU) 2023/956" },
        { code: "PPWR", name: "(EU) 2025/40" },
        { code: "EUDR", name: "(EU) 2023/1115" },
        { code: "Batterijen", name: "(EU) 2023/1542" },
        { code: "ESPR", name: "(EU) 2024/1781" },
        { code: "CSRD / ESRS", name: "(EU) 2022/2464" },
      ],
    },
    flagship: {
      eyebrow: "Software",
      title: "Een gespecialiseerd platform voor elke verordening",
      description:
      "Elk Arvenza-product is ontworpen rond de werkelijke workflow van één EU-verordening. Het bepaalt welke data van wie en met welk bewijs wordt verzameld, op welk artikel elke regel rust en wiens goedkeuring een dossier definitief maakt",
      exploreCta: "Bekijk het product",
      products: {
        "cbam-calculation-engine": {
          regulation: "CBAM · (EU) 2023/956",
          tagline: "Van leveranciersverklaring tot certificaatverplichting: de volledige ingebedde emissieketen wordt in één engine beheerd",
          description:
            "Via koper- en leveranciersportalen worden directe, indirecte en totale specifieke ingebedde emissies (SEE) per installatie en proces berekend. Precursoren worden verwerkt met werkelijke data, alleen elektriciteit of standaardwaarden uit Bijlage IV; correcties voor gratis toewijzing, aftrek van de betaalde koolstofprijs en de certificaatverplichting worden in afzonderlijke engines berekend en in één controleerbaar spoor samengebracht",
          highlights: [
            "Leveranciersverklaringen in de flow Concept → Review → Goedgekeurd → Definitief",
            "Directe, indirecte en totale SEE per installatie en proces",
            "Werkelijke data, alleen elektriciteit en Bijlage IV voor precursoren",
            "Engines voor gratis toewijzing, koolstofprijsaftrek en certificaten",
            "Voorbereiding van de jaarlijkse aangifte in secties A–I",
            "Momentopname en hash van referentiedata bij elk resultaat",
          ],
          stats: [
            { value: "570+", label: "GN-codes gedekt" },
            { value: "A–I", label: "Secties jaarlijkse aangifte" },
            { value: "TR / EN", label: "Interfacetalen" },
          ],
        },
        "packaging-compliance-tool": {
          regulation: "PPWR · (EU) 2025/40",
          tagline: "Het technisch dossier, de EU-conformiteitsverklaring en de bewijsketen per verpakkingsconfiguratie worden in één omgeving opgesteld",
          description:
            "Het compliance-object is de verpakkingsconfiguratie, niet het individuele product: één technisch dossier dekt alle producten met dezelfde verpakking. Gerecycled gehalte, zware metalen, REACH/SVHC- en PFAS-verklaringen worden per component met bewijs verzameld; de documentenset op basis van artikel 5 en bijlage VII, module A, wordt in Word en PDF opgesteld, tweetalig en met revisiebeheer",
          highlights: [
            "Eén technisch dossier per verpakkingsconfiguratie (BOM)",
            "Stof- en gehalteverklaringen per component, met bewijs",
            "Artikel 5: zware metalen, PFAS en zorgwekkende stoffen",
            "EU-conformiteitsverklaring volgens Bijlage VII Module A",
            "Classificatie Gereed / Gedeeltelijk / Hiaat en 17 validatieregels",
            "EPR-registraties per land en Excel-import",
          ],
          stats: [
            { value: "17", label: "Validatieregels" },
            { value: "Word + PDF", label: "Tweetalige documentenset" },
            { value: "R00 → R01", label: "Revisiebeheer" },
          ],
        },
        "eudr-due-diligence-traceability": {
          regulation: "EUDR · (EU) 2023/1115",
          tagline: "Herleidbare en controleklare zorgvuldigheid wordt beheerd, van perceel tot zending",
          description:
            "De fabrieksketen, van goederenontvangst en voorraad tot productie, lots en zendingen, wordt met massabalans gevolgd. Productielocaties worden vastgelegd als punten, polygonen of multipolygonen; JRC GFC2020- en Whisp-screeningsindicatoren, landenbenchmarking volgens (EU) 2025/1093 en zes risicocriteria ondersteunen de beslissing van uw beoordelingsteam",
          highlights: [
            "Geolocatie als punt, polygoon en multipolygoon; 4 ha-regel",
            "JRC GFC2020- en Whisp-indicatoren tegen de peildatum 31.12.2020",
            "Landenbenchmarking (EU) 2025/1093 en zes risicocriteria",
            "Massabalans van goederenontvangst → voorraad → productie → lot → zending",
            "Leveranciersportaal met polygoontekening, op virussen gescande documenten",
            "DDS-concepten volgens Bijlage II/III, GeoJSON en bewijsarchief",
          ],
          stats: [
            { value: "7", label: "Grondstoffen met GN 2026-codes" },
            { value: "6", label: "Risicocriteria" },
            { value: "10", label: "Gedefinieerde rollen" },
          ],
        },
        "digital-product-passport-platform": {
          regulation: "Batterijverordening · ESPR",
          tagline: "Productpaspoorten met toegangsbeheer worden gepubliceerd die voldoen aan de Batterijverordening en ESPR",
          description:
            "Het batterijdomein beheert de koolstofvoetafdruk (artikel 7), het gerecycled gehalte (artikel 8), QR-toegang (artikel 13) en de dataset van bijlage XIII; het DPP-domein biedt ESPR-sectortemplates van textiel tot cement. Elk veld krijgt een toegangsklasse, paspoorten worden gepubliceerd na vier-ogengoedkeuring en elke versie wordt als momentopname bewaard",
          highlights: [
            "Batterijverordening artikelen 7, 8, 13 en de dataset van Bijlage XIII",
            "Textiel, metalen, elektronica, bouw en andere ESPR-templates",
            "Vier toegangsklassen, per veld toegewezen",
            "Concept → Review → Goedgekeurd → Gepubliceerd, met vier-ogenprincipe",
            "Openbare paspoortpagina met QR-code en leveranciersportaal",
            "Bulkimport via CSV/Excel, publieke API en API-sleutels",
          ],
          stats: [
            { value: "9", label: "ESPR-sectortemplates" },
            { value: "4", label: "Toegangsklassen" },
            { value: "2FA", label: "Multi-tenant isolatie" },
          ],
        },
      },
    },
    moreModules: {
      eyebrow: "Aanvullende modules",
      title: "Werkomgevingen die uw programma compleet maken",
      description:
        "Modules met dezelfde datadiscipline als de kernplatforms: voor inzicht in importportefeuilles, leveranciersdata, ESG-bewijs en agrarische klimaatprogramma's",
      items: {
        "cbam-compliance-console":
          "Een CBAM-controlecentrum voor importeurs: importportefeuille, GN-codes en certificaatblootstelling",
        "supplier-data-evidence-workflow":
          "Gestructureerde dataverzoeken, opvolging van ontbrekende velden en een goedkeuringsflow gekoppeld aan bewijs",
        "esg-evidence-reporting-workspace":
          "Een bewijsarchief gekoppeld aan CSRD/ESRS-rapportagevelden, met eigenaarschap en voortgangsbewaking",
        "agri-climate-platform":
          "Brengt percelen, activiteiten en verificatiebewijs samen in herleidbare velddossiers",
      },
    },
    foundations: {
      eyebrow: "Gedeelde basis",
      title: "Auditbestendige infrastructuur in elk product",
      description:
        "Alle Arvenza-producten rusten op dezelfde technische principes: data wordt nooit stilzwijgend gecorrigeerd, elke beslissing wordt gevolgd, elk document wordt met zijn versie bewaard",
      items: [
        {
          title: "Fail-closed validatie",
          description:
            "Ontbrekende of tegenstrijdige data wordt nooit stilzwijgend vervangen door een standaardwaarde; het proces stopt met een gecodeerde melding en gaat naar de eigenaar",
        },
        {
          title: "Volledige audittrail",
          description:
            "Elke wijziging wordt vastgelegd met wie, wanneer en waarom; kritieke dossiers worden beschermd met hashketens en momentopnames",
        },
        {
          title: "Rolgebaseerde toegang en isolatie",
          description:
            "Koper-, leveranciers-, reviewer- en beheerdersrollen zijn gescheiden; de data van elke organisatie is geïsoleerd in een multi-tenant structuur",
        },
        {
          title: "Excel- en CSV-import",
          description:
            "Uw bestaande spreadsheets komen binnen via mapping- en validatiestappen—geen data opnieuw invoeren",
        },
        {
          title: "Word- en PDF-documenten",
          description:
            "Technische dossiers, verklaringen en samenvattingen worden opgesteld als bewerkbare Word en PDF, elk met revisienummer",
        },
        {
          title: "Meertalige interface",
          description:
            "Interface en documenten werken in het Engels en Turks, zodat uw teams en leveranciers in hun eigen taal werken",
        },
      ],
    },
    consultingSoftware: {
      title: "Advies en software, één team",
      description:
        "De regelgevingsexpertise van ANKA en Arvenza-software werken samen: methodiek, datadiscipline en workflowontwerp blijven bij hetzelfde team, van scoping tot rapportage",
    },
    detail: {
      sections: {
        whatItSolves: "Wat het oplost",
        outputs: "Wat uw team krijgt",
      },
    },
    mocks: {
      cbam: {
        aria: "Voorbeeld van het Arvenza CBAM Calculation Engine-dashboard",
        product: "CBAM Calculation Engine",
        navSection: "WERKOMGEVING",
        locale: "nl-NL",
        nav: [
          "Overzicht",
          "Leveranciers",
          "Installaties",
          "Precursoren",
          "Berekeningen",
          "Jaarlijkse aangifte",
          "Referentiedata",
        ],
        title: "CBAM-overzicht",
        subtitle: "Ingebedde emissies · Rapportagejaar 2026",
        period: "2026 · Jaarlijks",
        footerTitle: "Jaarlijkse aangifte",
        footerHint: "Secties A–I",
        kpis: ["Verklaringen", "In review", "Goedgekeurd", "Ingebedde emissies"],
        kpiHints: ["+12 deze maand", "4 revisies gevraagd", "18 definitief", "Direct + indirect"],
        months: ["jan", "feb", "mrt", "apr", "mei", "jun"],
        legend: ["Directe SEE", "Indirecte SEE", "Standaardwaarde"],
        chartTitle: "Specifieke ingebedde emissies (SEE)",
        queueTitle: "Reviewwachtrij",
        queueAction: "Alles",
        queue: [
          "Plaatstaal|7208 · Installatie TR-04",
          "Aluminiumprofiel|7604 · Installatie TR-11",
          "Cementklinker|2523 · Installatie TR-02",
          "Waterstof|2804 · Installatie TR-07",
        ],
        statuses: ["Ingediend", "Revisie", "Goedgekeurd", "Definitief"],
        methodTitle: "Rekenmethode precursoren",
        methods: ["Werkelijke data", "Alleen elektriciteit", "Standaard (Bijlage IV)"],
        liabilityTitle: "Certificaatverplichting",
        liabilityValue: "38.940",
        liabilityHint: "Geschatte CBAM-certificaten · 2026",
        liabilityRows: ["Correctie gratis toewijzing", "Aftrek koolstofprijs"],
      },
      ppwr: {
        aria: "Voorbeeld van het Arvenza PPWR- en verpakkingscompliance-dashboard",
        product: "PPWR-compliance",
        navSection: "WERKOMGEVING",
        locale: "nl-NL",
        nav: [
          "Overzicht",
          "Verpakkingssets",
          "Componenten",
          "Verklaringen",
          "Documentenset",
          "EPR-registraties",
          "Validatieregels",
        ],
        title: "Verpakkingscompliance",
        subtitle: "Verordening (EU) 2025/40 · Artikel 5 en Bijlage VII",
        period: "Revisie R01",
        footerTitle: "Dekking verklaringen",
        footerHint: "Componenten verklaard",
        kpis: ["Verpakkingssets", "Componenten", "Revisies", "Leveranciers"],
        kpiHints: ["Eén dossier per set", "Gekoppeld aan verklaring", "R00 → R01 gevolgd", "Actief verklarend"],
        tableTitle: "Gereedheid verpakkingssets",
        tableAction: "17 regels",
        columns: ["Set", "Componenten", "Dekking verklaringen", "Status"],
        statuses: ["Gereed", "Gedeeltelijk", "Hiaat"],
        docsTitle: "Documentenset",
        documents: ["Technisch dossier", "EU-verklaring", "Etiket", "Zendingsverklaring"],
        substancesTitle: "Stof- en gehalteverklaringen",
        substances: ["Zware metalen", "PFAS-test", "REACH / SVHC", "Gerecycled gehalte"],
        substancesHint: "Componenten met gekoppeld bewijs",
        eprTitle: "EPR-registraties · landen",
        eprStatuses: ["Concept", "Ingediend", "Aanvaard", "Hiaat"],
      },
      eudr: {
        aria: "Voorbeeld van het Arvenza EUDR-zorgvuldigheidsdashboard",
        product: "EUDR-zorgvuldigheid",
        navSection: "WERKOMGEVING",
        locale: "nl-NL",
        nav: [
          "Overzicht",
          "Productielocaties",
          "Leveranciers",
          "Lots en zendingen",
          "Risicobeoordeling",
          "DDS-concepten",
          "Audittrail",
        ],
        title: "EUDR-zorgvuldigheid",
        subtitle: "Verordening (EU) 2023/1115 · Peildatum 31.12.2020",
        period: "Alle grondstoffen",
        footerTitle: "Toepassingsdatum",
        footerHint: "Voor grote marktdeelnemers",
        kpis: ["Productielocaties", "Leveranciers", "Lots", "DDS-concepten"],
        kpiHints: ["7 zonder geometrie", "Actief in portaal", "Massabalans sluit", "Klaar voor review"],
        mapTitle: "Productielocaties en geolocatie",
        legend: ["Bosbedekking 2020", "Geverifieerde polygoon", "Screeningsmelding"],
        plotTitle: "Perceel P-0412 · 3,8 ha",
        plotLine1: "JRC GFC2020: controle nodig",
        plotLine2: "Whisp-indicator: in review",
        riskTitle: "Risicocriteria",
        criteria: [
          "Landenbenchmark",
          "Ontbossingsindicator",
          "Documentconsistentie",
          "Ketencomplexiteit",
          "Bewijs van legaliteit",
          "Vermengingsrisico",
        ],
        levels: ["Laag", "Laag", "Controle", "OK", "OK", "Standaard"],
        commodityTitle: "Grondstoffen in scope",
        commodities: ["Cacao", "Koffie", "Oliepalm", "Rubber", "Soja", "Hout", "Rundvee"],
        flowTitle: "Massabalans · Lot L-2318",
        flow: ["Ontvangst", "Productie", "Zending"],
      },
      dpp: {
        aria: "Voorbeeld van het Arvenza Digital Product Passport-dashboard",
        product: "Digitaal productpaspoort",
        navSection: "WERKOMGEVING",
        locale: "nl-NL",
        nav: [
          "Overzicht",
          "Paspoorten",
          "Batterijdomein",
          "Sectortemplates",
          "Leveranciersverzoeken",
          "Goedkeuringen",
          "API en toegang",
        ],
        title: "Paspoortoverzicht",
        subtitle: "Batterijverordening 2023/1542 · ESPR 2024/1781",
        period: "Alle productfamilies",
        footerTitle: "Gepubliceerde paspoorten",
        footerHint: "Toegankelijk via QR",
        kpis: ["Gepubliceerd", "Wacht op akkoord", "Data nodig", "Verzoeken"],
        kpiHints: ["+64 deze maand", "Vier-ogenprincipe", "Verplichte velden open", "9 bewijsstukken verlopen"],
        passportTitle: "Batterijpaspoort · LFP 48V",
        publicPage: "Openbare paspoortpagina",
        fields: ["Chemie", "Nominale capaciteit", "Koolstofvoetafdruk", "Gezondheidsstatus", "Gerecycled gehalte"],
        access: ["Openbaar", "Rechtm. belang", "Autoriteit", "Intern"],
        queueTitle: "Prioriteiten",
        queueAction: "Alles",
        queue: [
          "Industriële batterij|BAT-IND-2207 · >2 kWh",
          "EV-module|BAT-EV-0918",
          "LMT-batterijpakket|BAT-LMT-0331",
          "Textielproductfamilie|TXT-0144 · ESPR",
          "Staalprofiel|MTL-0087 · ESPR",
        ],
        queueStatuses: ["Data nodig", "In review", "Goedgekeurd", "Bewijs verloopt", "Gepubliceerd"],
        stagesTitle: "Levenscyclus paspoort",
        stagesAction: "Momentopname per versie",
        stages: ["Concept", "In review", "Goedgekeurd", "Gepubliceerd"],
        templatesTitle: "Sectortemplates",
        templates: ["Batterijen", "Textiel", "Metalen", "Elektronica", "Bouw", "Cement", "Meubels", "Banden"],
      },
    },
    portfolio: {
      products: {
        "cbam-calculation-engine": {
          title: "Arvenza CBAM Calculation Engine",
          summary:
            "Beheert CBAM-ingebedde emissies—van leveranciersverklaring tot certificaatverplichting—in één controleerbare engine op basis van regelgeving",
          screenshotAlt:
            "Arvenza CBAM Calculation Engine-dashboard met leveranciersverklaringen, een grafiek van ingebedde emissies en de certificaatverplichting",
          heroText:
            "Arvenza CBAM Calculation Engine brengt importeurs en hun leveranciers samen in dezelfde werkomgeving. Leveranciers voeren installatie-, proces-, precursor-, schroot- en energiedata met bewijs in via een stapsgewijze wizard; de engine berekent directe, indirecte en totale specifieke ingebedde emissies en toont de correctie voor gratis toewijzing, de betaalde koolstofprijs en de certificaatverplichting afzonderlijk. Elk resultaat wordt bewaard met een momentopname en hash van de gebruikte referentiedata; de officiële aangifte gebeurt in het EU CBAM-register",
          solves: [
            "CBAM-data komt van leveranciers binnen via e-mail en spreadsheets; welke waarde bij welke installatie, welk bewijs en welke revisie hoort, raakt zoek",
            "Als precursoren, elektriciteitsverbruik en netfactoren inconsistent worden verwerkt, is het resultaat voor ingebedde emissies niet meer te verdedigen",
            "Als standaardwaarden, gratis toewijzing en koolstofprijsaftrek in losse spreadsheets staan, blijft de certificaatverplichting onvoorspelbaar",
          ],
          capabilities: [
            {
              title: "Koper- en leveranciersportalen",
              description:
                "In een multi-tenant opzet nodigen kopers hun leveranciers uit; elke leverancier ziet alleen de eigen installaties en verklaringen",
            },
            {
              title: "Stapsgewijze leverancierswizard",
              description:
                "Volledige verklaringen via de stappen proces, precursoren, schroot, bewijs, berekening en indiening",
            },
            {
              title: "Directe, indirecte en totale SEE",
              description:
                "Directe emissies worden per proces berekend; indirecte emissies op basis van verbruikte MWh en de emissiefactor van het net",
            },
            {
              title: "Rekenmethoden voor precursoren",
              description:
                "Werkelijke data, alleen elektriciteit, Bijlage IV-standaardwaarde of eigen berekening wordt per precursor gekozen en vastgelegd",
            },
            {
              title: "Gratis toewijzing en koolstofprijs",
              description:
                "De correctie voor gratis toewijzing en de in het land van oorsprong betaalde koolstofprijs worden in aparte, herleidbare engines berekend",
            },
            {
              title: "Certificaatverplichting",
              description:
                "De certificaatverplichting en de aanhoudingsvereiste worden afgeleid uit ingebedde emissies en correcties",
            },
            {
              title: "Voorbereiding jaarlijkse aangifte",
              description:
                "Een concept van de jaarlijkse aangifte in secties A–I wordt voorbereid voor overdracht naar het EU CBAM-register",
            },
            {
              title: "Referentiedata herleidbaar tot de wet",
              description:
                "Standaardwaarden en regels zijn gekoppeld aan de relevante uitvoeringshandelingen; elk resultaat wordt bewaard met momentopname en hash",
            },
          ],
          howItWorks: [
            {
              title: "Nodig uw leveranciers uit",
              description: "Bepaal de scope van producten, GN-codes en installaties en nodig uw leveranciers uit in het portaal",
            },
            {
              title: "Verzamel verklaringen met bewijs",
              description:
                "Leveranciers voeren via de wizard proces-, precursor-, schroot- en energiedata in, voegen bewijs toe en dienen in",
            },
            {
              title: "Beoordeel en keur goed",
              description:
                "Beoordeel verklaringen, vraag revisies, keur goed en maak definitief; elke stap komt in de audittrail",
            },
            {
              title: "Bereken de verplichting",
              description:
                "Bereken ingebedde emissies, gratis toewijzing, koolstofprijsaftrek en de certificaatverplichting en bereid de jaarlijkse aangifte voor",
            },
          ],
          whoItsFor: [
            "EU-importeurs van ijzer en staal, aluminium, cement, kunstmest, waterstof en elektriciteit",
            "Producenten buiten de EU van wie kopers CBAM-data vragen",
            "Duurzaamheids- en complianceteams die de methodiek voor ingebedde emissies beheren",
            "Finance- en inkoopteams die certificaatkosten moeten voorspellen",
            "Indirecte douanevertegenwoordigers die CBAM-aangifteverantwoordelijkheid dragen",
          ],
          outputs: [
            "Verifieerbare dossiers van ingebedde emissies per installatie en proces",
            "Definitieve leveranciersverklaringen gekoppeld aan bewijs",
            "Certificaatverplichting en kostenprognose",
            "Concept jaarlijkse aangifte in secties A–I",
            "Een volledige audittrail met momentopnames van referentiedata",
          ],
          detailPrimaryCta: "Demo plannen",
        },
        "packaging-compliance-tool": {
          title: "Arvenza PPWR- en Verpakkingscomplianceplatform",
          summary:
            "Beheert leveranciersverklaringen, stofbeperkingen, het technisch dossier en de EU-conformiteitsverklaring per verpakkingsconfiguratie in één werkomgeving met revisiebeheer",
          screenshotAlt:
            "Dashboard van het Arvenza PPWR- en Verpakkingscomplianceplatform met gereedheid van verpakkingssets, de documentenset en EPR-registraties",
          heroText:
            "Arvenza PPWR bouwt het compliancebewijs dat Verordening (EU) 2025/40 vraagt rond de verpakkingsconfiguratie: één technisch dossier dekt alle producten met dezelfde verpakking. Per component worden gerecycled gehalte, zware metalen, REACH/SVHC en PFAS-testresultaten met bewijs bij de leverancier opgevraagd. Het platform classificeert de gereedheid als Gereed, Gedeeltelijk of Hiaat en stelt het technisch dossier, de EU-conformiteitsverklaring, het etiket en de zendingsverklaring op in Word en PDF, tweetalig en met revisienummer",
          solves: [
            "Als verpakkingscompliance per SKU wordt gevolgd, wordt voor dezelfde verpakking telkens opnieuw hetzelfde bewijs verzameld",
            "Als verklaringen over zware metalen, PFAS en SVHC van componentleveranciers verspreid blijven, is naleving van artikel 5 niet aan te tonen",
            "Als het technisch dossier en de EU-conformiteitsverklaring handmatig worden opgesteld, gaat de samenhang tussen revisies en klantverzoeken verloren",
          ],
          capabilities: [
            {
              title: "Compliancemodel per configuratie",
              description:
                "De verpakkingsset (BOM) is het compliance-object; één technisch dossier dekt alle producten die die set gebruiken",
            },
            {
              title: "Leveranciersverklaringen per component",
              description:
                "Percentage gerecycled gehalte, zware metalen, REACH/SVHC en PFAS-testresultaten worden met bewijsbestanden verzameld",
            },
            {
              title: "Stofcontroles volgens artikel 5",
              description: "Grenswaarden voor zware metalen, PFAS en zorgwekkende stoffen worden op componentniveau gevolgd",
            },
            {
              title: "Documenten volgens Bijlage VII Module A",
              description:
                "Technisch dossier, EU-conformiteitsverklaring, etiket en zendingsverklaring worden in Word en PDF opgesteld, in twee talen",
            },
            {
              title: "Revisiebeheer",
              description:
                "R00, R01 en latere revisies worden bewaard met de reden van wijziging; eerdere versies blijven altijd beschikbaar",
            },
            {
              title: "Classificatie van gereedheid",
              description:
                "17 validatieregels classificeren elke set als Gereed, Gedeeltelijk of Hiaat en tonen precies welk bewijs ontbreekt",
            },
            {
              title: "EPR-registraties per land",
              description:
                "Registraties voor uitgebreide producentenverantwoordelijkheid worden per land gevolgd met de status Concept, Ingediend, Aanvaard of Hiaat",
            },
            {
              title: "Excel-import en flexibele installatie",
              description:
                "Bestaande verpakkingslijsten komen binnen via Excel; het platform draait via web, desktop of Docker, on-premise of in de cloud",
            },
          ],
          howItWorks: [
            {
              title: "Definieer verpakkingssets",
              description: "Importeer componenten, materialen en de producten per set uit Excel, of maak ze direct aan",
            },
            {
              title: "Verzamel leveranciersverklaringen",
              description: "Vraag per component gehalte- en stofverklaringen met bewijs op en koppel ze",
            },
            {
              title: "Pas de regels toe",
              description: "Classificeer elke set met 17 validatieregels en wijs open hiaten toe aan de eigenaar",
            },
            {
              title: "Stel de documentenset op",
              description:
                "Stel het technisch dossier, de EU-conformiteitsverklaring, het etiket en de zendingsverklaring op met revisienummer",
            },
          ],
          whoItsFor: [
            "Producenten en exporteurs die verpakte producten op de EU-markt brengen",
            "Producenten van verpakkingen en verpakkingscomponenten",
            "Teams voor kwaliteit, productcompliance en regulatory affairs",
            "Inkoopteams die verpakkingsleveranciers aansturen",
            "Teams die EPR-verplichtingen per land opvolgen",
          ],
          outputs: [
            "Een actueel technisch dossier per verpakkingsset",
            "Een tweetalige EU-conformiteitsverklaring in Word en PDF",
            "Componentverklaringen gekoppeld aan bewijs",
            "Klantspecifieke documentarchieven (ZIP)",
            "EPR-status per land in één oogopslag",
          ],
          detailPrimaryCta: "Demo plannen",
        },
        "eudr-due-diligence-traceability": {
          pill: "EUDR",
          title: "Arvenza EUDR-platform voor Zorgvuldigheid en Traceerbaarheid",
          summary:
            "Beheert EUDR-zorgvuldigheid—van geolocatie van productielocaties tot lots en zendingen—met massabalans, screeningsindicatoren en een audittrail met hashketen",
          screenshotAlt:
            "Arvenza EUDR-dashboard met een kaart van productielocaties, risicocriteria en massabalans",
          heroText:
            "Arvenza EUDR bouwt de traceerbaarheid die Verordening (EU) 2023/1115 vraagt op de werkelijke stroom in de fabriek: goederenontvangst, voorraad, productie, lot en zending zijn via massabalans verbonden. Productielocaties worden vastgelegd als punten, polygonen of multipolygonen; JRC GFC2020- en Whisp-screeningsindicatoren, landenbenchmarking volgens (EU) 2025/1093 en zes risicocriteria bieden uw beoordelingsteam beslissingsondersteuning. Het eindoordeel blijft altijd bij uw team; DDS-concepten volgens Bijlage II/III, GeoJSON en het bewijsarchief worden voorbereid voor overdracht naar TRACES",
          solves: [
            "Geolocatiedata komt van leveranciers in verschillende formaten binnen; ontbrekende of ongeldige polygonen vallen pas op bij de aangifte",
            "Als lots niet met massabalans worden gevolgd van ontvangst tot zending, is niet aan te tonen welke zending op welk perceel rust",
            "Als risicobeoordelingen en bewijsbestanden verspreid blijven, kunnen verzoeken van bevoegde autoriteiten niet snel en consistent worden beantwoord",
          ],
          capabilities: [
            {
              title: "Fabrieksketen en massabalans",
              description:
                "Goederenontvangst, voorraad, productie, lot en zending zijn via massabalans verbonden; elke zending is herleidbaar tot de bron",
            },
            {
              title: "Punten, polygonen en multipolygonen",
              description:
                "Productielocaties worden volgens de 4-hectareregel als punt of polygoon vastgelegd en geometriefouten worden gemarkeerd",
            },
            {
              title: "Screeningsindicatoren",
              description:
                "JRC GFC2020 v4- en Whisp-indicatoren tegen de peildatum 31 december 2020 geven signalen voor review—nooit een automatisch oordeel",
            },
            {
              title: "Landenbenchmarking en risicocriteria",
              description:
                "Landenclassificatie volgens (EU) 2025/1093 en zes risicocriteria worden bij elke beoordeling met onderbouwing vastgelegd",
            },
            {
              title: "Leveranciersportaal",
              description: "Leveranciers tekenen hun productielocaties op de kaart en uploaden verklaringen en documenten direct",
            },
            {
              title: "Geversioneerde, gescande documenten",
              description: "Elk document krijgt een versie en wordt op virussen gescand; geldigheidsdata worden gevolgd",
            },
            {
              title: "DDS-concepten en bewijsarchief",
              description: "DDS-concepten volgens Bijlage II/III, een verklaringspakket, GeoJSON en een bewijsarchief worden voorbereid",
            },
            {
              title: "Audittrail met hashketen",
              description:
                "Elke handeling wordt in een manipulatiebestendige keten bewaard; tien gedefinieerde rollen houden bevoegdheden gescheiden",
            },
          ],
          howItWorks: [
            {
              title: "Bepaal scope en leveranciers",
              description: "Bepaal de scope op basis van de zeven grondstoffen en hun GN 2026-codes en nodig leveranciers uit",
            },
            {
              title: "Verzamel productielocaties",
              description: "Ontvang punten en polygonen van leveranciers, samen met bewijs van legaliteit en herkomst",
            },
            {
              title: "Screen en beoordeel",
              description:
                "Beoordeel screeningsindicatoren, landenbenchmarking en de zes risicocriteria en leg uw onderbouwing vast",
            },
            {
              title: "Koppel lots, bereid de verklaring voor",
              description: "Koppel lots via massabalans aan zendingen en bereid het DDS-concept en het bewijsarchief voor",
            },
          ],
          whoItsFor: [
            "Bedrijven die cacao, koffie, oliepalm, rubber, soja, hout of rundveeproducten op de EU-markt brengen",
            "Producenten en fabrieken die deze grondstoffen verwerken",
            "Importeurs, exporteurs en handelaren",
            "Inkoop- en supply-chainteams die leveranciersbewijs beheren",
            "Complianceteams die het zorgvuldigheidssysteem aansturen",
          ],
          outputs: [
            "Geverifieerde geolocatiedossiers op perceelniveau",
            "Traceerbaarheid van lots en zendingen met sluitende massabalans",
            "Risicobeoordelingen met vastgelegde onderbouwing",
            "DDS-concepten volgens Bijlage II/III en GeoJSON",
            "Een bewijsarchief klaar voor verzoeken van bevoegde autoriteiten",
          ],
          detailPrimaryCta: "Demo plannen",
        },
        "digital-product-passport-platform": {
          title: "Arvenza Platform voor Digitale Productpaspoorten",
          summary:
            "Stelt digitale productpaspoorten op voor de Batterijverordening en ESPR met toegangsklassen, vier-ogengoedkeuring en versiemomentopnames, en publiceert ze via QR",
          screenshotAlt:
            "Arvenza-dashboard voor digitale productpaspoorten met een batterijpaspoort met QR-code, de levenscyclus en sectortemplates",
          heroText:
            "Arvenza DPP werkt in twee domeinen. Het batterijdomein beheert koolstofvoetafdruk (artikel 7), gerecycled gehalte (artikel 8), QR-toegang (artikel 13) en de dataset van Bijlage XIII onder Verordening (EU) 2023/1542, en onderscheidt via scopecontroles EV- en LMT-batterijen en industriële batterijen boven 2 kWh. Het DPP-domein biedt ESPR-templates (EU) 2024/1781 voor textiel, metalen, elektronica, bouw, cement, meubels, banden, verf en verpakkingen. Elk veld krijgt een toegangsklasse; paspoorten worden gepubliceerd na vier-ogengoedkeuring en elke versie wordt als momentopname bewaard",
          solves: [
            "Paspoortdata is verspreid over PLM, ERP, leveranciersbestanden en spreadsheets; wie welk veld mag zien, blijft ongedefinieerd",
            "Als velden zoals koolstofvoetafdruk en gerecycled gehalte niet aan leveranciersbewijs zijn gekoppeld, is gepubliceerde informatie niet te verdedigen",
            "Als een product verandert, weet niemand welk paspoort moet worden bijgewerkt; gepubliceerde versies en interne dossiers lopen uiteen",
          ],
          capabilities: [
            {
              title: "Batterijdomein",
              description:
                "Koolstofvoetafdruk (artikel 7), gerecycled gehalte (artikel 8), QR (artikel 13) en velden uit Bijlage XIII in één datamodel",
            },
            {
              title: "ESPR-sectortemplates",
              description:
                "Kant-en-klare veldsets voor textiel, metalen, elektronica, bouw, cement, meubels, banden, verf en verpakkingen",
            },
            {
              title: "Toegangsklassen per veld",
              description: "Elk veld wordt geclassificeerd als Openbaar, Rechtmatig belang, Autoriteit of Intern",
            },
            {
              title: "Vier-ogengoedkeuring en levenscyclus",
              description:
                "De statussen Concept, In review, Goedgekeurd, Gepubliceerd, Vervangen en Ingetrokken volgen goedkeuringsregels",
            },
            {
              title: "Momentopnames en wijzigingsimpact",
              description:
                "Elke publicatie wordt als momentopname bewaard; wanneer brondata verandert, worden geraakte paspoorten gemarkeerd",
            },
            {
              title: "Openbare pagina met QR",
              description: "Een gepubliceerd paspoort opent via QR op een openbare pagina, gefilterd op toegangsklasse",
            },
            {
              title: "Leveranciersportaal en bulkimport",
              description: "Leveranciers uploaden data en bewijs; CSV- en Excel-bestanden worden met veldmapping in bulk geïmporteerd",
            },
            {
              title: "Publieke API en beveiliging",
              description: "Integratie via API-sleutels, een auditlog, tweestapsverificatie en multi-tenant isolatie",
            },
          ],
          howItWorks: [
            {
              title: "Bepaal uw productfamilies",
              description: "Kies de batterijscope en ESPR-templates en definieer uw productfamilies en modellen",
            },
            {
              title: "Verzamel data en bewijs",
              description: "Importeer velden via CSV of Excel en vraag ontbrekende gegevens op via het leveranciersportaal",
            },
            {
              title: "Beheer toegang en goedkeuring",
              description: "Stel per veld de toegangsklasse in en leid paspoorten door de vier-ogengoedkeuring",
            },
            {
              title: "Publiceer en houd actueel",
              description: "Publiceer het paspoort via QR en houd versies actueel met signalen voor wijzigingsimpact",
            },
          ],
          whoItsFor: [
            "Producenten en importeurs van EV-, LMT- en industriële batterijen",
            "Producenten van textiel, metalen, elektronica en bouwproducten binnen ESPR",
            "Teams voor productcompliance en regulatory affairs",
            "Supply-chainteams die productdata van leveranciers beheren",
            "IT-teams die paspoortdata aan hun eigen systemen koppelen",
          ],
          outputs: [
            "Publicatieklare digitale productpaspoorten, toegankelijk via QR",
            "Een dataset met toegangsbeheer per veld",
            "Een volledige audittrail met goedkeurings- en versiegeschiedenis",
            "Een actuele paspoortportefeuille met signalen voor wijzigingsimpact",
            "Paspoortdata via API gekoppeld aan uw eigen systemen",
          ],
          detailPrimaryCta: "Demo plannen",
        },
      },
    },
  },
};
