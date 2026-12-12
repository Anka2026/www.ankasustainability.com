import type { JsonObject } from "@/lib/merge-messages";

export const nlSoftwarePortfolioPatch: JsonObject = {
  softwarePage: {
    portfolio: {
      title: "Arvenza Softwareportfolio",
      description:
        "Platforms die zijn ontworpen rond het dagelijkse compliancewerk van importeurs, exporteurs en producenten. Elk platform brengt uw datamodel, leveranciersopvolging, bewijsvoering en goedkeuringshistorie samen in één werkomgeving voor uw organisatie",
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
            "Eén console voor importteams: berekening van ingebedde emissies per CN-code en importregel, opvolging van leveranciersverklaringen, een vroege raming van de certificaatverplichting en voorbereiding van de CBAM-aangifte",
          modalVisualCaption:
            "CBAM Compliance Console-dashboard met het importportfolio, de status van leveranciersverklaringen en de voortgang van berekeningen",
          bullets: [
            "Overzicht van het importportfolio per CN-code",
            "Berekening van ingebedde emissies per importregel en per partij",
            "Verzameling van leveranciersverklaringen met validatiecontroles",
            "Raming van certificaatkosten en -verplichtingen",
            "Managementdashboard voor de voorbereiding op de aangifteperiode",
          ],
          screenshotAlt:
            "Arvenza CBAM Compliance Console met het importportfolio, de status van leveranciersdata en de voortgang van de CBAM-workflow",
          heroText:
            "Arvenza CBAM Compliance Console brengt CN-codes, leveranciersverklaringen, resultaten voor ingebedde emissies en de certificaatverplichting samen in één werkomgeving die is afgestemd op de importeur. Finance-, handels- en complianceteams werken met dezelfde rekenlogica, zien ontbrekende data op tijd en geven het management vóór de aangifteperiode een helder beeld van de voorbereiding. Het platform vervangt geen interpretatie van de regelgeving",
          solves: [
            "Een importportfolio telt honderden CN-codes en leveranciers, maar de CBAM-voorbereiding loopt nog via losse spreadsheets en e-mailverkeer",
            "Als elke importregel op een andere manier wordt gecontroleerd, sluiten de berekeningen van ingebedde emissies en het leveranciersbewijs niet meer op elkaar aan",
            "De certificaatverplichting en de kostenimpact bereiken besluitvormers vaak pas als de rapportagedeadline nadert en er weinig tijd voor beoordeling overblijft",
          ],
          capabilities: [
            {
              title: "Importportfolio en CN-codes in kaart",
              description:
                "Brengt producten binnen de scope, CN-codes en leveranciersrelaties samen in één portfoliooverzicht",
            },
            {
              title: "Berekeningen per partij en importregel",
              description:
                "Berekent ingebedde emissies voor alle importregels en partijen met dezelfde methodologische controles",
            },
            {
              title: "Verzameling van leveranciersverklaringen",
              description:
                "Brengt dataverzoeken aan leveranciers, hun antwoorden en de opvolging van ontbrekende velden samen in één traceerbare workflow",
            },
            {
              title: "Validatie tegen referentiedata",
              description:
                "Elke berekening doorloopt validatieregels en controles tegen referentiedata voordat ze voor rapportage wordt gebruikt",
            },
            {
              title: "Overzicht van de certificaatverplichting",
              description:
                "Toont het aantal certificaten, de kostenimpact en de geraamde verplichting in één scherm voor finance en management",
            },
            {
              title: "Ontbrekende data en status",
              description:
                "Toont per product en leverancier welke data ontbreekt, welke revisies openstaan en hoe ver de voorbereiding is",
            },
            {
              title: "Interne beoordeling",
              description:
                "Beheert beoordelingsstappen, notities en goedkeuringen in één workflow voordat resultaten naar de rapportage gaan",
            },
            {
              title: "Managementdashboard voor de voorbereiding",
              description:
                "Geeft het management een samenvatting van de voortgang van de CBAM-voorbereiding, de prioriteiten en de plekken waar het risico zich concentreert",
            },
          ],
          howItWorks: [
            {
              title: "Breng de importscope samen",
              description:
                "Breng CN-codes, leveranciers en importregels met hun verantwoordelijken in kaart in één CBAM-werkomgeving",
            },
            {
              title: "Verzamel en valideer leveranciersdata",
              description:
                "Verzamel verklaringen, voer referentiecontroles uit en volg ontbrekende velden gestructureerd op",
            },
            {
              title: "Bereken en volg de verplichting",
              description:
                "Voer berekeningen per partij uit en volg de certificaatverplichting samen met indicatoren voor datakwaliteit",
            },
            {
              title: "Beoordeel en bereid de rapportage voor",
              description:
                "Rond de interne beoordeling af en maak de berekeningsresultaten klaar voor de aangifteperiode",
            },
          ],
          whoItsFor: [
            "Import- en handelsteams",
            "Financeteams die de kostenimpact van CBAM beoordelen",
            "Complianceteams die toezien op consistente CBAM-berekeningen",
            "Inkoopteams die leveranciersverklaringen coördineren",
            "Bestuurders die zicht willen op de voorbereiding van het hele portfolio",
          ],
          outputs: [
            "Berekeningsresultaten per partij met validatienotities",
            "Logboeken van leveranciersopvolging en ontbrekende data",
            "Samenvattingen van de certificaatverplichting",
            "Vastlegging van interne beoordelingen en goedkeuringen",
            "Managementdashboards voor de voorbereiding",
          ],
          detailPrimaryCta: "Demo plannen",
        },
        "supplier-data-evidence-workflow": {
          pill: "Leveranciersdata",
          title: "Arvenza Leveranciersdata- en Bewijsworkflow",
          summary:
            "Vervangt leveranciersopvolging per e-mail door gestructureerde dataverzoeken, opvolging van ontbrekende velden, gekoppeld bewijs en een goedkeuringsworkflow. Ontworpen voor Scope 3, vragenlijsten van afnemers en complianceprogramma's in de toeleveringsketen",
          modalVisualCaption:
            "Werkomgeving voor leveranciersdata met de status van verzoeken, ontbrekende velden, bewijsbestanden en goedkeuringen",
          bullets: [
            "Dataverzoeken aan leveranciers op basis van sjablonen, met centrale verzameling van antwoorden",
            "Opvolging van ontbrekende velden met een verantwoordelijke en een deadline",
            "Bewijsbestanden gekoppeld aan antwoorden en controlestappen",
            "Vastlegging van revisies, goedkeuringen en audittrail",
            "Voortgangsoverzicht voor vragen van afnemers en compliancevragen",
          ],
          screenshotAlt:
            "Dashboard van de Arvenza Leveranciersdata- en Bewijsworkflow met de status van verzoeken en bewijsstukken",
          heroText:
            "De Arvenza Leveranciersdata- en Bewijsworkflow brengt het opvragen, valideren en goedkeuren van leveranciersdata samen op één plek. Duurzaamheids-, inkoop- en complianceteams laten losse e-mailwisselingen achter zich en werken met gestructureerde verzoeken: hiaten zijn zichtbaar, bewijs is gekoppeld aan het juiste veld en de goedkeuringshistorie blijft bewaard. Zo beantwoordt u Scope 3-programma's, audits van afnemers en datavragen vanuit wet- en regelgeving consistenter",
          solves: [
            "Als verzoeken, antwoorden en bewijs in e-mailthreads blijven hangen, ziet niemand wie op wat wacht en loopt het leveranciersdataprogramma vast",
            "Bij veel leveranciers raken ontbrekende velden en revisierondes uit beeld, waardoor zowel antwoorden aan afnemers als de compliancetijdlijn uitlopen",
            "Als documenten niet aan het juiste dataveld, de leverancier en de goedkeuringsstap zijn gekoppeld, is onduidelijk welk bewijs wat onderbouwt",
          ],
          capabilities: [
            {
              title: "Sjablonen voor gestructureerde dataverzoeken",
              description:
                "Verstuurt verzoeken consistent met standaardvelden die zijn afgestemd op het programma of de afnemer",
            },
            {
              title: "Verzameling van leveranciersantwoorden",
              description:
                "Verzamelt antwoorden met validatieregels, veldnotities en communicatiehistorie",
            },
            {
              title: "Opvolging van ontbrekende velden",
              description:
                "Toont onvolledige velden met verantwoordelijke, prioriteit en opvolgstatus in één paneel",
            },
            {
              title: "Beheer van bewijsbestanden",
              description:
                "Koppelt certificaten, verklaringen en ondersteunende bestanden aan verzoeken, velden en goedkeuringen",
            },
            {
              title: "Revisie- en goedkeuringsworkflow",
              description:
                "Beheert beoordeling, revisies en aftekening met een volledige audittrail",
            },
            {
              title: "Communicatiehistorie met leveranciers",
              description:
                "Bewaart verzoekhistorie, herinneringen en contact met leveranciers bij de bijbehorende datarecords",
            },
            {
              title: "Afstemming op programma's en afnemers",
              description:
                "Stemt het verzamelen van leveranciersdata af op Scope 3, CBAM, EUDR of specifieke eisen van afnemers",
            },
            {
              title: "Dashboard voor voortgang en volledigheid",
              description:
                "Toont voltooiingspercentages, open hiaten en goedkeuringsstatus voor managementreview",
            },
          ],
          howItWorks: [
            {
              title: "Definieer verzoekscope en sjablonen",
              description:
                "Leg per programma de leveranciersscope, verplichte velden, bewijsregels en verantwoordelijken vast",
            },
            {
              title: "Verstuur verzoeken en verzamel antwoorden",
              description:
                "Verstuur gestructureerde verzoeken, ontvang antwoorden en volg ontbrekende velden realtime",
            },
            {
              title: "Koppel bewijs en beoordeel",
              description:
                "Voeg documenten toe, pas validatiechecks toe en beheer revisiecycli met reviewers",
            },
            {
              title: "Keur goed en exporteer dossiers",
              description:
                "Rond goedkeuringen af en zet gestructureerde records klaar voor rapportage of aanlevering aan afnemers",
            },
          ],
          whoItsFor: [
            "Keten- en inkoopteams",
            "Duurzaamheidsteams die Scope 3-dataprogramma's uitvoeren",
            "Complianceteams die vragen van afnemers en toezichthouders beantwoorden",
            "Kwaliteitsteams die leveranciersverklaringen valideren",
            "Operationele teams die dataverzameling bij veel leveranciers coördineren",
          ],
          outputs: [
            "Leveranciersdatarecords met wijzigingshistorie per veld",
            "Logs voor ontbrekende velden en opvolging",
            "Bewijspakketten gekoppeld aan antwoorden",
            "Audittrail van goedkeuringen en revisies",
            "Voortgangsdashboards en exportbestanden",
          ],
          detailPrimaryCta: "Demo plannen",
        },
        "esg-evidence-reporting-workspace": {
          pill: "ESG",
          title: "Arvenza ESG Bewijs- en Rapportagewerkruimte",
          summary:
            "Brengt de bewijsbibliotheek, de verantwoordelijken per disclosureveld, de opvolging van hiaten en de voortgang van de CSRD/ESRS-rapportage samen in één werkomgeving, zodat uw duurzaamheidsverslag op controleerbare gegevens rust",
          modalVisualCaption:
            "ESG-rapportagewerkruimte met bewijsbibliotheek, verantwoordelijken per disclosureveld en voortgang",
          bullets: [
            "Bewijsbibliotheek gekoppeld aan disclosure- en datavelden",
            "Verantwoordelijkheden, taken en goedkeuringsworkflow voor rapportageteams",
            "Opvolging van hiaten en voortgang per disclosuregebied",
            "Vastlegging van dubbele materialiteit en dataverzameling",
            "Revisiehistorie en auditklare documentatie",
          ],
          screenshotAlt:
            "Dashboard van de Arvenza ESG Bewijs- en Rapportagewerkruimte met bewijsbibliotheek en voortgangspaneel",
          heroText:
            "De Arvenza ESG Bewijs- en Rapportagewerkruimte geeft CSRD/ESRS-rapportage de bewijsstructuur, de heldere rolverdeling en de voortgangsbewaking die ze vraagt. ESG-, finance- en complianceteams beheren documenten, disclosurevelden en goedkeuringsstappen op één plek. Het platform brengt orde in de rapportagevoorbereiding; het vervangt geen materialiteitsbeoordeling of assurance",
          solves: [
            "ESG-bewijs en disclosuredata staan verspreid over gedeelde schijven, e-mail en afdelingstools, waardoor onduidelijk is welk document welke disclosure onderbouwt",
            "Als niet zichtbaar is wie per disclosuregebied verantwoordelijk is, wat ontbreekt en wat is goedgekeurd, loopt de CSRD/ESRS-voorbereiding uit",
            "Vragen auditors of interne beoordelaars om gegevens met een aantoonbare bron, dan blijken revisiehistorie en onderliggende documenten onvolledig",
          ],
          capabilities: [
            {
              title: "Bewijsbibliotheek en veldkoppeling",
              description:
                "Koppelt documenten en databronnen aan disclosurevelden, kengetallen en controlestappen",
            },
            {
              title: "Structuur van disclosurevelden",
              description:
                "Definieert ESRS/CSRD-datavelden en legt per veld de verantwoordelijke en de updatefrequentie vast",
            },
            {
              title: "Verantwoordelijkheden en taken",
              description:
                "Wijst verantwoordelijkheden, deadlines en goedkeuringstaken toe binnen alle rapportagestromen",
            },
            {
              title: "Hiaten en voortgang",
              description:
                "Maakt ontbrekende data, open vragen en voltooiingsstatus zichtbaar per disclosuregebied",
            },
            {
              title: "Goedkeurings- en revisieworkflow",
              description:
                "Beheert beoordelingsrondes, aftekeningen en revisienotities met een traceerbare historie",
            },
            {
              title: "Vastlegging van dubbele materialiteit",
              description:
                "Ordent de input en het bewijs bij de materialiteitsbeoordeling en de keuzes over disclosures",
            },
            {
              title: "Samenwerking tussen afdelingen",
              description:
                "Laat duurzaamheid, finance, juridische zaken en operations werken met dezelfde rapportagegegevens",
            },
            {
              title: "Dashboard voor de rapportagevoorbereiding",
              description:
                "Bundelt voortgang, prioriteiten en openstaande bevindingen in één overzicht voor de directie",
            },
          ],
          howItWorks: [
            {
              title: "Definieer disclosurescope en velden",
              description:
                "Leg rapportagevereisten, verantwoordelijken per veld en bewijsverwachtingen vast in de werkruimte",
            },
            {
              title: "Verzamel bewijs en data",
              description:
                "Verzamel documenten, kengetallen en brongegevens, elk met een duidelijke verantwoordelijke en status",
            },
            {
              title: "Beoordeel, keur goed en dicht hiaten",
              description:
                "Voer goedkeuringsworkflows uit, volg revisies en los ontbrekende velden systematisch op",
            },
            {
              title: "Bereid rapportageklare dossiers voor",
              description:
                "Exporteer gestructureerde gegevens, voortgangssamenvattingen en bewijspakketten voor gebruik in het disclosureproces",
            },
          ],
          whoItsFor: [
            "ESG- en duurzaamheidsrapportageteams",
            "Organisaties die CSRD/ESRS-disclosure voorbereiden",
            "Financeteams die data voor de duurzaamheidsrapportage coördineren",
            "Compliance- en juridische teams die het bewijs voor disclosures beheren",
            "Consultants die dubbele materialiteit en rapportagevoorbereiding ondersteunen",
          ],
          outputs: [
            "Bewijsbibliotheken gekoppeld aan disclosurevelden",
            "Overzichten van verantwoordelijkheden en taken",
            "Hiatenanalyses en voortgangsdashboards",
            "Audittrail van revisies en goedkeuringen",
            "Exporteerbare pakketten voor de rapportagevoorbereiding",
          ],
          detailPrimaryCta: "Demo plannen",
        },
        "agri-climate-platform": {
          title: "Agri-Climate Platform",
          summary:
            "Brengt landpercelen, landbouwactiviteiten, berekeningsinput en verificatiebewijs samen in één werkomgeving. Ontworpen voor klimaat-, landgebruik- en ketenprogramma's die betrouwbare veldgegevens vereisen",
          modalVisualCaption:
            "Werkomgeving van het Agri-Climate Platform met perceelgegevens, activiteiten en de voorbereiding op verificatie",
          bullets: [
            "Vastlegging van percelen en landgebruiksactiviteiten",
            "Berekeningsinput gekoppeld aan methodologie en bewijs",
            "Documenten en veldbewijs in één overzicht",
            "Voorbereiding op verificatie en opvolging van hiaten",
            "Dashboard voor voortgang en gereedheid op portfolioniveau",
          ],
          screenshotAlt:
            "Agri-Climate Platform-interface met perceelgegevens en de workflow voor verificatievoorbereiding",
          heroText:
            "Agri-Climate Platform structureert klimaat- en duurzaamheidsprogramma's op het land, waarin velddata, activiteitsgegevens en verificatiebewijs met elkaar in lijn moeten blijven. Projectteams, leveranciers en adviseurs werken volgens dezelfde registratiestandaard, zodat elke stap van perceelinput tot gereedheid van het portfolio te herleiden is. Het platform vervangt geen technisch oordeel bij verificatie",
          solves: [
            "Projectdata over landbouw en landgebruik is versnipperd over spreadsheets, veldnotities en leveranciersbestanden, zonder een consistent registratiemodel per perceel",
            "Als activiteitsgegevens en onderliggende documenten apart worden beheerd, raken berekeningsinput en bewijs van elkaar los",
            "Zien projecteigenaren de voortgang van het portfolio en ontbrekend bewijs niet, dan komen hiaten pas bij de voorbereiding op verificatie aan het licht",
          ],
          capabilities: [
            {
              title: "Perceel- en landregister",
              description:
                "Registreert percelen, perceelgrenzen en eigendom met gestructureerde metadata en gecontroleerde updates",
            },
            {
              title: "Activiteiten en teeltpraktijken",
              description:
                "Legt teelt, wijzigingen in landgebruik en activiteitsdata vast, elke registratie met datum",
            },
            {
              title: "Beheer van berekeningsinput",
              description:
                "Ordent de input voor emissie- en klimaatberekeningen met methodologische toelichting en bronnen",
            },
            {
              title: "Bewijs- en documentkoppeling",
              description:
                "Koppelt veldbewijs, remote sensing-data en documenten aan activiteitsgegevens",
            },
            {
              title: "Validatie- en kwaliteitscontrolepunten",
              description:
                "Voert datakwaliteitscontroles en beoordelingsmomenten uit voordat gegevens in de berekening worden gebruikt",
            },
            {
              title: "Workflow voor verificatievoorbereiding",
              description:
                "Volgt verificatie-eisen, openstaande hiaten en voorbereidende stappen in een gestructureerde workflow",
            },
            {
              title: "Coördinatie met boerderijen en leveranciers",
              description:
                "Coördineert de dataverzameling bij boerderijen en leveranciers, met een duidelijke verantwoordelijke per taak",
            },
            {
              title: "Dashboard voor portfoliogereedheid",
              description:
                "Toont programmavoortgang, ontbrekend bewijs en prioritaire acties op portfolioniveau",
            },
          ],
          howItWorks: [
            {
              title: "Leg percelen en programmascope vast",
              description:
                "Definieer percelen, activiteiten, leveranciers en datavereisten voor het programma",
            },
            {
              title: "Verzamel velddata en bewijs",
              description:
                "Verzamel activiteitsgegevens, berekeningsinput en onderliggende documenten in onderling gekoppelde dossiers",
            },
            {
              title: "Valideer en bereid berekeningen voor",
              description:
                "Voer kwaliteitscontroles uit en stem de input af op de methodologie voordat u gaat rekenen",
            },
            {
              title: "Volg de gereedheid voor verificatie",
              description:
                "Bewaak hiaten, rond beoordelingsstappen af en houd het portfoliooverzicht actueel",
            },
          ],
          whoItsFor: [
            "Agrarische keten- en inkoopteams",
            "Duurzaamheidsteams die klimaatprogramma's voor landgebruik uitvoeren",
            "Projectontwikkelaars die verificatiedocumentatie voorbereiden",
            "Adviseurs die MRV en het verzamelen van velddata ondersteunen",
            "Organisaties die agrarische portfolio's met meerdere locaties beheren",
          ],
          outputs: [
            "Exports van perceel- en activiteitsgegevens",
            "Documentatie van berekeningsinput en methodologie",
            "Bewijspakketten gekoppeld aan veldrecords",
            "Hiatenrapporten voor de verificatievoorbereiding",
            "Dashboards voor portfoliogereedheid",
          ],
          detailPrimaryCta: "Demo plannen",
        },
      },
    },
    detail: {
      backToSoftware: "Terug Naar Softwareoplossingen",
      whoSupportingNote:
        "Arvenza-platforms structureren data, bewijs en workflows en werken samen met deskundig advies. Ze vervangen geen interpretatie van regelgeving, assurance of juridisch oordeel",
      finalCta: {
        title: "Bespreek de juiste platformscope voor uw organisatie",
        description:
          "Vertel ons welke regelgeving op u van toepassing is, hoe uw data is georganiseerd en wat uw operationele prioriteiten zijn. Samen met uw team bepalen we de juiste module, het toegangsmodel en het uitrolplan",
      },
    },
    finalCta: {
      title: "Bepaal samen met ons de digitale inrichting die uw complianceprogramma nodig heeft",
      description:
        "Of u zich nu voorbereidt op CBAM, EUDR, de PPWR-verpakkingsregels, het Digital Product Passport of ESG-rapportage: wij beoordelen uw datastructuur en prioriteiten en adviseren het Arvenza-platform dat bij u past",
      primaryCta: "Plan Een Gesprek",
      secondaryCta: "Neem Contact Op",
    },
  },
};
