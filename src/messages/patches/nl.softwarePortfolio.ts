import type { JsonObject } from "@/lib/merge-messages";

export const nlSoftwarePortfolioPatch: JsonObject = {
  softwarePage: {
    portfolio: {
      title: "Arvenza Softwareportfolio",
      description:
        "Acht modules gevormd door echte importeur-, exporteur- en producentuse cases. Elk platform bundelt datamodellen, leveranciersopvolging, bewijs en goedkeuringsspoor in één zakelijke werkomgeving",
      actions: {
        viewSolution: "Oplossing Bekijken",
        requestDemo: "Demo plannen",
        explorePlatformStructure: "Platformstructuur Bekijken",
      },
      previewBadge: "Platformpreview",
      products: {
        "cbam-compliance-console": {
          title: "Arvenza CBAM Compliance Console",
          summary:
            "Biedt importeurteams een gecentraliseerde console voor ingesloten emissieberekeningen, leveranciersverklaringopvolging, certificaatblootstelling en CBAM-readiness over CN-codes en importlijnen",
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
            "Arvenza CBAM Compliance Console centraliseert CN-codes, leveranciersverklaringen, ingesloten emissieresultaten en certificaatblootstelling in één importeurgerichte werkruimte. Finance-, trade- en complianceteams krijgen consistente berekeningslogica, zichtbare datahiaten en readiness-signalen op managementniveau vóór verklaringsperiodes—zonder regelgevingsinterpretatie te vervangen",
          solves: [
            "Importportfolio's omvatten honderden CN-codes en leveranciers, maar CBAM-voorbereiding draait nog op verspreide spreadsheets en inboxopvolging",
            "Ingesloten emissieberekeningen en leveranciersbewijs verliezen consistentie wanneer elke handelsroute eigen controles toepast",
            "Certificaatblootstelling en kostensignalen blijven verborgen voor besluitvormers tot rapportagedeadlines het reviewvenster comprimeren",
          ],
          capabilities: [
            {
              title: "Importportfolio- en CN-codekoppeling",
              description:
                "Organiseert producten binnen scope, CN-codes en leveranciersrelaties in één portfolioview",
            },
            {
              title: "Batch- en lijnberekeningen",
              description:
                "Voert ingesloten emissieberekeningen uit over lijnen en batches met consistente methodologiecontroles",
            },
            {
              title: "Leveranciersverklaringinname",
              description:
                "Structureert leveranciersdataverzoeken, antwoorden en opvolging ontbrekende velden in een traceerbare workflow",
            },
            {
              title: "Referentie-ondersteunde validatiechecks",
              description:
                "Past validatielogica en referentiechecks toe vóór berekeningen voor rapportagegebruik worden geaccepteerd",
            },
            {
              title: "Certificaatblootstellingszichtbaarheid",
              description:
                "Maakt certificaatvolume, kostenblootstelling en aansprakelijkheidssignalen zichtbaar voor finance en management",
            },
            {
              title: "Datahiaten- en statusmonitoring",
              description:
                "Markeert ontbrekende leveranciersdata, open revisies en readiness-status per product en leverancier",
            },
            {
              title: "Interne reviewworkflow",
              description:
                "Ondersteunt reviewpoorten, notities en goedkeuringsstappen vóór resultaten naar rapportagevoorbereiding gaan",
            },
            {
              title: "Management readiness-dashboard",
              description:
                "Biedt executive visibility in CBAM-voorbereidingsvoortgang, prioriteiten en risicoconcentratie",
            },
          ],
          howItWorks: [
            {
              title: "Consolideer importscope",
              description:
                "Koppel CN-codes, leveranciers en importlijnen in één CBAM-controlevlak met duidelijk eigenaarschap",
            },
            {
              title: "Neem leveranciersdata in en valideer",
              description:
                "Verzamel verklaringen, pas referentiechecks toe en volg ontbrekende velden via gestructureerde opvolging",
            },
            {
              title: "Bereken en monitor blootstelling",
              description:
                "Voer batchberekeningen uit en monitor certificaatblootstelling naast datakwaliteitssignalen",
            },
            {
              title: "Review en bereid de rapportage voor",
              description:
                "Rond de interne review af en maak berekeningsresultaten klaar voor de aangifteperiode",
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
            "Batchberekeningsresultaten met validatienotities",
            "Leveranciersopvolgings- en ontbrekende-data logs",
            "Certificaatblootstellingssamenvattingen",
            "Interne review- en goedkeuringsrecords",
            "Management readiness-dashboards",
          ],
          detailPrimaryCta: "Demo plannen",
        },
        "supplier-data-evidence-workflow": {
          pill: "Leveranciersdata",
          title: "Arvenza Leveranciersdata- en Bewijsworkflow",
          summary:
            "Vervangt inbox-gedreven leveranciersopvolging door gestructureerde dataverzoeken, opvolging ontbrekende velden, bewijskoppeling en goedkeuringsworkflows—voor Scope 3, kopervragenlijsten en ketencomplianceprogramma's",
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
            "Arvenza Leveranciersdata- en Bewijsworkflow centraliseert hoe organisaties leveranciersdata opvragen, valideren en goedkeuren. Duurzaamheids-, inkoop- en complianceteams gaan van verspreide e-mailuitwisseling naar gestructureerde verzoeken met zichtbare hiaten, gekoppeld bewijs en goedkeuringshistorie—voor sterkere antwoorden op Scope 3-programma's, koperaudits en regelgevingsdatabehoeften",
          solves: [
            "Leveranciersdataprogramma's stagneren wanneer verzoeken, antwoorden en bewijs in e-mailthreads zitten zonder statuszichtbaarheid of eigenaarschap",
            "Ontbrekende velden en revisiecycli zijn op schaal moeilijk te volgen, wat koperantwoorden en compliancedeadlines vertraagt",
            "Bewijsdiscipline breekt af wanneer documenten niet aan specifieke datavelden, leveranciers en goedkeuringsstappen kunnen worden gekoppeld",
          ],
          capabilities: [
            {
              title: "Gestructureerde dataverzoeksjablonen",
              description:
                "Zet standaardveldsets en verzoeklogica in afgestemd op programma- of kopervereisten",
            },
            {
              title: "Leveranciersantwoordinname",
              description:
                "Verzamelt antwoorden met validatieregels, veldnotities en communicatiehistorie",
            },
            {
              title: "Opvolging ontbrekende velden",
              description:
                "Maakt incomplete velden zichtbaar met eigenaren, prioriteiten en opvolgstatus in één paneel",
            },
            {
              title: "Bewijsdossierbeheer",
              description:
                "Koppelt certificaten, verklaringen en ondersteunende bestanden aan verzoeken, velden en goedkeuringen",
            },
            {
              title: "Revisie- en goedkeuringsworkflow",
              description:
                "Beheert reviewpoorten, revisiecycli en sign-off-stappen met een duidelijk auditspoor",
            },
            {
              title: "Leverancierscommunicatiezichtbaarheid",
              description:
                "Legt verzoekhistorie, herinneringen en leveranciersinteracties vast naast datarecords",
            },
            {
              title: "Programma- en koperverzoekmapping",
              description:
                "Stemt leveranciersdatacollectie af op Scope 3, CBAM, EUDR of koperspecifieke vereisten",
            },
            {
              title: "Readiness- en voltooiingsdashboard",
              description:
                "Toont voltooiingspercentages, open hiaten en goedkeuringsstatus voor managementreview",
            },
          ],
          howItWorks: [
            {
              title: "Definieer verzoekscope en sjablonen",
              description:
                "Stel leveranciersscope, vereiste velden, bewijsregels en eigenaarschap per programma in",
            },
            {
              title: "Verstuur verzoeken en verzamel antwoorden",
              description:
                "Verstuur gestructureerde verzoeken, neem antwoorden in en volg ontbrekende velden realtime",
            },
            {
              title: "Koppel bewijs en voer review uit",
              description:
                "Voeg documenten toe, pas validatiechecks toe en beheer revisiecycli met reviewers",
            },
            {
              title: "Keur goed en exporteer dossiers",
              description:
                "Rond goedkeuringen af en bereid gestructureerde records voor rapportage of kopersubmissie",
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
          detailPrimaryCta: "Demo plannen",
        },
        "esg-evidence-reporting-workspace": {
          pill: "ESG",
          title: "Arvenza ESG Bewijs- en Rapportagewerkruimte",
          summary:
            "Creëert een CSRD/ESRS-gerichte werkruimte voor bewijsbibliotheken, disclosure-eigenaarschap, hiatentracking en rapportagevoorbereiding—zodat corporate sustainability reporting op auditbare records draait",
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
            "Arvenza ESG Bewijs- en Rapportagewerkruimte structureert de bewijs-, eigenaarschaps- en readinessdiscipline die CSRD/ESRS-gerichte rapportage vereist. ESG-, finance- en complianceteams centraliseren documenten, disclosurevelden en goedkeuringsstappen in één werkruimte—ter verbetering van rapportagevoorbereiding en auditreadiness zonder materialiteitsbeoordeling of assurance te vervangen",
          solves: [
            "ESG-bewijs en disclosuredata zit verspreid over shared drives, e-mail en departementale tools—met zwakke koppeling aan rapportagevelden",
            "Eigenaarschap, hiaten en goedkeuringsstatus zijn onzichtbaar over disclosuregebieden, wat CSRD/ESRS-voorbereidingscycli vertraagt",
            "Revisiehistorie en brondocumentatie zijn incompleet wanneer auditors of interne reviewteams verdedigbare records opvragen",
          ],
          capabilities: [
            {
              title: "Bewijsbibliotheek en veldkoppeling",
              description:
                "Koppelt documenten en databronnen aan disclosurevelden, metrics en controlestappen",
            },
            {
              title: "Disclosureveldstructuur",
              description:
                "Organiseert ESRS/CSRD-gerichte datavelden met definities, eigenaren en updatecadans",
            },
            {
              title: "Eigenaarschap- en taakbeheer",
              description:
                "Wijst verantwoordelijkheden, deadlines en goedkeuringstaken toe over rapportageworkstreams",
            },
            {
              title: "Hiaten- en readinesstracking",
              description:
                "Maakt ontbrekende data, open vragen en voltooiingsstatus zichtbaar per disclosuregebied",
            },
            {
              title: "Goedkeurings- en revisieworkflow",
              description:
                "Beheert reviewcycli, sign-offs en revisienotities met traceerbare historie",
            },
            {
              title: "Dubbele materialiteitsrecordondersteuning",
              description:
                "Structureert inputs en bewijs gekoppeld aan materialiteitsbeoordeling en disclosurebeslissingen",
            },
            {
              title: "Cross-team samenwerkingsviews",
              description:
                "Stemt duurzaamheids-, finance-, legal- en operationsteams af op gedeelde rapportagerecords",
            },
            {
              title: "Rapportagevoorbereidingsdashboard",
              description:
                "Bundelt voortgang, prioriteiten en open bevindingen voor leadershipreview",
            },
          ],
          howItWorks: [
            {
              title: "Definieer disclosurescope en velden",
              description:
                "Koppel rapportagevereisten, veldeigenaarschap en bewijsverwachtingen aan de werkruimte",
            },
            {
              title: "Verzamel bewijs en datainputs",
              description:
                "Verzamel documenten, metrics en bronrecords met gekoppeld eigenaarschap en status",
            },
            {
              title: "Review, keur goed en sluit hiaten",
              description:
                "Voer goedkeuringsworkflows uit, volg revisies en los ontbrekende velden systematisch op",
            },
            {
              title: "Bereid rapportageklare dossiers voor",
              description:
                "Exporteer gestructureerde records, readiness-samenvattingen en bewijspakketten voor disclosurestappen",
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
          detailPrimaryCta: "Demo plannen",
        },
        "agri-climate-platform": {
          title: "Agri-Climate Platform",
          summary:
            "Verbindt landpercelen, agrarische activiteiten, berekeningsinputs en verificatiebewijs in één traceerbare werkruimte—voor klimaat-, landgebruik- en ketenprogramma's die verdedigbare veldrecords vereisen",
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
            "Agri-Climate Platform structureert landgebaseerde klimaat- en duurzaamheidsprogramma's waarin velddata, activiteitsrecords en verificatiebewijs aligned moeten blijven. Projectteams, leveranciers en adviseurs werken vanuit één recorddiscipline—ter versterking van traceerbaarheid van perceelniveau-inputs tot portfolioreadiness-signalen",
          solves: [
            "Agrarisch en landgebruikprojectdata fragmenteert over spreadsheets, veldnotities en leveranciersbestanden—zonder consistent perceelrecordmodel",
            "Berekeningsinputs en bewijs verliezen koppeling wanneer activiteitsrecords en ondersteunende documenten apart worden beheerd",
            "Verificatievoorbereiding legt hiaten bloot wanneer portfoliovoortgang en ontbrekend bewijs niet zichtbaar zijn voor projecteigenaren",
          ],
          capabilities: [
            {
              title: "Perceel- en landregister",
              description:
                "Registreert landpercelen, grenzen en eigenaarschap met gestructureerde metadata en updatecontroles",
            },
            {
              title: "Activiteits- en praktijkrecords",
              description:
                "Legt teelt, landgebruikswijzigingen en activiteitsdata vast met datumgestempelde recorddiscipline",
            },
            {
              title: "Berekeningsinputbeheer",
              description:
                "Organiseert emissie- en klimaatberekeningsinputs met methodologienotities en bronnen",
            },
            {
              title: "Bewijs- en documentkoppeling",
              description:
                "Koppelt veldbewijs, remote sensing-data en documenten aan activiteitsrecords",
            },
            {
              title: "Validatie- en kwaliteitscontrolepunten",
              description:
                "Past datakwaliteitschecks en reviewpunten toe vóór records berekeningsworkflows ingaan",
            },
            {
              title: "Verificatievoorbereidingsworkflow",
              description:
                "Volgt verificatievereisten, open hiaten en readiness-stappen in een gestructureerde flow",
            },
            {
              title: "Leveranciers- en boerderijniveau coördinatie",
              description:
                "Coördineert datacollectie over boerderijen en leveranciers met zichtbaar eigenaarschap",
            },
            {
              title: "Portfolioreadiness-dashboard",
              description:
                "Maakt programmavoortgang, bewijshiaten en prioriteitsacties zichtbaar op portfolioniveau",
            },
          ],
          howItWorks: [
            {
              title: "Registreer land en programmascope",
              description:
                "Definieer percelen, activiteiten, leveranciers en datavereisten voor het programma",
            },
            {
              title: "Verzamel velddata en bewijs",
              description:
                "Verzamel activiteitsrecords, berekeningsinputs en ondersteunende documenten in gekoppelde records",
            },
            {
              title: "Valideer en bereid berekeningen voor",
              description:
                "Voer kwaliteitschecks uit en stem inputs af op methodologie vóór berekeningsstappen",
            },
            {
              title: "Volg verificatiereadiness",
              description:
                "Monitor hiaten, rond reviewstappen af en houd het portefeuille-overzicht actueel",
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
          detailPrimaryCta: "Demo plannen",
        },
      },
    },
    detail: {
      backToSoftware: "Terug Naar Softwareoplossingen",
      whoSupportingNote:
        "Arvenza-platforms structureren data, bewijs en workflows—ze complementeren expertadvies en vervangen geen regelgevingsinterpretatie, assurance of juridisch oordeel",
      finalCta: {
        title: "Bespreek de juiste platformscope voor uw organisatie",
        description:
          "Deel uw regelgevingsblootstelling, datalandschap en operationele prioriteiten—wij stemmen module, toegangsmodel en rolloutpad af met uw team",
      },
    },
    finalCta: {
      title: "Definieer de digitale setup die uw complianceprogramma nodig heeft",
      description:
        "Of u zich voorbereidt op CBAM, EUDR, verpakkingsregels, productpaspoortvereisten of ESG-rapportage—wij beoordelen uw datastructuur en prioriteiten om de juiste Arvenza-werkruimte aan te bevelen",
      primaryCta: "Plan Een Gesprek",
      secondaryCta: "Neem Contact Op",
    },
  },
};
