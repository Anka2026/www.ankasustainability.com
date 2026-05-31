import type { JsonObject } from "@/lib/merge-messages";

export const nlSoftwarePortfolioPatch: JsonObject = {
  home: {
    software: {
      description:
        "Acht Arvenza-werkruimten centraliseren leveranciersdata, berekeningen, bewijs en rapportagevoorbereiding—zodat duurzaamheids- en complianceprogramma's traceerbaar, auditbaar en praktisch blijven naast ANKA-advies.",
      portfolioTitle: "Software afgestemd op hoe ANKA advies levert",
      portfolioSupport:
        "CBAM-, EUDR-, DPP-, PPWR-, leveranciersbewijs-, ESG-rapportage- en agri-climate-modules zijn afgestemd op Europese compliancerealiteit en worden in hetzelfde ritme als ANKA-advies geleverd.",
      items: [
        "Arvenza CBAM Calculation Engine",
        "Arvenza CBAM Compliance Console",
        "Arvenza EUDR Due Diligence & Traceerbaarheid",
        "Arvenza PPWR & Verpakkingscompliance",
        "Arvenza Digital Product Passport Platform",
        "Arvenza Leveranciersdata- & Bewijsworkflow",
        "Arvenza ESG Bewijs- & Rapportagewerkruimte",
        "Agri-Climate Platform",
      ],
    },
  },
  softwarePage: {
    meta: {
      title: "Softwareoplossingen",
      description:
        "Arvenza digitale werkruimten voor CBAM, EUDR, verpakking, productpaspoort, leveranciersbewijs en ESG-rapportage—gestructureerde data, auditbare workflows en rapportageklare outputs voor corporate complianceteams.",
    },
    hero: {
      title: "Enterprise software voor traceerbare compliance- en duurzaamheidsoperaties",
      description:
        "Naast advies zet ANKA Arvenza-werkruimten in die leveranciersdata, ingesloten emissieberekeningen, due diligence-registraties, bewijsdossiers en rapportagevoorbereiding centraliseren—zodat complexe regelgevingsprogramma's op gedisciplineerde, reviewklare workflows draaien.",
      panel: {
        title: "Gestructureerde digitale workflows",
        description:
          "Praktische werkruimten naast advies: duidelijker eigenaarschap, sterkere traceerbaarheid en outputs die uw teams kunnen verdedigen in audits en kopereviews.",
        items: [
          "Leveranciersdata- en bewijsdiscipline",
          "Berekenings- en blootstellingszichtbaarheid",
          "Due diligence- en traceerbaarheidsregistraties",
          "Rapportage- en verklaringvoorbereiding",
        ],
      },
    },
    portfolio: {
      title: "Arvenza Softwareportfolio",
      description:
        "Acht modules gevormd door echte importeur-, exporteur- en producentuse cases. Elk platform bundelt datamodellen, leveranciersopvolging, bewijs en outputs in één enterprise-ready werkruimte—kaartvisuals zijn live productschermen.",
      actions: {
        viewSolution: "Oplossing Bekijken",
        requestDemo: "Demo Aanvragen",
        explorePlatformStructure: "Platformstructuur Bekijken",
      },
      previewBadge: "Platformpreview",
      cardPreview: {
        "cbam-calculation-engine": {
          chips: ["Ingesloten emissies", "Leveranciersdatamodel", "Rapportageklare outputs"],
        },
        "cbam-compliance-console": {
          chips: ["Importportfolioview", "Certificaatblootstelling", "Leveranciersopvolging"],
        },
        "eudr-due-diligence-traceability": {
          chips: ["Herkomst en geolocatie", "Risicoclassificatie", "Verklaringvoorbereiding"],
        },
        "digital-product-passport-platform": {
          chips: ["Productdata-architectuur", "Traceerbaarheidsrecords", "Paspoortvelden"],
        },
        "packaging-compliance-tool": {
          chips: ["Verpakkingsinventaris", "Materiaalsamenstelling", "Marktverplichtingen"],
        },
        "supplier-data-evidence-workflow": {
          chips: ["Gestructureerde dataverzoeken", "Opvolging hiaten", "Goedkeuringsspoor"],
        },
        "esg-evidence-reporting-workspace": {
          chips: ["Bewijsbibliotheek", "Eigenaarschap", "Disclosure readiness"],
        },
        "agri-climate-platform": {
          chips: ["Land- en activiteitsrecords", "Verificatievoorbereiding", "Portfoliovisibility"],
        },
      },
      products: {
        "cbam-calculation-engine": {
          title: "Arvenza CBAM Calculation Engine",
          summary:
            "Centraliseert leveranciersemissiedata, ingesloten emissieberekeningen, precursorinputs en bewijs in één beheerde CBAM-werkruimte—zodat rapportagevoorbereiding op product- en installatieniveau traceerbaar blijft over rapportagejaren.",
          modalVisualCaption:
            "CBAM-portfoliodashboard met leveranciersreview, berekeningscontroles en rapportageklare outputstructuur",
          bullets: [
            "Product-, installatie-, CN-code- en rapportagejaar-recordmodel",
            "Leveranciersdatainname met review-, revisie- en goedkeuringsworkflow",
            "Directe en indirecte emissies met precursor- en afvalbeheer",
            "Bewijsgekoppelde aannames, bronnen en methodologienotities",
            "Rapportageklare berekeningsbestanden en auditvriendelijke recordstructuur",
          ],
          screenshotAlt:
            "Arvenza CBAM Calculation Engine-dashboard met leveranciersdata, ingesloten emissies en reviewworkflow",
          heroText:
            "Arvenza CBAM Calculation Engine structureert het volledige traject van leveranciersdatacollectie tot ingesloten emissieberekening en rapportagevoorbereiding. Importeurs en leveranciers werken in één gecontroleerd datamodel—product, installatie, CN-code, energie, precursors en bewijs—zodat berekeningsoutputs uitlegbaar, reviseerbaar en klaar blijven voor CBAM-rapportagecycli zonder expertmethodologie te vervangen.",
          solves: [
            "CBAM-relevante leveranciersdata komt binnen via e-mail, spreadsheets en losse bestanden—zonder één record van eigenaarschap, aannames of bewijs.",
            "Ingesloten emissieberekeningen verliezen traceerbaarheid wanneer precursorinputs, energiedata en revisiehistorie buiten één beheerde workflow vallen.",
            "Rapportage- en verificatievragen leggen hiaten bloot wanneer berekeningsoutputs niet terug te leiden zijn naar bronnen, goedkeuringen en methodologienotities.",
          ],
          capabilities: [
            {
              title: "CBAM-datamodel en scopecontrole",
              description:
                "Definieert product-, installatie-, CN-code- en rapportagejaar-records met duidelijk eigenaarschap en scopegrenzen.",
            },
            {
              title: "Leveranciersdatainname-workflow",
              description:
                "Verzamelt productie-, energie-, precursor- en faciliteitsdata via gestructureerde verzoeken met review- en revisiecontroles.",
            },
            {
              title: "Directe en indirecte emissiebehandeling",
              description:
                "Scheidt en documenteert directe en indirecte emissieinputs met consistente berekeningsdiscipline.",
            },
            {
              title: "Precursor-, afval- en materiaalinputs",
              description:
                "Volgt precursorketens, afvalstromen en materiaalinputs die ingesloten emissieresultaten beïnvloeden.",
            },
            {
              title: "Bewijs- en documentkoppeling",
              description:
                "Koppelt bewijsdossiers aan datavelden, aannames en goedkeuringsstappen voor een auditbaar spoor.",
            },
            {
              title: "Koperreview- en goedkeuringsworkflow",
              description:
                "Ondersteunt interne review, leveranciersrevisiecycli en goedkeuringspoorten vóór finalisatie van outputs.",
            },
            {
              title: "Methodologie- en aannamenotities",
              description:
                "Legt berekeningsaannames, referentiebronnen en methodologienotities vast naast numerieke outputs.",
            },
            {
              title: "Rapportageklare outputverpakking",
              description:
                "Bereidt gestructureerde berekeningsoutputs en recordsamenvattingen voor CBAM-rapportagevoorbereiding voor.",
            },
          ],
          howItWorks: [
            {
              title: "Definieer scope en datamodel",
              description:
                "Stel product-, installatie-, leveranciers- en rapportagejaar-scope in met vereiste datavelden en bewijsregels.",
            },
            {
              title: "Verzamel en valideer leveranciersinputs",
              description:
                "Voer gestructureerde datacollectie uit, pas validatiechecks toe en beheer revisiecycli met gekoppeld bewijs.",
            },
            {
              title: "Bereken ingesloten emissies",
              description:
                "Voer gecontroleerde berekeningsstappen uit met gedocumenteerde aannames, precursors en energieinputs.",
            },
            {
              title: "Review, keur goed en verpak outputs",
              description:
                "Rond goedkeuringsworkflow af en bereid rapportageklare berekeningsbestanden en auditvriendelijke records voor.",
            },
          ],
          whoItsFor: [
            "Importeurs die CBAM-ingesloten emissierapportage voorbereiden",
            "Producenten die reageren op CBAM-dataverzoeken van kopers",
            "Duurzaamheids- en complianceteams die berekeningsmethodologie beheren",
            "Ketenteams die leveranciersdatacollectie coördineren",
            "Consultants en verificatievoorbereidingsteams die CBAM-readiness ondersteunen",
          ],
          outputs: [
            "Berekeningsrecords op product- en installatieniveau",
            "Leveranciersdata- en aannamedocumentatie",
            "Bewijsgekoppelde berekeningsbestanden",
            "Review- en goedkeuringsspoor",
            "Rapportageklare CBAM-outputpakketten",
          ],
          detailPrimaryCta: "Demo Aanvragen",
        },
        "cbam-compliance-console": {
          title: "Arvenza CBAM Compliance Console",
          summary:
            "Biedt importeurteams een gecentraliseerde console voor ingesloten emissieberekeningen, leveranciersverklaringopvolging, certificaatblootstelling en CBAM-readiness over CN-codes en importlijnen.",
          modalVisualCaption:
            "CBAM Compliance Console-dashboard met importportfolioblootstelling, leveranciersstatus en berekeningsmonitoring",
          bullets: [
            "Importportfolio- en CN-codeblootstellingszichtbaarheid",
            "Ingesloten emissieberekeningen op lijn- en batchniveau",
            "Leveranciersverklaringinname met validatiechecks",
            "Certificaatkosten- en aansprakelijkheidsblootstellingssignalen",
            "Managementdashboard voor rapportageperiode-readiness",
          ],
          screenshotAlt:
            "Arvenza CBAM Compliance Console met importblootstelling, leveranciersdatastatus en CBAM-workflowmonitoring",
          heroText:
            "Arvenza CBAM Compliance Console centraliseert CN-codes, leveranciersverklaringen, ingesloten emissieresultaten en certificaatblootstelling in één importeurgerichte werkruimte. Finance-, trade- en complianceteams krijgen consistente berekeningslogica, zichtbare datahiaten en readiness-signalen op managementniveau vóór verklaringsperiodes—zonder regelgevingsinterpretatie te vervangen.",
          solves: [
            "Importportfolio's omvatten honderden CN-codes en leveranciers, maar CBAM-voorbereiding draait nog op verspreide spreadsheets en inboxopvolging.",
            "Ingesloten emissieberekeningen en leveranciersbewijs verliezen consistentie wanneer elke handelsroute eigen controles toepast.",
            "Certificaatblootstelling en kostensignalen blijven verborgen voor besluitvormers tot rapportagedeadlines het reviewvenster comprimeren.",
          ],
          capabilities: [
            {
              title: "Importportfolio- en CN-codekoppeling",
              description:
                "Organiseert producten binnen scope, CN-codes en leveranciersrelaties in één portfolioview.",
            },
            {
              title: "Batch- en lijnberekeningen",
              description:
                "Voert ingesloten emissieberekeningen uit over lijnen en batches met consistente methodologiecontroles.",
            },
            {
              title: "Leveranciersverklaringinname",
              description:
                "Structureert leveranciersdataverzoeken, antwoorden en opvolging ontbrekende velden in een traceerbare workflow.",
            },
            {
              title: "Referentie-ondersteunde validatiechecks",
              description:
                "Past validatielogica en referentiechecks toe vóór berekeningen voor rapportagegebruik worden geaccepteerd.",
            },
            {
              title: "Certificaatblootstellingszichtbaarheid",
              description:
                "Maakt certificaatvolume, kostenblootstelling en aansprakelijkheidssignalen zichtbaar voor finance en management.",
            },
            {
              title: "Datahiaten- en statusmonitoring",
              description:
                "Markeert ontbrekende leveranciersdata, open revisies en readiness-status per product en leverancier.",
            },
            {
              title: "Interne reviewworkflow",
              description:
                "Ondersteunt reviewpoorten, notities en goedkeuringsstappen vóór outputs naar rapportagevoorbereiding gaan.",
            },
            {
              title: "Management readiness-dashboard",
              description:
                "Biedt executive visibility in CBAM-voorbereidingsvoortgang, prioriteiten en risicoconcentratie.",
            },
          ],
          howItWorks: [
            {
              title: "Consolideer importscope",
              description:
                "Koppel CN-codes, leveranciers en importlijnen in één CBAM-controlevlak met duidelijk eigenaarschap.",
            },
            {
              title: "Neem leveranciersdata in en valideer",
              description:
                "Verzamel verklaringen, pas referentiechecks toe en volg ontbrekende velden via gestructureerde opvolging.",
            },
            {
              title: "Bereken en monitor blootstelling",
              description:
                "Voer batchberekeningen uit en monitor certificaatblootstelling naast datakwaliteitssignalen.",
            },
            {
              title: "Review en bereid rapportageoutputs voor",
              description:
                "Rond interne review af en verpak berekeningsoutputs voor verklaringsperiodevoorbereiding.",
            },
          ],
          whoItsFor: [
            "Import- en tradeoperationsteams",
            "Financeteams die CBAM-kostenblootstelling beoordelen",
            "Complianceteams die CBAM-berekeningsdiscipline beheren",
            "Inkoopteams die leveranciersverklaringen coördineren",
            "Managementteams die portfolioniveau-readiness visibility nodig hebben",
          ],
          outputs: [
            "Batchberekeningsoutputs met validatienotities",
            "Leveranciersopvolgings- en ontbrekende-data logs",
            "Certificaatblootstellingssamenvattingen",
            "Interne review- en goedkeuringsrecords",
            "Management readiness-dashboards",
          ],
          detailPrimaryCta: "Demo Aanvragen",
        },
        "eudr-due-diligence-traceability": {
          pill: "EUDR",
          status: "selected_use",
          title: "Arvenza EUDR Due Diligence- en Traceerbaarheidsplatform",
          summary:
            "Structureert EUDR due diligence voor producten binnen scope—met leveranciersverklaringen, herkomstdata, geolocatieregistraties, risicoclassificatie en bewijs in één verklaringvoorbereidingsworkflow.",
          modalTagline:
            "Structureert EUDR due diligence voor producten binnen scope—met leveranciersverklaringen, herkomstdata, geolocatieregistraties, risicoclassificatie en bewijs in één verklaringvoorbereidingsworkflow.",
          modalWhatFor:
            "Vanaf 1 januari 2027 vereist EUDR due diligence meer dan productlijsten. Leveranciersverklaringen, batchkoppelingen, herkomst- en geolocatiegegevens, risicobeoordelingen en bewijsdossiers moeten in één traceerbaar registratiemodel worden beheerd.",
          modalTeamValue:
            "Het platform centraliseert EUDR product- en ketendata, maakt ontbrekende informatie zichtbaar, documenteert risicobeoordelingsstappen en versterkt de recordstructuur voor verklaringvoorbereiding.",
          modalPrimaryCta: "Plan EUDR-voorbereiding",
          modalSecondaryCta: "Bekijk Platformstructuur",
          detailPrimaryCta: "Plan EUDR-voorbereiding",
          detailSecondaryCta: "Bekijk Platformstructuur",
          bullets: [
            "Product- en HS-code scoperegister met batchkoppeling",
            "Leveranciersverklaringen en herkomstdata op productniveau",
            "Geolocatie- en productielocatieregistraties met bewijs",
            "Risicobeoordelingsworkflow met statusclassificatie",
            "Ontbrekende data, revisie- en goedkeuringscontroles",
            "Managementdashboard voor verklaringvoorbereiding",
          ],
          screenshotAlt: "Arvenza EUDR-platformdashboard voor due diligence- en traceerbaarheidsworkflows",
          modalVisualCaption:
            "EUDR due diligence-dashboard met herkomstrecords, risicostatus en verklaringvoorbereidingszichtbaarheid",
          heroText:
            "Arvenza EUDR Due Diligence- en Traceerbaarheidsplatform bereidt organisaties voor op operationele EUDR-vereisten door leveranciersverklaringen, herkomst- en geolocatiegegevens, risicobeoordelingsresultaten en bewijsdossiers te centraliseren. Teams gaan van verspreide bestandsverzameling naar een beheerde workflow waarin ontbrekende velden, revisies en readiness-status zichtbaar blijven—ter ondersteuning van verklaringvoorbereiding zonder automatische juridische compliance te claimen.",
          solves: [
            "EUDR-scope product- en ketendata blijft verspreid over spreadsheets, e-mail en leveranciersportalen—zonder één readiness-overzicht.",
            "Herkomst, geolocatie en risicobeoordeling worden inconsistent gedocumenteerd, wat traceerbaarheid verzwakt bij audit- of douanevragen.",
            "Verklaringvoorbereiding stokt wanneer ontbrekende leveranciersdata, batchmismatches en revisiehistorie niet in één auditbare workflow worden gevolgd.",
          ],
          capabilities: [
            {
              title: "Product- en HS-code scoperegister",
              description:
                "Beheert gestructureerde records voor producten binnen scope, codekoppelingen en batchrelaties.",
            },
            {
              title: "Leveranciersverklaringbeheer",
              description:
                "Verzamelt en koppelt leveranciersverklaringen aan producten, batches en herkomstrecords.",
            },
            {
              title: "Herkomst- en geolocatieregistraties",
              description:
                "Beheert perceel- of productielocatiegegevens met geolocatiecoördinaten en ondersteunend bewijs.",
            },
            {
              title: "Risicobeoordeling en classificatie",
              description:
                "Documenteert risicoresultaten met statusklassen, rationale en eigenaarschap.",
            },
            {
              title: "Bewijsdossier- en documentbeheer",
              description:
                "Houdt certificaten, kaarten en ondersteunende documenten traceerbaar aan producten en controlestappen.",
            },
            {
              title: "Ontbrekende data- en revisieworkflow",
              description:
                "Volgt hiaten, leveranciersrevisies en goedkeuringsstappen in een gecontroleerd opvolgritme.",
            },
            {
              title: "Batch- en productkoppellogica",
              description:
                "Stemt productbatches af op leverancier-, herkomst- en risicorecords voor consistente traceerbaarheid.",
            },
            {
              title: "Verklaringvoorbereidingsdashboard",
              description:
                "Bundelt readiness-status, prioriteiten en open bevindingen voor managementreview.",
            },
          ],
          howItWorks: [
            {
              title: "Registreer scope en productrecords",
              description:
                "Definieer producten binnen scope, HS-codes, leveranciers en batchstructuren met datavereisten.",
            },
            {
              title: "Verzamel herkomst, geolocatie en bewijs",
              description:
                "Verzamel leveranciersverklaringen, productielocatiegegevens en bewijsdossiers in gestructureerde records.",
            },
            {
              title: "Beoordeel risico en classificeer status",
              description:
                "Voer risicobeoordelingsstappen uit, wijs statusklassen toe en documenteer uitkomsten met eigenaarschap.",
            },
            {
              title: "Sluit hiaten en versterk readiness",
              description:
                "Beheer revisies, goedkeuringen en opvolging ontbrekende velden tot verklaringsrecords reviewklaar zijn.",
            },
          ],
          whoItsFor: [
            "Bedrijven die EUDR-scope grondstoffen op de EU-markt brengen",
            "Importeurs, exporteurs, producenten en handelsbedrijven",
            "Inkoop- en ketenteams die leveranciersbewijs verzamelen",
            "Complianceteams die due diligence-recorddiscipline beheren",
            "Organisaties die zich voorbereiden op EUDR-verklaring- en traceerbaarheidsvereisten",
          ],
          outputs: [
            "Gestructureerde EUDR product- en ketenregistraties",
            "Risicobeoordelingssamenvattingen met statusclassificatie",
            "Geolocatie- en herkomstbewijspakketten",
            "Logs voor ontbrekende data en revisieopvolging",
            "Verklaringvoorbereidingsdashboards en recordexports",
          ],
        },
        "digital-product-passport-platform": {
          title: "Arvenza Digital Product Passport Platform",
          summary:
            "Bouwt een paspoortklare productdata-architectuur—met materialen, componenten, leveranciersrecords, technische documentatie en duurzaamheidsverklaringen in één traceerbare disclosure-werkruimte.",
          modalVisualCaption:
            "Digital Product Passport-dashboard met productportfoliovoortgang, traceerbaarheidsrecords en marktreadiness",
          bullets: [
            "Product- en componentdata-architectuur",
            "Materiaalsamenstelling en leveranciersrecordkoppeling",
            "Technische documentatie en complianceverklaringen",
            "Traceerbaarheids- en revisiehistoriediscipline",
            "Paspoortconforme datavelden en readiness-scoring",
          ],
          screenshotAlt:
            "Arvenza Digital Product Passport Platform-dashboard met productportfolio, voltooiingsstatus en traceerbaarheidsrecords",
          heroText:
            "Arvenza Digital Product Passport Platform structureert de productinformatie, technische records en traceerbaarheidsdata die Digital Product Passport-vereisten vragen. Product-, compliance- en ketenteams werken vanuit één data-architectuur—zodat materiaalclaims, leveranciersrecords en disclosurevelden consistent, reviseerbaar en klaar blijven voor paspoortconforme outputs.",
          solves: [
            "Productduurzaamheids- en compliancedata zit verspreid over PLM-systemen, leveranciersbestanden en interne spreadsheets—zonder paspoortconforme structuur.",
            "Materiaal-, component- en leveranciersrecords verliezen traceerbaarheid wanneer revisies en bewijs niet aan disclosurevelden zijn gekoppeld.",
            "Marktspecifieke paspoortvereisten vermenigvuldigen sneller dan teams data-eigenaarschap en updatecadans kunnen handhaven.",
          ],
          capabilities: [
            {
              title: "Productdata-architectuur",
              description:
                "Definieert entiteiten, hiërarchieën en eigenaarschap voor paspoortrelevante product- en componentdata.",
            },
            {
              title: "Materiaal- en componentregister",
              description:
                "Registreert materialen, BOM-structuren en componentattributen met duidelijke updateverantwoordelijkheden.",
            },
            {
              title: "Leveranciers- en bronrecords",
              description:
                "Koppelt leveranciersverklaringen, certificaten en brongegevens aan productrecords.",
            },
            {
              title: "Technische documentatiekoppeling",
              description:
                "Koppelt technische dossiers, testrapporten en compliance-documenten aan productdata-objecten.",
            },
            {
              title: "Duurzaamheidsverklaringsvelden",
              description:
                "Structureert duurzaamheidsclaims en ondersteunend bewijs tegen paspoortconforme veldsets.",
            },
            {
              title: "Traceerbaarheids- en revisiecontrole",
              description:
                "Beheert revisiehistorie, bewijskoppelingen en goedkeuringsnotities voor auditklare records.",
            },
            {
              title: "Marktscope en verplichtingsmapping",
              description:
                "Koppelt productscope aan marktspecifieke paspoortdatabehoeften en open vereisten.",
            },
            {
              title: "Paspoort readiness-views",
              description:
                "Maakt voltooiingsstatus, hiaten en prioriteitsacties zichtbaar op product- en portfolioniveau.",
            },
          ],
          howItWorks: [
            {
              title: "Scope producten en markten",
              description:
                "Verduidelijk productscope, doelmarkten en paspoortdata-objecten die governance vereisen.",
            },
            {
              title: "Structureer records en bewijs",
              description:
                "Bouw materiaal-, leveranciers- en technische records met gekoppeld bewijs en eigenaarschap.",
            },
            {
              title: "Valideer en sluit datahiaten",
              description:
                "Voer readiness-checks uit, volg ontbrekende velden en beheer leveranciersopvolging in één werkruimte.",
            },
            {
              title: "Bereid paspoortconforme outputs voor",
              description:
                "Exporteer gestructureerde datapakketten en readiness-samenvattingen voor disclosure- en reviewstappen.",
            },
          ],
          whoItsFor: [
            "Productcompliance- en regulatory affairsteams",
            "Duurzaamheidsteams die productniveau-disclosure voorbereiden",
            "Technische documentatie- en kwaliteitsteams",
            "Ketenteams die leveranciersproductdata beheren",
            "Producenten die paspoortklare datafundamenten opbouwen",
          ],
          outputs: [
            "Gestructureerde product- en componentdataviews",
            "Traceerbaarheids- en bewijsrecordsamenvattingen",
            "Paspoortconforme datafieldexports",
            "Readiness- en hiatentrackingsdashboards",
            "Revisie- en goedkeuringssporen",
          ],
          detailPrimaryCta: "Demo Aanvragen",
        },
        "packaging-compliance-tool": {
          title: "Arvenza PPWR- en Verpakkingscomplianceplatform",
          summary:
            "Centraliseert verpakkingsrecepten, materiaalsamenstelling, leveranciersverklaringen en marktspecifieke PPWR-verplichtingen—en vervangt spreadsheettracking door een beheerde compliance-werkruimte met actionable bevindingen.",
          modalVisualCaption:
            "PPWR- en verpakkingscompliance-werkruimte met inventaris, leveranciersdocumenten en marktverplichtingsmapping",
          bullets: [
            "Verpakkings- en materiaalinventaris met componenthiërarchie",
            "Gerecyclede content- en recycleerbaarheidsbewijsopvolging",
            "Leveranciersverklaring- en documentopvolgingsworkflow",
            "Land- en marktniveau verplichtingsmapping",
            "Open bevindingen, eigenaarschap en managementdashboard",
          ],
          screenshotAlt:
            "Arvenza PPWR- en Verpakkingscomplianceplatform-dashboard met compliance-overzicht en open bevindingen",
          heroText:
            "Arvenza PPWR- en Verpakkingscomplianceplatform biedt inkoop-, kwaliteits- en regulatory teams één werkruimte voor verpakkingsdata, leveranciersdocumentatie en marktspecifieke verplichtingen. Teams vervangen inboxtracking door gestructureerde inventaris, bewijsgekoppelde materiaalrecords en zichtbare open bevindingen—ter verbetering van PPWR- en verpakkingscompliance-readiness.",
          solves: [
            "Verpakkingscompliancedata is verspreid over leveranciers, SKU's en nationale regels—zonder één inventaris- of bewijsstructuur.",
            "Gerecyclede content- en materiaalclaims missen traceerbaar leveranciersbewijs wanneer audits of klantvragen binnenkomen.",
            "Marktspecifieke PPWR-verplichtingen en open bevindingen worden informeel gevolgd, wat reacties vertraagt en eigenaarschap verduistert.",
          ],
          capabilities: [
            {
              title: "Verpakkingsinventaris en BOM-structuur",
              description:
                "Modelleert verpakkingscomponenten, materialen en hiërarchieën met duidelijke productkoppeling.",
            },
            {
              title: "Materiaalsamenstellingrecords",
              description:
                "Legt materiaalsoorten, gewichten en samenstellingsdata vast met revisiediscipline.",
            },
            {
              title: "Gerecyclede content- en recycleerbaarheidsbewijs",
              description:
                "Koppelt leveranciersverklaringen en testbewijs aan gerecyclede content- en recycleerbaarheidsvelden.",
            },
            {
              title: "Leveranciersdocumentworkflow",
              description:
                "Volgt documentverzoeken, inzendingen, hiaten en opvolging met leverancierseigenaarschap.",
            },
            {
              title: "Markt- en landverplichtingsmapping",
              description:
                "Koppelt verpakkingsscope aan land- en marktniveau vereisten en controlepunten.",
            },
            {
              title: "Compliancebevindingen en actielijst",
              description:
                "Prioriteert open bevindingen met eigenaren, deadlines en status voor operationele opvolging.",
            },
            {
              title: "Documentvoorbereidingstracking",
              description:
                "Monitort technische dossiers, verklaringen en outputpakketten voor reviewcycli.",
            },
            {
              title: "Management compliance-dashboard",
              description:
                "Biedt portfolioniveau-zichtbaarheid in readiness, risico's en voltooiingsstatus.",
            },
          ],
          howItWorks: [
            {
              title: "Bouw de verpakkingsdataset",
              description:
                "Definieer componenten, materialen, leveranciers en marktscope in een beheerde inventaris.",
            },
            {
              title: "Verzamel verklaringen en bewijs",
              description:
                "Voer leveranciersdocumentworkflows uit en koppel bewijs aan materiaal- en recycleerbaarheidsvelden.",
            },
            {
              title: "Map verplichtingen en voer checks uit",
              description:
                "Pas marktspecifieke controlepunten toe en registreer bevindingen met duidelijk eigenaarschap.",
            },
            {
              title: "Prioriteer acties en bereid outputs voor",
              description:
                "Sluit hiaten, bereid samenvattingsrapporten voor en verpak outputs voor interne en klantreview.",
            },
          ],
          whoItsFor: [
            "Verpakkings- en productontwikkelingsteams",
            "Inkoopteams die verpakkingsleveranciers beheren",
            "Kwaliteits- en regulatory complianceteams",
            "Duurzaamheidsteams die verpakkingsimpacts rapporteren",
            "Trade- en markttoegangsteams die nationale verplichtingen monitoren",
          ],
          outputs: [
            "Verpakkingsinventaris- en materiaalsamenstellingviews",
            "Leveranciersverklaring- en bewijspakketten",
            "Marktverplichtingsmapping-samenvattingen",
            "Open bevindingen- en actietrackinglogs",
            "Management compliance-dashboards en rapportexports",
          ],
          detailPrimaryCta: "Demo Aanvragen",
        },
        "supplier-data-evidence-workflow": {
          pill: "Leveranciersdata",
          title: "Arvenza Leveranciersdata- en Bewijsworkflow",
          summary:
            "Vervangt inbox-gedreven leveranciersopvolging door gestructureerde dataverzoeken, opvolging ontbrekende velden, bewijskoppeling en goedkeuringsworkflows—voor Scope 3, kopervragenlijsten en ketencomplianceprogramma's.",
          modalVisualCaption:
            "Leveranciersdata-werkruimte met verzoektracking, ontbrekende velden, bewijsdossiers en goedkeuringsstatus",
          bullets: [
            "Sjabloon-gebaseerde leveranciersdataverzoeken en antwoordinname",
            "Opvolging ontbrekende velden met eigenaarstoewijzing en deadlines",
            "Bewijsdossierkoppeling aan antwoorden en controlestappen",
            "Revisie-, goedkeurings- en audittraildiscipline",
            "Readiness-paneel voor koper- en compliancevragen",
          ],
          screenshotAlt:
            "Arvenza Leveranciersdata- en Bewijsworkflow-dashboard met verzoekstatus en bewijsopvolging",
          heroText:
            "Arvenza Leveranciersdata- en Bewijsworkflow centraliseert hoe organisaties leveranciersdata opvragen, valideren en goedkeuren. Duurzaamheids-, inkoop- en complianceteams gaan van verspreide e-mailuitwisseling naar gestructureerde verzoeken met zichtbare hiaten, gekoppeld bewijs en goedkeuringshistorie—voor sterkere antwoorden op Scope 3-programma's, koperaudits en regelgevingsdatabehoeften.",
          solves: [
            "Leveranciersdataprogramma's stagneren wanneer verzoeken, antwoorden en bewijs in e-mailthreads zitten zonder statuszichtbaarheid of eigenaarschap.",
            "Ontbrekende velden en revisiecycli zijn op schaal moeilijk te volgen, wat koperantwoorden en compliancedeadlines vertraagt.",
            "Bewijsdiscipline breekt af wanneer documenten niet aan specifieke datavelden, leveranciers en goedkeuringsstappen kunnen worden gekoppeld.",
          ],
          capabilities: [
            {
              title: "Gestructureerde dataverzoeksjablonen",
              description:
                "Zet standaardveldsets en verzoeklogica in afgestemd op programma- of kopervereisten.",
            },
            {
              title: "Leveranciersantwoordinname",
              description:
                "Verzamelt antwoorden met validatieregels, veldnotities en communicatiehistorie.",
            },
            {
              title: "Opvolging ontbrekende velden",
              description:
                "Maakt incomplete velden zichtbaar met eigenaren, prioriteiten en opvolgstatus in één paneel.",
            },
            {
              title: "Bewijsdossierbeheer",
              description:
                "Koppelt certificaten, verklaringen en ondersteunende bestanden aan verzoeken, velden en goedkeuringen.",
            },
            {
              title: "Revisie- en goedkeuringsworkflow",
              description:
                "Beheert reviewpoorten, revisiecycli en sign-off-stappen met een duidelijk auditspoor.",
            },
            {
              title: "Leverancierscommunicatiezichtbaarheid",
              description:
                "Legt verzoekhistorie, herinneringen en leveranciersinteracties vast naast datarecords.",
            },
            {
              title: "Programma- en koperverzoekmapping",
              description:
                "Stemt leveranciersdatacollectie af op Scope 3, CBAM, EUDR of koperspecifieke vereisten.",
            },
            {
              title: "Readiness- en voltooiingsdashboard",
              description:
                "Toont voltooiingspercentages, open hiaten en goedkeuringsstatus voor managementreview.",
            },
          ],
          howItWorks: [
            {
              title: "Definieer verzoekscope en sjablonen",
              description:
                "Stel leveranciersscope, vereiste velden, bewijsregels en eigenaarschap per programma in.",
            },
            {
              title: "Verstuur verzoeken en verzamel antwoorden",
              description:
                "Verstuur gestructureerde verzoeken, neem antwoorden in en volg ontbrekende velden realtime.",
            },
            {
              title: "Koppel bewijs en voer review uit",
              description:
                "Voeg documenten toe, pas validatiechecks toe en beheer revisiecycli met reviewers.",
            },
            {
              title: "Keur goed en exporteer readiness-outputs",
              description:
                "Rond goedkeuringen af en bereid gestructureerde records voor rapportage of kopersubmissie.",
            },
          ],
          whoItsFor: [
            "Keten- en inkoopteams",
            "Duurzaamheidsteams die Scope 3-dataprogramma's runnen",
            "Complianceteams die reageren op koper- en regelgevingsvragen",
            "Kwaliteitsteams die leveranciersverklaringen valideren",
            "Operationele teams die multi-leverancier datacollectie coördineren",
          ],
          outputs: [
            "Gestructureerde leveranciersdatarecords met veldhistorie",
            "Logs voor ontbrekende velden en opvolging",
            "Bewijspakketten gekoppeld aan antwoorden",
            "Goedkeurings- en revisiesporen",
            "Readiness-dashboards en exportbestanden",
          ],
          detailPrimaryCta: "Demo Aanvragen",
        },
        "esg-evidence-reporting-workspace": {
          pill: "ESG",
          title: "Arvenza ESG Bewijs- en Rapportagewerkruimte",
          summary:
            "Creëert een CSRD/ESRS-gerichte werkruimte voor bewijsbibliotheken, disclosure-eigenaarschap, hiatentracking en rapportagevoorbereiding—zodat corporate sustainability reporting op auditbare records draait.",
          modalVisualCaption:
            "ESG-rapportagewerkruimte met bewijsbibliotheek, disclosure-eigenaarschap en readiness-zichtbaarheid",
          bullets: [
            "Bewijsbibliotheek gekoppeld aan disclosure- en datavelden",
            "Eigenaarschap, taken en goedkeuringsworkflow voor rapportageteams",
            "Hiatentracking en readiness-zichtbaarheid per disclosuregebied",
            "Dubbele materialiteit- en datacollectiorecordstructuur",
            "Revisiehistorie en auditvriendelijk documentatiespoor",
          ],
          screenshotAlt:
            "Arvenza ESG Bewijs- en Rapportagewerkruimte-dashboard met bewijsbibliotheek en readiness-paneel",
          heroText:
            "Arvenza ESG Bewijs- en Rapportagewerkruimte structureert de bewijs-, eigenaarschaps- en readinessdiscipline die CSRD/ESRS-gerichte rapportage vereist. ESG-, finance- en complianceteams centraliseren documenten, disclosurevelden en goedkeuringsstappen in één werkruimte—ter verbetering van rapportagevoorbereiding en auditreadiness zonder materialiteitsbeoordeling of assurance te vervangen.",
          solves: [
            "ESG-bewijs en disclosuredata zit verspreid over shared drives, e-mail en departementale tools—met zwakke koppeling aan rapportagevelden.",
            "Eigenaarschap, hiaten en goedkeuringsstatus zijn onzichtbaar over disclosuregebieden, wat CSRD/ESRS-voorbereidingscycli vertraagt.",
            "Revisiehistorie en brondocumentatie zijn incompleet wanneer auditors of interne reviewteams verdedigbare records opvragen.",
          ],
          capabilities: [
            {
              title: "Bewijsbibliotheek en veldkoppeling",
              description:
                "Koppelt documenten en databronnen aan disclosurevelden, metrics en controlestappen.",
            },
            {
              title: "Disclosureveldstructuur",
              description:
                "Organiseert ESRS/CSRD-gerichte datavelden met definities, eigenaren en updatecadans.",
            },
            {
              title: "Eigenaarschap- en taakbeheer",
              description:
                "Wijst verantwoordelijkheden, deadlines en goedkeuringstaken toe over rapportageworkstreams.",
            },
            {
              title: "Hiaten- en readinesstracking",
              description:
                "Maakt ontbrekende data, open vragen en voltooiingsstatus zichtbaar per disclosuregebied.",
            },
            {
              title: "Goedkeurings- en revisieworkflow",
              description:
                "Beheert reviewcycli, sign-offs en revisienotities met traceerbare historie.",
            },
            {
              title: "Dubbele materialiteitsrecordondersteuning",
              description:
                "Structureert inputs en bewijs gekoppeld aan materialiteitsbeoordeling en disclosurebeslissingen.",
            },
            {
              title: "Cross-team samenwerkingsviews",
              description:
                "Stemt duurzaamheids-, finance-, legal- en operationsteams af op gedeelde rapportagerecords.",
            },
            {
              title: "Rapportagevoorbereidingsdashboard",
              description:
                "Bundelt voortgang, prioriteiten en open bevindingen voor leadershipreview.",
            },
          ],
          howItWorks: [
            {
              title: "Definieer disclosurescope en velden",
              description:
                "Koppel rapportagevereisten, veldeigenaarschap en bewijsverwachtingen aan de werkruimte.",
            },
            {
              title: "Verzamel bewijs en datainputs",
              description:
                "Verzamel documenten, metrics en bronrecords met gekoppeld eigenaarschap en status.",
            },
            {
              title: "Review, keur goed en sluit hiaten",
              description:
                "Voer goedkeuringsworkflows uit, volg revisies en los ontbrekende velden systematisch op.",
            },
            {
              title: "Bereid rapportageklare outputs voor",
              description:
                "Exporteer gestructureerde records, readiness-samenvattingen en bewijspakketten voor disclosurestappen.",
            },
          ],
          whoItsFor: [
            "ESG- en corporate sustainability rapportageteams",
            "Organisaties die CSRD/ESRS-disclosure voorbereiden",
            "Financeteams die sustainability rapportagedata coördineren",
            "Compliance- en legal teams die disclosurebewijs beheren",
            "Consultants die dubbele materialiteit en rapportagevoorbereiding ondersteunen",
          ],
          outputs: [
            "Bewijsbibliotheken gekoppeld aan disclosurevelden",
            "Eigenaarschap- en taaktrackingrecords",
            "Hiatenanalyse- en readiness-dashboards",
            "Revisie- en goedkeuringssporen",
            "Rapportagevoorbereidingsexportpakketten",
          ],
          detailPrimaryCta: "Demo Aanvragen",
        },
        "agri-climate-platform": {
          title: "Agri-Climate Platform",
          summary:
            "Verbindt landpercelen, agrarische activiteiten, berekeningsinputs en verificatiebewijs in één traceerbare werkruimte—voor klimaat-, landgebruik- en ketenprogramma's die verdedigbare veldrecords vereisen.",
          modalVisualCaption:
            "Agri-Climate-werkruimte met landrecords, activiteitstracking en verificatievoorbereidingsviews",
          bullets: [
            "Perceel- en landgebruiksactiviteitsrecordstructuur",
            "Berekeningsinputs met methodologiegekoppeld bewijs",
            "Document- en veldbewijszichtbaarheid",
            "Verificatievoorbereidingsworkflow en hiatentracking",
            "Portfolioniveau voortgangs- en readiness-dashboard",
          ],
          screenshotAlt:
            "Agri-Climate Platform-interface met landrecords en verificatievoorbereidingsworkflow",
          heroText:
            "Agri-Climate Platform structureert landgebaseerde klimaat- en duurzaamheidsprogramma's waarin velddata, activiteitsrecords en verificatiebewijs aligned moeten blijven. Projectteams, leveranciers en adviseurs werken vanuit één recorddiscipline—ter versterking van traceerbaarheid van perceelniveau-inputs tot portfolioreadiness-signalen.",
          solves: [
            "Agrarisch en landgebruikprojectdata fragmenteert over spreadsheets, veldnotities en leveranciersbestanden—zonder consistent perceelrecordmodel.",
            "Berekeningsinputs en bewijs verliezen koppeling wanneer activiteitsrecords en ondersteunende documenten apart worden beheerd.",
            "Verificatievoorbereiding legt hiaten bloot wanneer portfoliovoortgang en ontbrekend bewijs niet zichtbaar zijn voor projecteigenaren.",
          ],
          capabilities: [
            {
              title: "Perceel- en landregister",
              description:
                "Registreert landpercelen, grenzen en eigenaarschap met gestructureerde metadata en updatecontroles.",
            },
            {
              title: "Activiteits- en praktijkrecords",
              description:
                "Legt teelt, landgebruikswijzigingen en activiteitsdata vast met datumgestempelde recorddiscipline.",
            },
            {
              title: "Berekeningsinputbeheer",
              description:
                "Organiseert emissie- en klimaatberekeningsinputs met methodologienotities en bronnen.",
            },
            {
              title: "Bewijs- en documentkoppeling",
              description:
                "Koppelt veldbewijs, remote sensing-outputs en documenten aan activiteitsrecords.",
            },
            {
              title: "Validatie- en kwaliteitscontrolepunten",
              description:
                "Past datakwaliteitschecks en reviewpunten toe vóór records berekeningsworkflows ingaan.",
            },
            {
              title: "Verificatievoorbereidingsworkflow",
              description:
                "Volgt verificatievereisten, open hiaten en readiness-stappen in een gestructureerde flow.",
            },
            {
              title: "Leveranciers- en boerderijniveau coördinatie",
              description:
                "Coördineert datacollectie over boerderijen en leveranciers met zichtbaar eigenaarschap.",
            },
            {
              title: "Portfolioreadiness-dashboard",
              description:
                "Maakt programmavoortgang, bewijshiaten en prioriteitsacties zichtbaar op portfolioniveau.",
            },
          ],
          howItWorks: [
            {
              title: "Registreer land en programmascope",
              description:
                "Definieer percelen, activiteiten, leveranciers en datavereisten voor het programma.",
            },
            {
              title: "Verzamel velddata en bewijs",
              description:
                "Verzamel activiteitsrecords, berekeningsinputs en ondersteunende documenten in gekoppelde records.",
            },
            {
              title: "Valideer en bereid berekeningen voor",
              description:
                "Voer kwaliteitschecks uit en stem inputs af op methodologie vóór berekeningsstappen.",
            },
            {
              title: "Volg verificatiereadiness",
              description:
                "Monitor hiaten, rond reviewstappen af en bereid portfolioreadiness-outputs voor.",
            },
          ],
          whoItsFor: [
            "Agrarische keten- en inkoopteams",
            "Duurzaamheidsteams die landgebruikklimaatprogramma's runnen",
            "Projectontwikkelaars die verificatiedocumentatie voorbereiden",
            "Consultants die MRV en velddatacollectie ondersteunen",
            "Organisaties die multi-site agrarische portfolio's beheren",
          ],
          outputs: [
            "Perceel- en activiteitsrecordexports",
            "Berekeningsinput- en methodologiedocumentatie",
            "Bewijspakketten gekoppeld aan veldrecords",
            "Verificatievoorbereidingshiatenrapporten",
            "Portfolioreadiness-dashboards",
          ],
          detailPrimaryCta: "Demo Aanvragen",
        },
      },
    },
    workflows: {
      eyebrow: "Operationele logica",
      title: "Hoe Arvenza-werkruimten echte compliance-operaties ondersteunen",
      description:
        "Elke module volgt dezelfde operationele logica: structureer data, versterk traceerbaarheid, voer gecontroleerde berekeningen of beoordelingen uit en bereid outputs voor die uw teams kunnen reviewen, goedkeuren en verdedigen.",
      c1: "Gestructureerde datainname",
      c2: "Bewijs en traceerbaarheid",
      c3: "Berekeningen en beoordelingen",
      c4: "Review en goedkeuring",
      c5: "Rapportagevoorbereiding",
      c6: "Managementzichtbaarheid",
    },
    consultingSoftware: {
      title: "Advies en software in één deliverymodel",
      description:
        "ANKA combineert regelgevings expertise met Arvenza-werkruimten—zodat methodologie, datadiscipline en digitale workflowdesign aligned blijven van scoping tot rapportagevoorbereiding.",
    },
    detail: {
      backToSoftware: "Terug Naar Softwareoplossingen",
      whoSupportingNote:
        "Arvenza-platforms structureren data, bewijs en workflows—ze complementeren expertadvies en vervangen geen regelgevingsinterpretatie, assurance of juridisch oordeel.",
      finalCta: {
        title: "Bespreek de juiste platformscope voor uw organisatie",
        description:
          "Deel uw regelgevingsblootstelling, datalandschap en operationele prioriteiten—wij stemmen module, toegangsmodel en rolloutpad af met uw team.",
      },
    },
    finalCta: {
      title: "Definieer de digitale setup die uw complianceprogramma nodig heeft",
      description:
        "Of u zich voorbereidt op CBAM, EUDR, verpakkingsregels, productpaspoortvereisten of ESG-rapportage—wij beoordelen uw datastructuur en prioriteiten om de juiste Arvenza-werkruimte aan te bevelen.",
      primaryCta: "Plan Een Gesprek",
      secondaryCta: "Neem Contact Op",
    },
  },
};
