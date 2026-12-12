import type { JsonObject } from "@/lib/merge-messages";

export const nlSoftwareExpansionPatch: JsonObject = {
  home: {
    software: {
      title: "Gespecialiseerde platforms, gebouwd voor regelgeving en normen",
      description:
        "Van CBAM-ingebedde emissies tot PPWR-verpakkingscompliance, van EUDR-zorgvuldigheid tot digitale productpaspoorten, van agrarische klimaatprogramma's tot campusduurzaamheid en waterefficiëntie—Arvenza brengt de data, het bewijs en het goedkeuringsspoor die elke verordening en norm vraagt samen in één werkomgeving",
    },
  },
  softwarePage: {
    meta: {
      description:
        "Arvenza-software voor CBAM, PPWR, EUDR, digitale productpaspoorten, agrarische klimaatprogramma's, campusduurzaamheid en waterefficiëntie: berekeningen op basis van regelgeving, leveranciersbewijs, goedkeuringsworkflows en controleerbare dossiers",
    },
    hero: {
      description:
        "Arvenza beheert CBAM-ingebedde emissies, PPWR-verpakkingscompliance, EUDR-zorgvuldigheid, digitale productpaspoorten, agrarische klimaatprogramma's, campusduurzaamheid en waterefficiëntie met regels die herleidbaar zijn tot de wettekst, leveranciersbewijs en een ononderbroken audittrail",
    },
    flagship: {
      description:
      "Elk Arvenza-product is ontworpen rond de werkelijke workflow van één verordening of norm. Het bepaalt welke data van wie en met welk bewijs wordt verzameld, op welk artikel elke regel rust en wiens goedkeuring een dossier definitief maakt",
      products: {
        "cbam-atlas": {
          regulation: "CBAM · Standaardwaarden",
          tagline: "De ingebedde emissies van uw hele importportefeuille worden binnen enkele seconden berekend, van één zending tot duizenden regels",
          description:
            "CBAM Atlas koppelt de zendingsdata van de importeur aan EU-standaardwaarden en benchmarks. Elke waarde wordt opgezocht op land, GN-code, productieroute en jaar; Methode A en Methode B worden afzonderlijk toegepast en de periodebanden 2026–2027 en 2028–2030 worden automatisch gekozen. Enkelvoudige berekeningen leveren direct resultaat, terwijl bulkuploads in CSV eerst worden voorvertoond en gevalideerd voordat ze worden opgeslagen",
          highlights: [
            "Standaardwaarden voor 570+ GN-codes",
            "Opzoeking op land · GN-code · route · jaar",
            "Berekening met Methode A en Methode B",
            "Periodebanden 2026–2027 en 2028–2030",
            "Bulkberekening via CSV met voorvertoning en validatie",
            "Berekeningshistorie per organisatie",
          ],
          stats: [
            { value: "570+", label: "GN-codes gedekt" },
            { value: "A / B", label: "Berekeningsmethoden" },
            { value: "2026–2030", label: "Periodebanden" },
          ],
        },
        "agri-climate-platform": {
          regulation: "Landsector · Agri-klimaat",
          tagline: "Een traceerbare landsectorinventaris en financieringsgereedheid worden in één dossier beheerd, van veld tot portefeuille",
          description:
            "Agri-Climate Platform brengt leveranciersdata, perceelgrenzen en landbeheereenheden (LMU's) van agrifoodbedrijven en waardeketens samen in één dossier. De landsectorinventaris berekent emissies en verwijderingen afzonderlijk, de financieringsgereedheid toont wat een programma nog mist en creditallocatie verloopt met een controle op dubbeltelling",
          highlights: [
            "Data van boeren en leveranciers verzamelen",
            "Traceerbaarheid per perceelgrens en LMU",
            "Landsectorinventaris van emissies en verwijderingen",
            "Beoordeling van financieringsgereedheid",
            "Toewijzing van credits met controle op dubbeltelling",
            "Bewijs en berekeningshistorie per tenant gescheiden",
          ],
          stats: [
            { value: "LMU", label: "Per landbeheereenheid" },
            { value: "tCO₂e", label: "Emissies en verwijderingen apart" },
            { value: "0", label: "Dubbel getelde credits" },
          ],
        },
        lumen: {
          regulation: "ISO 14064-1 · ISO 14046 · THE Impact",
          tagline: "De koolstof-, water-, SDG-bewijs- en kwaliteitsrapportage van een universiteit worden op één platform beheerd",
          description:
            "Lumen is een duurzaamheids- en kwaliteitsplatform voor universiteiten. De maandelijkse koolstofvoetafdruk van campussen en studentenhuisvesting wordt berekend volgens ISO 14064-1 en de watervoetafdruk volgens ISO 14046; afvalwaterparameters worden getoetst aan wettelijke lozingsgrenzen. Activiteiten worden per SDG en subdoel verzameld als bewijs voor de THE Impact Rankings, indicatoren van het strategisch plan worden gevolgd en het institutionele zelfevaluatierapport (KİDR) wordt opgesteld op basis van bijdragen van eenheden",
          highlights: [
            "Maandelijkse ISO 14064-1-koolstofvoetafdrukberekening voor campussen en huisvesting",
            "ISO 14046-watervoetafdruk en toetsing van afvalwater",
            "THE Impact-bewijspool per SDG en subdoel",
            "Opvolging van indicatoren uit het strategisch plan",
            "Vertrouwelijke bijdragen van eenheden voor het zelfevaluatierapport",
            "Rolgebaseerde toegang; periodieke rapporten in Excel en PDF",
          ],
          stats: [
            { value: "17", label: "SDG-bewijsgebieden" },
            { value: "Maandelijks", label: "Koolstof- en watervoetafdrukberekening" },
            { value: "Excel + PDF", label: "Periodieke rapporten" },
          ],
        },
        aquatrack: {
          regulation: "Waterefficiëntie",
          badge: "Alleen voor Turkije",
          tagline: "Waterefficiëntiecompliance voor uw vestigingen wordt van meter tot certificaat in één centrum beheerd",
          description:
            "Aquatrack is het compliancecentrum voor waterefficiëntie van industriële vestigingen in Turkije. Verplichtingen worden op basis van de NACE-code voorvertoond; een hiërarchie van hoofd- en submeters volgt het maandverbruik, het specifieke verbruik (m³/t) en afwijkingen. Het 5-stappensysteem wordt met bewijs gevolgd en per vestiging wordt een gereedheidsscore berekend voor de certificaatniveaus Blauw, Groen en Turkoois. Via een agentschapsportaal zien adviesbureaus hun volledige klantenportefeuille op één scherm",
          highlights: [
            "Voorvertoning van verplichtingen op NACE-code",
            "Hoofd- en submeterhiërarchie met bronverdeling",
            "Specifiek verbruik (m³/t) en meldingen bij afwijkingen",
            "5-stappensysteem gevolgd met bewijs",
            "Gereedheidsscore voor Blauw, Groen en Turkoois",
            "Agentschapsportaal voor adviseurs met meerdere klanten",
          ],
          stats: [
            { value: "5", label: "Stappen in het compliancesysteem" },
            { value: "3", label: "Certificaatniveaus" },
            { value: "m³/t", label: "Indicator specifiek verbruik" },
          ],
        },
      },
    },
    moreModules: {
      description:
        "Modules met dezelfde datadiscipline als de kernplatforms: voor inzicht in importportefeuilles, leveranciersdata en ESG-bewijs",
    },
    mocks: {
      atlas: {
        aria: "Voorbeeld van het Arvenza CBAM Atlas-dashboard",
        product: "CBAM Atlas",
        navSection: "WERKOMGEVING",
        locale: "nl-NL",
        nav: ["Overzicht", "Enkele berekening", "Bulkberekening", "Berekeningshistorie", "Referentiedata", "GN-dekking", "Instellingen"],
        title: "Atlas-overzicht",
        subtitle: "Standaardwaarden · Periode 2026–2027",
        period: "2026 · K1",
        footerTitle: "GN-codedekking",
        footerHint: "Tabel met standaardwaarden",
        kpis: ["Berekeningen", "Bulktaken", "Gevalideerde regels", "Ingebedde emissies"],
        kpiValues: ["1.284", "36", "18.420", "12,6k"],
        kpiUnits: ["", "", "", "tCO₂e"],
        kpiHints: ["+214 deze maand", "3 taken in voorvertoning", "Uit CSV-uploads", "Met standaardwaarden"],
        chartTitle: "Ingebedde emissies per sector",
        chartAction: "ktCO₂e",
        chartLegend: ["Ingebedde emissies"],
        chartLabels: ["IJzer en staal", "Aluminium", "Cement", "Kunstmest", "Waterstof", "Elektriciteit"],
        listTitle: "Recente bulktaken",
        listAction: "Alles",
        list: [
          "import_2026_K1.csv|4.120 regels · Methode A",
          "staal_aanvoer.csv|1.860 regels · wordt gevalideerd",
          "aluminium_maart.csv|640 regels · 12 routecodes ontbreken",
          "kunstmest_zendingen.csv|312 regels · Methode B",
        ],
        listStatuses: ["Voltooid", "Voorvertoning", "Veld ontbreekt", "Opgeslagen"],
        progressTitle: "Dekking per methode en periode",
        progressAction: "",
        progress: ["Match standaardwaarde", "Methode A", "Methode B", "Band 2026–2027", "Band 2028–2030"],
        tilesTitle: "Opzoeksleutel",
        tiles: ["Land|TR", "GN-code|7208 51", "Route|BF-BOF", "Jaar|2026", "Methode|A", "Waarde|1,94 tCO₂e/t"],
      },
      agri: {
        aria: "Voorbeeld van het Arvenza Agri-Climate Platform-dashboard",
        product: "Agri-Climate Platform",
        navSection: "WERKOMGEVING",
        locale: "nl-NL",
        nav: ["Overzicht", "Leveranciers", "Percelen en LMU's", "Landinventaris", "Financieringsgereedheid", "Toewijzing credits", "Bewijsarchief"],
        title: "Agri-klimaatoverzicht",
        subtitle: "Landsectorinventaris · Seizoen 2026",
        period: "Seizoen 2026",
        footerTitle: "Financieringsgereedheid",
        footerHint: "Programmacriteria",
        kpis: ["Leveranciers", "Percelen", "Netto-emissies", "Gereedheid"],
        kpiValues: ["342", "1.906", "8,4k", "72"],
        kpiUnits: ["", "", "tCO₂e", "%"],
        kpiHints: ["+28 dit seizoen", "Gekoppeld aan LMU's", "Na aftrek verwijderingen", "+9 punten"],
        chartTitle: "Emissies en verwijderingen",
        chartAction: "ktCO₂e",
        chartLegend: ["Verwijderingen", "Emissies"],
        chartLabels: ["2021", "2022", "2023", "2024", "2025", "2026"],
        listTitle: "Perceelverificatie",
        listAction: "Alles",
        list: [
          "Perceel KY-118|Tarwe · 42,6 ha · LMU-07",
          "Perceel AD-204|Hazelnoot · 18,2 ha · LMU-12",
          "Perceel KN-031|Maïs · 63,0 ha · grens ontbreekt",
          "Perceel SU-077|Katoen · 27,4 ha · LMU-03",
        ],
        listStatuses: ["Geverifieerd", "In review", "Data ontbreekt", "Geverifieerd"],
        progressTitle: "Criteria financieringsgereedheid",
        progressAction: "",
        progress: ["Leveranciersdata", "Perceelgrenzen", "Inventarisberekening", "Bewijsdekking", "Toewijzing credits"],
        tilesTitle: "Controle op dubbeltelling",
        tiles: ["Toegewezen|5.240 t", "Gereserveerd|1.180 t", "Overlap|0", "Programma's|3", "LMU's|48", "Seizoen|2026"],
      },
      lumen: {
        aria: "Voorbeeld van het Arvenza Lumen-campusdashboard",
        product: "Lumen",
        navSection: "WERKOMGEVING",
        locale: "nl-NL",
        nav: ["Overzicht", "Koolstofvoetafdruk", "Watervoetafdruk", "SDG-activiteiten", "Strategisch plan", "Zelfevaluatie", "Rapporten"],
        title: "Campusduurzaamheidsdashboard",
        subtitle: "ISO 14064-1 · ISO 14046 · 2026",
        period: "2026 · Maandelijks",
        footerTitle: "Strategisch plan",
        footerHint: "Realisatie indicatoren",
        kpis: ["Koolstofvoetafdruk", "Watervoetafdruk", "SDG-bewijs", "Planindicatoren"],
        kpiValues: ["4.812", "186,4k", "214", "68"],
        kpiUnits: ["tCO₂e", "m³", "", "%"],
        kpiHints: ["−6% t.o.v. vorig jaar", "Campussen en huisvesting", "+38 deze periode", "42 indicatoren gevolgd"],
        chartTitle: "Emissies per categorie · ISO 14064-1",
        chartAction: "2026",
        chartCenter: "4.812",
        chartLabels: ["Categorie 1 · Direct", "Categorie 2 · Energie", "Categorie 3 · Vervoer", "Categorie 4 · Goederen en diensten"],
        listTitle: "SDG-bewijs",
        listAction: "THE Impact",
        list: [
          "SDG 6 · Schoon water|38 activiteiten · 4 subdoelen",
          "SDG 7 · Schone energie|26 activiteiten",
          "SDG 13 · Klimaatactie|19 activiteiten · bewijs ontbreekt",
          "SDG 4 · Kwaliteitsonderwijs|61 activiteiten",
        ],
        listStatuses: ["Gereed", "In review", "Bewijs mist", "Gereed"],
        progressTitle: "Zelfevaluatierapport",
        progressAction: "Bijdragen eenheden",
        progress: ["Leiderschap en bestuur", "Onderwijs", "Onderzoek en ontwikkeling", "Maatschappelijke bijdrage", "Institutionele samenvatting"],
        tilesTitle: "Afvalwater · lozingsgrenzen",
        tiles: ["CZV|96 / 120 mg/L", "BZV|31 / 45 mg/L", "Zwevende stof|38 / 45 mg/L", "Lozingsaandeel|80%", "Meting|Maandelijks", "Status|Binnen grens"],
      },
      aquatrack: {
        aria: "Voorbeeld van het Aquatrack-dashboard voor waterefficiëntie",
        product: "Aquatrack",
        navSection: "WERKOMGEVING",
        locale: "nl-NL",
        nav: ["Overzicht", "Vestigingen", "Waterdata", "5-stappensysteem", "Documenten", "Agentschapsportaal", "Instellingen"],
        title: "Overzicht waterefficiëntie",
        subtitle: "12 vestigingen · 2026",
        period: "Laatste 12 maanden",
        footerTitle: "Gereedheidsscore",
        footerHint: "Doel: Blauw certificaat",
        kpis: ["Totaal verbruik", "Specifiek verbruik", "Besparing", "Gereedheidsscore"],
        kpiValues: ["118,4k", "3,8", "12", "78"],
        kpiUnits: ["m³", "m³/t", "%", "/100"],
        kpiHints: ["Laatste 12 maanden", "0,4 onder doel", "+3 punten t.o.v. vorig jaar", "4 bewijsstukken ontbreken"],
        chartTitle: "Maandelijks waterverbruik",
        chartAction: "m³",
        chartLegend: ["Verbruik", "Doel"],
        chartLabels: ["Jan", "Feb", "Mrt", "Apr", "Mei", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dec"],
        listTitle: "Vestigingen",
        listAction: "Alles",
        list: [
          "Productielocatie Ankara|NACE 10.51 · 3,4 m³/t",
          "Textiellocatie Bursa|NACE 13.30 · 6,1 m³/t",
          "Chemielocatie Kocaeli|NACE 20.16 · afwijking",
          "Voedingslocatie İzmir|NACE 10.32 · 2,2 m³/t",
        ],
        listStatuses: ["Blauw", "Groen", "In voorbereiding", "Turkoois"],
        progressTitle: "5-stappensysteem",
        progressAction: "Met bewijs",
        progress: ["Teamtoewijzing", "Huidige situatie", "Doelen", "5-jarenplan", "Training en materiaal"],
        tilesTitle: "Waterbronnen",
        tiles: ["Leidingwater|54%", "Grondwater|28%", "Teruggewonnen|14%", "Regenwater|4%", "Hoofdmeters|3", "Submeters|17"],
      },
    },
    portfolio: {
      products: {
        "cbam-atlas": {
          title: "Arvenza CBAM Atlas",
          summary:
            "Enkelvoudige en bulkberekening van CBAM-ingebedde emissies voor importeurs met EU-standaardwaarden: 570+ GN-codes, Methode A en B, periodebanden 2026–2030",
          screenshotAlt:
            "Arvenza CBAM Atlas-dashboard met bulktaken, ingebedde emissies per sector en de opzoeksleutel",
          heroText:
            "Arvenza CBAM Atlas berekent ingebedde emissies uit de zendingsdata van een importeur met EU-standaardwaarden en benchmarks. Elke waarde wordt opgezocht op land, GN-code, productieroute en jaar; de periodeband wordt automatisch gekozen en Methode A en Methode B worden apart toegepast. Eén zending wordt direct berekend; een CSV-bestand met duizenden regels wordt voorvertoond, gevalideerd en opgeslagen in de berekeningshistorie van uw organisatie. Zodra werkelijke leveranciersdata binnenkomt, gaat dezelfde portefeuille door naar Arvenza CBAM Calculation Engine voor een gedetailleerde berekening",
          solves: [
            "Importeurs willen de CBAM-kosten van hun portefeuille zien voordat werkelijke leveranciersdata binnenkomt, maar tabellen met standaardwaarden zijn versnipperd en verschillen per periode",
            "Land, GN-code en route handmatig koppelen over honderden zendingsregels leidt onvermijdelijk tot fouten en inconsistenties",
            "Als niet wordt vastgelegd met welke waardetabel, methode en periode is gerekend, zijn de resultaten later niet te verdedigen",
          ],
          capabilities: [
            {
              title: "Enkelvoudige berekening",
              description: "Voer land, GN-code, route en hoeveelheid in; de ingebedde emissies en de gebruikte standaardwaarde verschijnen direct",
            },
            {
              title: "Bulkberekening via CSV",
              description: "Upload een zendingslijst; regels worden voorvertoond en gevalideerd, en foutloze regels worden in één taak opgeslagen",
            },
            {
              title: "570+ GN-codes",
              description: "Tabellen met standaardwaarden voor ijzer en staal, aluminium, cement, kunstmest, waterstof en elektriciteit op één plek",
            },
            {
              title: "Opzoeking met sleutel",
              description: "Elke waarde wordt gevonden op land · GN-code · route · jaar; regels zonder match worden duidelijk gemarkeerd",
            },
            {
              title: "Methode A en Methode B",
              description: "Beide berekeningsmethoden worden apart toegepast en elk resultaat legt vast welke methode is gebruikt",
            },
            {
              title: "Periodebanden",
              description: "Waarden voor de perioden 2026–2027 en 2028–2030 worden automatisch gekozen op basis van het berekeningsjaar",
            },
            {
              title: "Berekeningshistorie",
              description: "Elke berekening wordt voor uw organisatie bewaard, zodat traceerbaar blijft wie wat wanneer en met welke data berekende",
            },
            {
              title: "Beheer van referentiedata",
              description: "Tabellen met standaardwaarden en benchmarks worden controleerbaar geïmporteerd uit het bronwerkboek",
            },
          ],
          howItWorks: [
            { title: "Voer de data in", description: "Voer één zending in via het formulier of upload de hele lijst als CSV" },
            { title: "Bekijk de voorvertoning", description: "Regels worden gekoppeld aan de waardetabel; een ontbrekende GN-code of route is direct zichtbaar" },
            { title: "Bereken", description: "Ingebedde emissies worden per regel berekend met de juiste periodeband en methode" },
            { title: "Sla op", description: "Resultaten gaan naar de berekeningshistorie en portefeuilletotalen verschijnen op het dashboard" },
          ],
          whoItsFor: [
            "EU-importeurs van CBAM-goederen",
            "Inkoop- en financeteams die snel inzicht in portefeuillekosten nodig hebben",
            "Indirecte douanevertegenwoordigers die veel zendingen voor hun klanten beoordelen",
            "Complianceteams die een eerste beoordeling maken voordat leveranciersdata binnenkomt",
          ],
          outputs: [
            "Ingebedde emissies per regel, met vastgelegde methode en periode",
            "Portefeuilletotalen per sector en GN-code",
            "Bulktaken bewaard met hun validatieresultaten",
            "Een traceerbare berekeningshistorie per organisatie",
          ],
          detailPrimaryCta: "Demo plannen",
        },
        "agri-climate-platform": {
          title: "Arvenza Agri-Climate Platform",
          summary:
            "Leveranciersdata, traceerbaarheid per perceel en LMU, landsectorinventaris, financieringsgereedheid en toewijzing van credits met controle op dubbeltelling voor agrifoodbedrijven en waardeketens",
          screenshotAlt:
            "Arvenza Agri-Climate Platform-dashboard met emissies en verwijderingen, perceelverificatie en criteria voor financieringsgereedheid",
          heroText:
            "Arvenza Agri-Climate Platform beheert de klimaatprogramma's van agrifoodbedrijven en waardeketens in één dossier, van veld tot portefeuille. Data van boeren en leveranciers wordt verzameld en traceerbaarheid wordt opgebouwd via perceelgrenzen en landbeheereenheden (LMU's). De landsectorinventaris berekent emissies en verwijderingen apart; de financieringsgereedheid laat zien wat een programma nog mist, en credits worden toegewezen met een controle op dubbeltelling",
          solves: [
            "Velddata komt van duizenden boeren in verschillende vormen binnen, en het wordt onduidelijk welke waarde bij welk perceel en seizoen hoort",
            "Zonder vastgelegde perceelgrenzen en landbeheereenheden zijn berekeningen van emissies en verwijderingen niet te verdedigen",
            "Wanneer dezelfde verwijdering aan meer dan één programma of afnemer wordt toegewezen, ontstaat een reëel risico op dubbeltelling",
          ],
          capabilities: [
            { title: "Leveranciersdata verzamelen", description: "Gestructureerde data wordt samen met bewijs verzameld bij boeren en leveranciers" },
            { title: "Traceerbaarheid per perceel en LMU", description: "Perceelgrenzen, geografie en landbeheereenheden worden in één dossier gekoppeld" },
            { title: "Landsectorinventaris", description: "Emissies en verwijderingen worden apart berekend en per seizoen en perceel gevolgd" },
            { title: "Financieringsgereedheid", description: "Ontbrekende data en bewijs worden zichtbaar tegen de programmacriteria, en er wordt een gereedheidsscore berekend" },
            { title: "Toewijzing van credits", description: "Verwijderingen worden traceerbaar toegewezen aan programma's en afnemers" },
            { title: "Controle op dubbeltelling", description: "Het systeem blokkeert elke poging om dezelfde verwijdering twee keer toe te wijzen" },
          ],
          howItWorks: [
            { title: "Voeg leveranciers toe", description: "Maak dossiers voor boeren en leveranciers aan en verstuur dataverzoeken" },
            { title: "Breng percelen in kaart", description: "Leg perceelgrenzen en landbeheereenheden vast" },
            { title: "Bereken de inventaris", description: "Bereken emissies en verwijderingen per seizoen en perceel" },
            { title: "Wijs toe", description: "Beoordeel de financieringsgereedheid en wijs credits toe met de controle op dubbeltelling" },
          ],
          whoItsFor: [
            "Agrifoodbedrijven en duurzaamheidsteams in de keten",
            "Coöperaties en opkopers die met boerennetwerken werken",
            "Projectontwikkelaars van agrarische klimaatprogramma's",
            "Financierings- en investeringsteams die programma's beoordelen",
          ],
          outputs: [
            "Traceerbare velddossiers per perceel en LMU",
            "Een landsectorinventaris die emissies en verwijderingen gescheiden houdt",
            "Een score voor financieringsgereedheid tegen de programmacriteria",
            "Toewijzingen van credits die de controle op dubbeltelling hebben doorstaan",
          ],
          detailPrimaryCta: "Demo plannen",
        },
        lumen: {
          title: "Arvenza Lumen",
          summary:
            "Een duurzaamheids- en kwaliteitsplatform voor universiteiten dat koolstof- en watervoetafdruk, SDG-bewijs, opvolging van het strategisch plan en het zelfevaluatierapport samenbrengt",
          screenshotAlt:
            "Arvenza Lumen-campusdashboard met emissies per categorie, SDG-bewijs en voortgang van de zelfevaluatie",
          heroText:
            "Arvenza Lumen brengt het duurzaamheids- en kwaliteitswerk van een universiteit samen op één platform. De maandelijkse koolstofvoetafdruk van campussen en studentenhuisvesting volgt ISO 14064-1 en de watervoetafdruk ISO 14046; afvalwatermetingen worden getoetst aan wettelijke lozingsgrenzen. Activiteiten worden per SDG en subdoel verzameld als bewijs voor de THE Impact Rankings, indicatoren van het strategisch plan worden per periode gevolgd en het institutionele zelfevaluatierapport (KİDR) wordt opgesteld uit de bijdragen van eenheden, die vertrouwelijk blijven",
          solves: [
            "Koolstofvoetafdruk, watervoetafdruk, SDG-activiteiten en het kwaliteitsrapport zitten bij verschillende eenheden en in verschillende spreadsheets; ze aan het eind van de periode samenbrengen kost weken",
            "Als het bewijs voor de THE Impact Rankings en het zelfevaluatierapport versnipperd is, blijven inzendingen onvolledig en inconsistent",
            "Wanneer bijdragen van eenheden institutionele tekst worden, is niet meer te volgen wie wat schreef of welk bewijs bij welke indicator hoort",
          ],
          capabilities: [
            { title: "Koolstofvoetafdruk", description: "Maandelijkse ISO 14064-1-berekening voor campussen en huisvesting, met elektriciteit, brandstof, koudemiddelen en vervoer" },
            { title: "Watervoetafdruk", description: "Watervoetafdruk volgens ISO 14046; CZV, BZV en zwevende stof in afvalwater worden vergeleken met wettelijke lozingsgrenzen" },
            { title: "SDG-bewijspool", description: "Institutionele activiteiten worden per SDG en subdoel vastgelegd en voorbereid als bewijs voor de THE Impact Rankings" },
            { title: "Opvolging strategisch plan", description: "Planindicatoren worden per periode ingevoerd, met bewijs bewaard en gevolgd op realisatie" },
            { title: "Zelfevaluatierapport", description: "Eenheden dienen hun bijdragen in en de kwaliteitscommissie schrijft de institutionele tekst; bijdragen van eenheden blijven vertrouwelijk" },
            { title: "Rolgebaseerde toegang", description: "Elke gebruiker ziet en bewerkt alleen de data binnen de eigen eenheid en rechten" },
            { title: "Periodieke rapporten", description: "Rapporten over koolstofvoetafdruk, watervoetafdruk en indicatoren worden opgesteld in Excel en PDF" },
          ],
          howItWorks: [
            { title: "Richt eenheden in", description: "Maak campussen, huisvesting, eenheden en gebruikersrechten aan" },
            { title: "Voer de data in", description: "Leg maandelijkse energie-, water- en brandstofdata, activiteiten en indicatorwaarden vast" },
            { title: "Koppel het bewijs", description: "Koppel elke activiteit aan een SDG-subdoel en elke indicator aan het bewijsbestand" },
            { title: "Rapporteer", description: "Stel periodieke rapporten, THE Impact-bewijs en het concept van de zelfevaluatie op" },
          ],
          whoItsFor: [
            "Duurzaamheidsbureaus en coördinatoren groene campus",
            "Kwaliteitscommissies en afdelingen strategieontwikkeling",
            "Teams die de inzending voor de THE Impact Rankings voorbereiden",
            "Afdelingen energie, water en facilitair beheer",
          ],
          outputs: [
            "Maandelijkse dossiers voor ISO 14064-1-koolstofvoetafdruk en ISO 14046-watervoetafdruk",
            "Een THE Impact-bewijspool geordend per SDG en subdoel",
            "Indicatoren van het strategisch plan, gevolgd met hun bewijs",
            "Een concept-zelfevaluatie opgebouwd uit bijdragen van eenheden",
            "Periodieke rapporten in Excel en PDF",
          ],
          detailPrimaryCta: "Demo plannen",
        },
        aquatrack: {
          title: "Aquatrack",
          pill: "Alleen voor Turkije",
          summary:
            "Een compliancecentrum voor waterefficiëntie van industriële vestigingen in Turkije: verplichtingen op NACE-code, meterhiërarchie, het 5-stappensysteem en een gereedheidsscore voor certificering",
          screenshotAlt:
            "Aquatrack-dashboard met maandelijks waterverbruik, certificaatstatus per vestiging en voortgang in het 5-stappensysteem",
          heroText:
            "Aquatrack beheert de waterefficiëntiecompliance van industriële vestigingen in Turkije vanuit één centrum. Bij het toevoegen van een vestiging worden de verplichtingen op basis van de NACE-code voorvertoond; een hiërarchie van hoofd- en submeters volgt het maandverbruik, het specifieke verbruik (m³/t), de bronverdeling en afwijkingen. Het 5-stappensysteem wordt met bewijs gevolgd, en per vestiging wordt een gereedheidsscore berekend voor de certificaatniveaus Blauw, Groen en Turkoois. Via het agentschapsportaal zien adviesbureaus hun volledige klantenportefeuille en komende deadlines op één scherm",
          solves: [
            "Verplichtingen rond waterefficiëntie verschillen per sector, waardoor onduidelijk is welke vestiging waartoe verplicht is",
            "Als meterdata over spreadsheets verspreid is, worden specifiek verbruik en afwijkingen niet op tijd gezien",
            "Als het bewijs dat voor certificering nodig is niet wordt gevolgd, worden deadlines gemist",
          ],
          capabilities: [
            { title: "Verplichtingen op NACE-code", description: "Bij het toevoegen van een vestiging worden wateraudit, efficiëntieplan en rapportagefrequentie voorvertoond" },
            { title: "Meterhiërarchie", description: "Hoofd- en submeters worden vastgelegd en het verbruik wordt per bron gevolgd: leidingwater, grondwater, teruggewonnen water en regenwater" },
            { title: "Specifiek verbruik en afwijkingen", description: "De indicator m³/t wordt vergeleken met het doel en afwijkingen in het verbruik verschijnen als melding" },
            { title: "5-stappensysteem", description: "Elke stap, van teamtoewijzing tot training en materiaal, wordt met bewijs gevolgd" },
            { title: "Gereedheidsscore voor certificering", description: "Ontbrekende onderdelen en gereedheid voor Blauw, Groen en Turkoois worden per vestiging berekend" },
            { title: "Agentschapsportaal", description: "Adviesbureaus volgen de vestigingen, scores en deadlines van al hun klanten op één scherm" },
          ],
          howItWorks: [
            { title: "Voeg de vestiging toe", description: "Voer de gegevens en NACE-code van de vestiging in en bekijk de voorvertoning van verplichtingen" },
            { title: "Koppel de meters", description: "Leg de structuur van hoofd- en submeters vast en voer het maandverbruik in" },
            { title: "Doorloop de stappen", description: "Werk het 5-stappensysteem af door bewijs te uploaden" },
            { title: "Bereid certificering voor", description: "Volg de gereedheidsscore, sluit de hiaten en werk toe naar het beoogde certificaatniveau" },
          ],
          whoItsFor: [
            "Industriële vestigingen in Turkije met verplichtingen rond waterefficiëntie",
            "Productiegroepen met meerdere locaties en energie- en milieumanagers",
            "Bureaus die advies geven over waterefficiëntie",
            "Duurzaamheidsteams die waterverbruik tegen doelen willen sturen",
          ],
          outputs: [
            "Een voorvertoning van NACE-verplichtingen per vestiging",
            "Maandelijkse dossiers van waterverbruik per meter en bron",
            "Een 5-stappensysteem afgerond met bewijs",
            "Een gereedheidsscore en lijst met hiaten per certificaatniveau",
          ],
          detailPrimaryCta: "Demo plannen",
        },
      },
    },
  },
};
