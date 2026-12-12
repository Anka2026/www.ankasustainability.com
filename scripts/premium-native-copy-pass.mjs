/**
 * Premium native copy pass — exact string replacements for TR/EN/NL public copy.
 * Skips EN/NL sectors* and resources* patches (AGENTS.md).
 * Preserves JSON formatting (text-level replace, no re-stringify).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** @type {{ file: string, locale: string, key: string, old: string, new: string, reason: string }[]} */
const FIXES = [
  // ——— Demo CTAs ———
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage.portfolio.actions.requestDemo",
    old: "Demo Talep Edin",
    new: "Demo Planla",
    reason: "Canonical Demo CTA",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage.portfolio.demoMailSubject",
    old: "Demo Talebi - {product}",
    new: "Demo Planlama - {product}",
    reason: "Align mailto with Demo Planla",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage.portfolio.demoMailBody",
    old: "Merhaba, {product} için demo talep etmek istiyorum",
    new: "Merhaba, {product} için demo planlamak istiyorum",
    reason: "Align mailto with Demo Planla",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "contactPage.form.opt3Title",
    old: "Yazılım ve Demo Talepleri",
    new: "Yazılım ve Demo Planlama",
    reason: "Align contact interest with Demo Planla",
  },
  {
    file: "src/messages/en.json",
    locale: "en",
    key: "softwarePage.portfolio.actions.requestDemo",
    old: "Request a Demo",
    new: "Book a Demo",
    reason: "Canonical Demo CTA",
  },
  {
    file: "src/messages/en.json",
    locale: "en",
    key: "softwarePage.portfolio.demoMailSubject",
    old: "Demo Request - {product}",
    new: "Demo Booking - {product}",
    reason: "Align mailto with Book a Demo",
  },
  {
    file: "src/messages/en.json",
    locale: "en",
    key: "softwarePage.portfolio.demoMailBody",
    old: "Hello, I would like to request a demo for {product}",
    new: "Hello, I would like to book a demo for {product}",
    reason: "Align mailto with Book a Demo",
  },
  {
    file: "src/messages/nl.json",
    locale: "nl",
    key: "softwarePage.portfolio.actions.requestDemo",
    old: "Demo Aanvragen",
    new: "Demo plannen",
    reason: "Canonical Demo CTA",
  },
  {
    file: "src/messages/nl.json",
    locale: "nl",
    key: "softwarePage.portfolio.demoMailSubject",
    old: "Demoaanvraag - {product}",
    new: "Demo plannen - {product}",
    reason: "Align mailto with Demo plannen",
  },
  {
    file: "src/messages/nl.json",
    locale: "nl",
    key: "softwarePage.portfolio.demoMailBody",
    old: "Hallo, ik wil graag een demo aanvragen voor {product}",
    new: "Hallo, ik wil graag een demo plannen voor {product}",
    reason: "Align mailto with Demo plannen",
  },
  {
    file: "src/messages/patches/tr.softwarePortfolio.ts",
    locale: "tr",
    key: "portfolio.requestDemo+detailPrimaryCta",
    old: "Demo Talep Et",
    new: "Demo Planla",
    reason: "Canonical Demo CTA (all portfolio occurrences)",
  },
  {
    file: "src/messages/patches/tr.softwareShowcase.ts",
    locale: "tr",
    key: "hero.primaryCta+detailPrimaryCta",
    old: "Demo planlayın",
    new: "Demo Planla",
    reason: "Canonical Demo CTA",
  },
  {
    file: "src/messages/patches/tr.softwareExpansion.ts",
    locale: "tr",
    key: "detailPrimaryCta",
    old: "Demo planlayın",
    new: "Demo Planla",
    reason: "Canonical Demo CTA",
  },
  {
    file: "src/messages/patches/en.softwarePortfolio.ts",
    locale: "en",
    key: "portfolio.requestDemo+detailPrimaryCta",
    old: "Request a Demo",
    new: "Book a Demo",
    reason: "Canonical Demo CTA",
  },
  {
    file: "src/messages/patches/en.softwareShowcase.ts",
    locale: "en",
    key: "hero.primaryCta+detailPrimaryCta",
    old: "Book a demo",
    new: "Book a Demo",
    reason: "Canonical capitalization",
  },
  {
    file: "src/messages/patches/en.softwareExpansion.ts",
    locale: "en",
    key: "detailPrimaryCta",
    old: "Book a demo",
    new: "Book a Demo",
    reason: "Canonical capitalization",
  },
  {
    file: "src/messages/patches/nl.softwarePortfolio.ts",
    locale: "nl",
    key: "portfolio.requestDemo+detailPrimaryCta",
    old: "Demo Aanvragen",
    new: "Demo plannen",
    reason: "Canonical Demo CTA",
  },
  {
    file: "src/messages/patches/nl.softwareShowcase.ts",
    locale: "nl",
    key: "hero.primaryCta+detailPrimaryCta",
    old: "Plan een demo",
    new: "Demo plannen",
    reason: "Canonical Demo CTA",
  },
  {
    file: "src/messages/patches/nl.softwareExpansion.ts",
    locale: "nl",
    key: "detailPrimaryCta",
    old: "Plan een demo",
    new: "Demo plannen",
    reason: "Canonical Demo CTA",
  },

  // ——— Banned Mimari / tamamlayıcı / uçtan uca / çekirdek ———
  {
    file: "src/messages/patches/tr.softwareShowcase.ts",
    locale: "tr",
    key: "home.software.moreLabel",
    old: "Tamamlayıcı modüller",
    new: "Ek çalışma alanları",
    reason: "Banned tamamlayıcı",
  },
  {
    file: "src/messages/patches/tr.softwareShowcase.ts",
    locale: "tr",
    key: "softwarePage.foundations.title",
    old: "Her Üründe Denetime Dayanıklı Mimari",
    new: "Her Üründe Denetime Dayanıklı Altyapı",
    reason: "Banned Mimari",
  },
  {
    file: "src/messages/patches/tr.softwareShowcase.ts",
    locale: "tr",
    key: "softwarePage.foundations.items[1].title",
    old: "Uçtan Uca Denetim İzi",
    new: "Kesintisiz Denetim İzi",
    reason: "Banned uçtan uca filler",
  },
  {
    file: "src/messages/patches/tr.softwareShowcase.ts",
    locale: "tr",
    key: "softwarePage.foundations.items[2].description",
    old: "Alıcı, tedarikçi, inceleyici ve yönetici rolleri ayrıdır; her kuruluşun verisi çok kiracılı mimaride yalıtılır",
    new: "Alıcı, tedarikçi, inceleyici ve yönetici rolleri ayrıdır; her kuruluşun verisi çok kiracılı yapıda yalıtılır",
    reason: "Banned mimari",
  },
  {
    file: "src/messages/patches/en.softwareShowcase.ts",
    locale: "en",
    key: "softwarePage.foundations.title",
    old: "Audit-ready architecture in every product",
    new: "Audit-ready infrastructure in every product",
    reason: "Align with TR Altyapı; drop architecture jargon",
  },
  {
    file: "src/messages/patches/en.softwareShowcase.ts",
    locale: "en",
    key: "softwarePage.foundations.items[1].title",
    old: "End-to-end audit trail",
    new: "Unbroken audit trail",
    reason: "Drop end-to-end filler; match hero language",
  },
  {
    file: "src/messages/patches/en.softwareShowcase.ts",
    locale: "en",
    key: "softwarePage.foundations.items[2].description",
    old: "Buyer, supplier, reviewer and administrator roles are separated; each organisation's data is isolated in a multi-tenant architecture",
    new: "Buyer, supplier, reviewer and administrator roles are separated; each organisation's data is isolated in a multi-tenant structure",
    reason: "Drop architecture jargon",
  },
  {
    file: "src/messages/patches/nl.softwareShowcase.ts",
    locale: "nl",
    key: "softwarePage.foundations.title",
    old: "Auditbestendige architectuur in elk product",
    new: "Auditbestendige infrastructuur in elk product",
    reason: "Align with TR Altyapı",
  },
  {
    file: "src/messages/patches/nl.softwareShowcase.ts",
    locale: "nl",
    key: "softwarePage.foundations.items[2].description",
    old: "Koper-, leveranciers-, reviewer- en beheerdersrollen zijn gescheiden; de data van elke organisatie is geïsoleerd in een multi-tenant architectuur",
    new: "Koper-, leveranciers-, reviewer- en beheerdersrollen zijn gescheiden; de data van elke organisatie is geïsoleerd in een multi-tenant structuur",
    reason: "Drop architectuur jargon",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "home.software.portfolioSupport",
    old: "Beş çekirdek çözüm; Avrupa uyum ve operasyon gerçeklerine göre hizalanır ve danışmanlık çalışma modelinizle aynı ritimde ilerler",
    new: "Beş ana çözüm; Avrupa uyum ve operasyon gerçeklerine göre hizalanır ve danışmanlık çalışma modelinizle aynı ritimde ilerler",
    reason: "Banned Çekirdek Ürün / çekirdek",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesPage.landing.services.reportingEsg.outputs[1]",
    old: "Disclosure mimarisi ve raporlama planı",
    new: "Açıklama yapısı ve raporlama planı",
    reason: "English Disclosure + banned Mimari",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage.detail.whoSupportingNote",
    old: "Dijital altyapı tamamlayıcıdır; veri ve kanıt akışını daha yönetilebilir kılar—uzman danışmanlığın yerini almaz",
    new: "Dijital altyapı destek katmanıdır; veri ve kanıt akışını yönetilebilir kılar—uzman danışmanlığın yerini almaz",
    reason: "Banned tamamlayıcı",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesPage...certification.benchmark.tools.card.bullets",
    old: "Portföy ve hazırlık çalışmaları boyunca uçtan uca görünürlük",
    new: "Portföy ve hazırlık boyunca tek bakışta görünürlük",
    reason: "Banned uçtan uca",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage...dpp.capabilities[0].title",
    old: "Ürün Veri Mimarisi",
    new: "Ürün Veri Yapısı",
    reason: "Banned Mimari",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage...dpp.bullets",
    old: "Ürün veri mimarisi",
    new: "Ürün veri yapısı",
    reason: "Banned mimari",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage...dpp.solves[0]",
    old: "Pasaport kapsamındaki gereklilikler için tutarlı bir ürün veri mimarisine ihtiyaç vardır",
    new: "Pasaport gereklilikleri için tutarlı bir ürün veri yapısı gerekir",
    reason: "Banned mimari + calque cleanup",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage...dpp.modalWhatFor",
    old: "Ürün veri yapısı, malzeme bilgileri, tedarik zinciri kayıtları, teknik dokümanlar, uygunluk beyanları ve pazar bazlı veri ihtiyaçlarının DPP mantığına göre tek bir çalışma düzeninde takip edilmesi için kullanılır",
    new: "Ürün veri yapısını, malzeme bilgilerini, tedarik zinciri kayıtlarını, teknik dokümanları, uygunluk beyanlarını ve pazara özel veri ihtiyaçlarını DPP mantığına göre tek çalışma düzeninde izlemek için kullanılır",
    reason: "Rewrite noun pile (after mimari→yapı pass)",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage...dpp.howItWorks[0].title",
    old: "Pasaport Yüzeyini Kapsamlandırın",
    new: "Pasaport kapsamını netleştirin",
    reason: "Calque of Scope the passport surface",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesPage...productCircularity.howWeWorkSteps[0]",
    old: "Amaç/kapsamı ve ürün veri mimarisini tanımlarız",
    new: "Amaç, kapsam ve ürün veri yapısını tanımlarız",
    reason: "Banned mimari",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesPage...reportingEsg.tools.bullets",
    old: "Daha net ürün veri ve kayıt mimarisi",
    new: "Daha net ürün veri ve kayıt yapısı",
    reason: "Banned mimari",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesPage...productCircularity.tools.bullets",
    old: "Karmaşık ürün setleri için veri ve kayıt mimarisi",
    new: "Karmaşık ürün setleri için veri ve kayıt yapısı",
    reason: "Banned mimari",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesPage...productCircularity.digital.body",
    old: "LCA, EPD ve ürün düzeyindeki çalışma; Dijital Ürün Pasaportu beklentileriyle uyumlu ürün verisi, teknik kayıtlar ve izlenebilirlikle tek bir mimaride tutulur; ANKA teknik dosya danışmanlığınızla aynı çizgide ilerletilir.",
    new: "LCA, EPD ve ürün düzeyindeki çalışma; Dijital Ürün Pasaportu beklentileriyle uyumlu ürün verisi, teknik kayıtlar ve izlenebilirlik tek yapıda tutulur; ANKA teknik dosya danışmanlığınızla aynı çizgide ilerler.",
    reason: "Banned mimari; light voice cleanup",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "pcos.risks.table.subtitle",
    old: "Önem ve kategori kural odaklıdır; efektif tarih ve ülke overlay’leri mimaride birinci sınıftır.",
    new: "Önem ve kategori kural odaklıdır; yürürlük tarihi ve ülke katmanları veri modelinin merkezindedir.",
    reason: "Banned mimari + overlay calque",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "pcos.markets.card.title",
    old: "Pazar overlay’leri",
    new: "Pazar katmanları",
    reason: "English overlay in TR UI",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "pcos.markets.card.description",
    old: "Ulusal nüansları ürün sayfalarına gömmeden ülke overlay’leri ekleyin.",
    new: "Ulusal nüansları ürün sayfalarına gömmeden ülke katmanları ekleyin.",
    reason: "English overlay",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "pcos.markets.subtitle",
    old: "Pazar kapsamını yönetin ve ulusal EPR/administratif nüanslar için overlay alanlarını saklayın.",
    new: "Pazar kapsamını yönetin ve ulusal EPR/idari nüanslar için katman alanlarını saklayın.",
    reason: "overlay + administratif calque",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "pcos.markets.note",
    old: "Overlay’ler pazar bazında eklenir; çekirdek PPWR yapısı dağılmaz.",
    new: "Katmanlar pazar bazında eklenir; PPWR ana yapısı dağılmaz.",
    reason: "Banned çekirdek + overlay",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "pcos.markets.step.description",
    old: "Pazarları aktif edin ve yerel nüanslar için overlay notları ekleyin.",
    new: "Pazarları aktif edin ve yerel nüanslar için katman notları ekleyin.",
    reason: "English overlay",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "pcos.catalogs.subtitle",
    old: "Kataloglar, overlay’ler ve efektif tarih değerlendirme",
    new: "Kataloglar, katmanlar ve yürürlük tarihi değerlendirmesi",
    reason: "overlay + efektif calque",
  },

  // ——— Mistranslation / English left in TR ———
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage...cbam-compliance-console.capabilities[0].title",
    old: "Topluma Hazır Hesaplama Görünümü",
    new: "Toplu Hesaba Hazır Görünüm",
    reason: "Batch-ready mistranslated as Topluma (society)",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage...cbam-calculation-engine.bullets",
    old: "Buyer review, onay ve revizyon akışı",
    new: "Alıcı inceleme, onay ve revizyon akışı",
    reason: "English left in TR",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage...cbam-calculation-engine.modalWhatFor",
    old: "Platform; ürün, tesis, CN kodu, raporlama yılı, üretim verisi, elektrik tüketimi, öncül girdiler, hurda bilgileri ve kanıt dokümanlarını düzenli bir CBAM veri modeli altında toplar. Buyer ve supplier taraflarının aynı akış üzerinde çalışmasını sağlayarak veri toplama, inceleme, revizyon ve rapor hazırlama süreçlerini daha kontrollü hale getirir",
    new: "Platform; ürün, tesis, CN kodu, raporlama yılı, üretim verisi, elektrik tüketimi, öncül girdiler, hurda bilgileri ve kanıt dokümanlarını düzenli bir CBAM veri modeli altında toplar. Alıcı ve tedarikçi tarafları aynı akışta çalışır; veri toplama, inceleme, revizyon ve rapor hazırlama daha kontrollü yürür",
    reason: "English Buyer/supplier; calqued close",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage...cbam-compliance-console.screenshotAlt",
    old: "CBAM Compliance Console dashboard interface showing emissions, supplier exposure, and CBAM workflow monitoring",
    new: "Emisyonlar, tedarikçi maruziyeti ve CBAM iş akışı izlemesini gösteren CBAM Compliance Console paneli",
    reason: "English alt on TR page",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "softwarePage...dpp.screenshotAlt",
    old: "Digital Product Passport Platform dashboard showing product portfolio, passport completion, supplier compliance, market readiness and launch preparation",
    new: "Ürün portföyü, pasaport tamamlanma durumu, tedarikçi uyumu, pazar hazırlığı ve lansman hazırlığını gösteren Digital Product Passport Platform paneli",
    reason: "English alt on TR page",
  },
  {
    file: "src/messages/nl.json",
    locale: "nl",
    key: "softwarePage...cbam-compliance-console.screenshotAlt",
    old: "CBAM Compliance Console dashboard interface showing emissions, supplier exposure, and CBAM workflow monitoring",
    new: "Dashboard van CBAM Compliance Console met emissies, leveranciersblootstelling en CBAM-workflowbewaking",
    reason: "English alt on NL page",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesPage.areas.cards.regulatorySupplyChain.body",
    old: "PPWR, ESPR, EUDR, CSDDD, REACH ve alıcı veri talepleri için tedarik zinciri verisini, menşe ve izlenebilirlik kayıtlarını kontrol edilebilir bir uyum ritmine taşıyoruz. Green claims ve pazar beyanlarında kanıt ve açıklama düzenini güçlendiriyoruz.",
    new: "PPWR, ESPR, EUDR, CSDDD, REACH ve alıcı veri talepleri için tedarik zinciri verisini, menşe ve izlenebilirlik kayıtlarını kontrol edilebilir bir uyum ritmine taşıyoruz. Yeşil beyanlar ve pazar iddialarında kanıt ile açıklama düzenini güçlendiriyoruz.",
    reason: "English Green claims in TR body",
  },

  // ——— About page English leftovers ———
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "aboutPage.companyDetails.name.label",
    old: '"label": "Company Name"',
    new: '"label": "Şirket Adı"',
    reason: "English label on TR about page",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "aboutPage.companyDetails.base.label",
    old: '"label": "Base"',
    new: '"label": "Merkez"',
    reason: "English label on TR about page",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "aboutPage.companyDetails.base.value",
    old: '"value": "Utrecht, Netherlands"',
    new: '"value": "Utrecht, Hollanda"',
    reason: "English value on TR about page",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "aboutPage.companyDetails.founder.label",
    old: '"label": "Founder"',
    new: '"label": "Kurucu"',
    reason: "English label on TR about page",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "aboutPage.companyDetails.focus.label",
    old: '"label": "International Focus"',
    new: '"label": "Uluslararası Odak"',
    reason: "English label on TR about page",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "aboutPage.companyDetails.focus.value",
    old: "Europe-facing sustainability and compliance advisory",
    new: "Avrupa odaklı sürdürülebilirlik ve uyum danışmanlığı",
    reason: "English value on TR about page",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "aboutPage.companyDetails.digital.label",
    old: '"label": "Digital Orientation"',
    new: '"label": "Dijital Yönelim"',
    reason: "English label on TR about page",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "aboutPage.companyDetails.digital.value",
    old: "Consulting supported by software and digital tools",
    new: "Yazılım ve dijital araçlarla desteklenen danışmanlık",
    reason: "English value on TR about page",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "aboutPage.companyDetails.linkedin.label",
    old: '"label": "LinkedIn Presence"',
    new: '"label": "LinkedIn Varlığı"',
    reason: "English label on TR about page",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "aboutPage.companyDetails.linkedin.value",
    old: "Company LinkedIn page available",
    new: "Şirket LinkedIn sayfası mevcut",
    reason: "English value on TR about page",
  },

  // ——— CBAM (SKDM) first mentions + beyan sahibi ———
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesMegaMenu.subtopics.carbonClimate.i2",
    old: '"i2": "CBAM"',
    new: '"i2": "CBAM (SKDM)"',
    reason: "First-touch nav CBAM form",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "home.proof.items[2]",
    old: "CBAM, CSRD, LCA, EPD, PPWR ve DPP Odaklı Proje Altyapısı",
    new: "CBAM (SKDM), CSRD, LCA, EPD, PPWR ve DPP Odaklı Proje Altyapısı",
    reason: "Homepage first CBAM mention",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "home.projectApproaches.c1.title",
    old: "CBAM Hazırlık ve Tedarikçi Veri Yönetimi",
    new: "CBAM (SKDM) Hazırlık ve Tedarikçi Veri Yönetimi",
    reason: "High-visibility first-touch CBAM",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "home.projectApproaches.c1.linkAria",
    old: "CBAM Hazırlık ve Tedarikçi Veri Yönetimi hizmetini inceleyin",
    new: "CBAM (SKDM) Hazırlık ve Tedarikçi Veri Yönetimi hizmetini inceleyin",
    reason: "Match title CBAM (SKDM)",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "home.servicesOverview.c2.body",
    old: "GHG Protocol envanterleri, ISO 14064-1 kurumsal ayak izi, ISO 14067 ürün karbonu, CBAM raporlaması ve azaltım önceliklerini; yöntem, varsayım ve kanıtın savunulabilir kalması için birlikte düzenleriz.",
    new: "GHG Protocol envanterleri, ISO 14064-1 kurumsal karbon ayak izi, ISO 14067 ürün karbon ayak izi, CBAM (SKDM) raporlaması ve azaltım önceliklerini; yöntem, varsayım ve kanıtın savunulabilir kalması için birlikte düzenleriz.",
    reason: "Footprint shorthand + CBAM (SKDM)",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesPage.areas.cards.carbonClimate.body",
    old: "Kurumsal ve ürün karbon ayak izi, SKDM/CBAM, su ayak izi ve iklim riski çalışmalarında veri sınırı, metodoloji ve raporlama hazırlığını birlikte kuruyoruz. Dekarbonizasyon yol haritası ve azaltım önceliklerini operasyon ve yatırım kararlarıyla hizalıyoruz.",
    new: "Kurumsal ve ürün karbon ayak izi, CBAM (SKDM), su ayak izi ve iklim riski çalışmalarında veri sınırını, metodolojiyi ve raporlama hazırlığını birlikte kuruyoruz. Dekarbonizasyon yol haritası ile azaltım önceliklerini operasyon ve yatırım kararlarına bağlarız.",
    reason: "CBAM (SKDM) order; less calqued close",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesPage...carbonClimate.benchmark.hero.title",
    old: "Karbon yönetimi, CBAM ve iklim geçişi için danışmanlık",
    new: "Karbon yönetimi, CBAM (SKDM) ve iklim geçişi için danışmanlık",
    reason: "Service hero first CBAM mention",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesPage...carbonClimate.benchmark.hero.text",
    old: "ANKA; GHG Protocol ve ISO 14064-1 beklentileriyle sera gazı envanterlerini, ISO 14067 ile ürün bazlı karbon çalışmalarını, CBAM ve AB SKDM raporlama döngüsünü net veri sınırları ve hesaplama mantığı üzerinden düzenler. Pazarınız için anlamlıysa ISO 14046 su ayak izi çalışmalarını aynı çerçeveye alırız. Veri toplama, varsayım kayıtları ve rapor sonuçları teknik dosyada izlenebilir kalır; azaltım ve uyum adımlarını yönetim dilinde önceliklendirip operasyon ve yatırım kararlarıyla hizalarız.",
    new: "ANKA; GHG Protocol ve ISO 14064-1 beklentileriyle sera gazı envanterlerini, ISO 14067 ile ürün karbon ayak izi çalışmalarını, CBAM (SKDM) raporlama döngüsünü net veri sınırları ve hesaplama mantığı üzerinden düzenler. Pazarınız için anlamlıysa ISO 14046 su ayak izi çalışmalarını aynı çerçeveye alırız. Veri toplama, varsayım kayıtları ve rapor sonuçları teknik dosyada izlenebilir kalır; azaltım ve uyum adımlarını yönetim dilinde önceliklendirip operasyon ve yatırım kararlarına bağlarız.",
    reason: "CBAM (SKDM) once; ürün karbon ayak izi",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesPage...carbonClimate.support.intro",
    old: "Karbon ve CBAM çalışmalarını; veri, kanıt ve kontrol mantığıyla daha yönetilebilir, izlenebilir ve denetime hazırlanabilir bir yapıya taşırız.",
    new: "Karbon yönetimi ve CBAM (SKDM) çalışmalarını veri, kanıt ve kontrol disipliniyle yönetilebilir, izlenebilir ve denetime hazır bir yapıya taşırız.",
    reason: "denetime hazırlanabilir calque + CBAM (SKDM)",
  },
  {
    file: "src/messages/tr.json",
    locale: "tr",
    key: "servicesPage...carbonClimate.outputs.intro",
    old: "Süreç sonunda yalnızca hesaplama sonucu değil; kurum içinde izlenebilir, açıklanabilir ve denetime hazırlanabilir bir veri, varsayım ve kanıt düzeni oluşur.",
    new: "Süreç sonunda yalnızca hesap sonucu değil; kurum içinde izlenebilir, açıklanabilir ve denetime hazır bir veri, varsayım ve kanıt düzeni oluşur.",
    reason: "Calqued denetime hazırlanabilir",
  },
  {
    file: "src/messages/patches/tr.softwareShowcase.ts",
    locale: "tr",
    key: "home.software.description",
    old: "CBAM gömülü emisyon hesabından PPWR ambalaj uyumuna, EUDR özen yükümlülüğünden dijital ürün pasaportuna—Arvenza, mevzuatın talep ettiği veriyi, kanıtı ve onay izini tek bir çalışma alanında toplar",
    new: "CBAM (SKDM) gömülü emisyon hesabından PPWR ambalaj uyumuna, EUDR özen yükümlülüğünden dijital ürün pasaportuna—Arvenza, mevzuatın talep ettiği veriyi, kanıtı ve onay izini tek çalışma alanında toplar",
    reason: "Home software first CBAM mention",
  },
  {
    file: "src/messages/patches/tr.softwareShowcase.ts",
    locale: "tr",
    key: "softwarePage.meta.description",
    old: "CBAM, PPWR, EUDR ve Dijital Ürün Pasaportu için Arvenza yazılımları: mevzuata dayalı hesaplama, tedarikçi kanıtı, onay akışları ve denetlenebilir kayıtlar tek çalışma alanında",
    new: "CBAM (SKDM), PPWR, EUDR ve Dijital Ürün Pasaportu için Arvenza yazılımları: mevzuata dayalı hesaplama, tedarikçi kanıtı, onay akışları ve denetlenebilir kayıtlar tek çalışma alanında",
    reason: "Software meta first CBAM mention",
  },
  {
    file: "src/messages/patches/tr.softwareShowcase.ts",
    locale: "tr",
    key: "softwarePage.hero.description",
    old: "Arvenza; CBAM gömülü emisyon hesabını, PPWR ambalaj uyumunu, EUDR özen yükümlülüğünü ve dijital ürün pasaportlarını mevzuat maddelerine dayalı kurallar, tedarikçi kanıtı ve kesintisiz denetim iziyle yönetir",
    new: "Arvenza; CBAM (SKDM) gömülü emisyon hesabını, PPWR ambalaj uyumunu, EUDR özen yükümlülüğünü ve dijital ürün pasaportlarını mevzuat maddelerine dayalı kurallar, tedarikçi kanıtı ve kesintisiz denetim iziyle yönetir",
    reason: "Software hero first CBAM mention",
  },
  {
    file: "src/messages/patches/tr.softwareShowcase.ts",
    locale: "tr",
    key: "cbam-calculation-engine.whoItsFor",
    old: "CBAM beyan sorumluluğu üstlenen dolaylı gümrük temsilcileri",
    new: "CBAM beyan sahibi olan dolaylı gümrük temsilcileri",
    reason: "Authorised declarant = CBAM beyan sahibi",
  },
  {
    file: "src/messages/patches/tr.softwareExpansion.ts",
    locale: "tr",
    key: "softwarePage.meta.description",
    old: "CBAM, PPWR, EUDR, Dijital Ürün Pasaportu, tarımsal iklim, kampüs sürdürülebilirliği ve su verimliliği için Arvenza yazılımları: mevzuata dayalı hesaplama, tedarikçi kanıtı, onay akışları ve denetlenebilir kayıtlar",
    new: "CBAM (SKDM), PPWR, EUDR, Dijital Ürün Pasaportu, tarımsal iklim, kampüs sürdürülebilirliği ve su verimliliği için Arvenza yazılımları: mevzuata dayalı hesaplama, tedarikçi kanıtı, onay akışları ve denetlenebilir kayıtlar",
    reason: "Expansion meta first CBAM mention",
  },
  {
    file: "src/messages/patches/tr.servicesDigitalSolution.ts",
    locale: "tr",
    key: "relatedDigitalSolution.modules.cbam.title",
    old: "CBAM Hesaplama ve Uyum Operasyonunu Birlikte Yönetin",
    new: "CBAM (SKDM) Hesaplama ve Uyum Operasyonunu Birlikte Yönetin",
    reason: "Service digital block first CBAM",
  },
  {
    file: "src/messages/patches/tr.servicesDigitalSolution.ts",
    locale: "tr",
    key: "servicesPage.overview.text",
    old: "Karbon, ESG, ürün, tedarik zinciri ve pazar odaklı programlarda öncelikleri, veri sahipliğini, kanıt disiplinini ve uygulanabilir iş akışlarını birbirine bağlarız; böylece beklentiler değiştikçe sürdürülebilirlik çalışması izlenebilir, savunulabilir ve yönetilebilir kalır.",
    new: "Karbon yönetimi, ESG, ürün, tedarik zinciri ve pazar odaklı programlarda öncelikleri, veri sahipliğini, kanıt disiplinini ve uygulanabilir iş akışlarını birbirine bağlarız; böylece beklentiler değiştikçe sürdürülebilirlik çalışması izlenebilir, savunulabilir ve yönetilebilir kalır.",
    reason: "Bare Karbon → karbon yönetimi",
  },

  // ——— Lumen footprint shorthand ———
  {
    file: "src/messages/patches/tr.softwareExpansion.ts",
    locale: "tr",
    key: "flagship.lumen.tagline",
    old: "Üniversitenin karbon, su, SDG kanıtı ve kalite raporu tek platformda yönetilir",
    new: "Üniversitenin karbon ayak izi, su ayak izi, SDG kanıtı ve kalite raporu tek platformda yönetilir",
    reason: "Bare karbon/su as footprints",
  },
  {
    file: "src/messages/patches/tr.softwareExpansion.ts",
    locale: "tr",
    key: "flagship.lumen.stats[1].label",
    old: "Karbon Ve Su Hesabı",
    new: "Karbon ve Su Ayak İzi Hesabı",
    reason: "Footprint shorthand in KPI",
  },
  {
    file: "src/messages/patches/tr.softwareExpansion.ts",
    locale: "tr",
    key: "flagship.lumen.highlights[0]",
    old: "Kampüs ve yurtlar için aylık ISO 14064-1 karbon hesabı",
    new: "Kampüs ve yurtlar için aylık ISO 14064-1 karbon ayak izi hesabı",
    reason: "ISO 14064-1 = carbon footprint",
  },
  {
    file: "src/messages/patches/tr.softwareExpansion.ts",
    locale: "tr",
    key: "portfolio.lumen.solves[0]",
    old: "Karbon, su, SDG faaliyetleri ve kalite raporu farklı birimlerde, farklı tablolarda tutulur; dönem sonunda bir araya getirmek haftalar sürer",
    new: "Karbon ayak izi, su ayak izi, SDG faaliyetleri ve kalite raporu farklı birimlerde, farklı tablolarda tutulur; dönem sonunda bir araya getirmek haftalar sürer",
    reason: "Footprint shorthand",
  },
  {
    file: "src/messages/patches/tr.softwareExpansion.ts",
    locale: "tr",
    key: "portfolio.lumen.capabilities period reports",
    old: "Karbon, su ve gösterge raporları Excel ve PDF olarak hazırlanır",
    new: "Karbon ayak izi, su ayak izi ve gösterge raporları Excel ve PDF olarak hazırlanır",
    reason: "Footprint clarity",
  },
  {
    file: "src/messages/patches/tr.softwareExpansion.ts",
    locale: "tr",
    key: "portfolio.lumen.outputs[0]",
    old: "Aylık ISO 14064-1 karbon ve ISO 14046 su ayak izi kayıtları",
    new: "Aylık ISO 14064-1 karbon ayak izi ve ISO 14046 su ayak izi kayıtları",
    reason: "Parallel footprint wording",
  },
  {
    file: "src/messages/patches/en.softwareExpansion.ts",
    locale: "en",
    key: "flagship.lumen.tagline",
    old: "A university's carbon, water, SDG evidence and quality reporting are managed on one platform",
    new: "A university's carbon footprint, water footprint, SDG evidence and quality reporting are managed on one platform",
    reason: "EN footprint shorthand",
  },
  {
    file: "src/messages/patches/en.softwareExpansion.ts",
    locale: "en",
    key: "flagship.lumen.highlights[0]",
    old: "Monthly ISO 14064-1 carbon accounting for campuses and residences",
    new: "Monthly ISO 14064-1 carbon footprint accounting for campuses and residences",
    reason: "EN footprint clarity",
  },
  {
    file: "src/messages/patches/en.softwareExpansion.ts",
    locale: "en",
    key: "portfolio.lumen.solves[0]",
    old: "Carbon, water, SDG activities and the quality report live in different units and spreadsheets, and pulling them together at period end takes weeks",
    new: "Carbon footprint, water footprint, SDG activities and the quality report live in different units and spreadsheets, and pulling them together at period end takes weeks",
    reason: "EN footprint clarity",
  },
  {
    file: "src/messages/patches/en.softwareExpansion.ts",
    locale: "en",
    key: "portfolio.lumen.capabilities period reports",
    old: "Carbon, water and indicator reports are prepared in Excel and PDF",
    new: "Carbon footprint, water footprint and indicator reports are prepared in Excel and PDF",
    reason: "EN footprint clarity",
  },
  {
    file: "src/messages/patches/en.softwareExpansion.ts",
    locale: "en",
    key: "portfolio.lumen.outputs",
    old: "Monthly ISO 14064-1 carbon and ISO 14046 water footprint records",
    new: "Monthly ISO 14064-1 carbon footprint and ISO 14046 water footprint records",
    reason: "Parallel footprint wording",
  },
  {
    file: "src/messages/patches/nl.softwareExpansion.ts",
    locale: "nl",
    key: "flagship.lumen.stats label",
    old: "Koolstof- en waterberekening",
    new: "Koolstof- en watervoetafdrukberekening",
    reason: "NL footprint shorthand",
  },
  {
    file: "src/messages/patches/nl.softwareExpansion.ts",
    locale: "nl",
    key: "flagship.lumen.highlights[0]",
    old: "Maandelijkse ISO 14064-1-koolstofberekening voor campussen en huisvesting",
    new: "Maandelijkse ISO 14064-1-koolstofvoetafdrukberekening voor campussen en huisvesting",
    reason: "NL footprint clarity",
  },
  {
    file: "src/messages/patches/nl.softwareExpansion.ts",
    locale: "nl",
    key: "portfolio.lumen.solves[0]",
    old: "Koolstof, water, SDG-activiteiten en het kwaliteitsrapport zitten bij verschillende eenheden en in verschillende spreadsheets; ze aan het eind van de periode samenbrengen kost weken",
    new: "Koolstofvoetafdruk, watervoetafdruk, SDG-activiteiten en het kwaliteitsrapport zitten bij verschillende eenheden en in verschillende spreadsheets; ze aan het eind van de periode samenbrengen kost weken",
    reason: "NL footprint shorthand",
  },
  {
    file: "src/messages/patches/nl.softwareExpansion.ts",
    locale: "nl",
    key: "portfolio.lumen.capabilities period reports",
    old: "Rapporten over koolstof, water en indicatoren worden opgesteld in Excel en PDF",
    new: "Rapporten over koolstofvoetafdruk, watervoetafdruk en indicatoren worden opgesteld in Excel en PDF",
    reason: "NL footprint clarity",
  },
  {
    file: "src/messages/patches/nl.softwareExpansion.ts",
    locale: "nl",
    key: "portfolio.lumen.outputs",
    old: "Maandelijkse dossiers voor ISO 14064-1-koolstof en ISO 14046-watervoetafdruk",
    new: "Maandelijkse dossiers voor ISO 14064-1-koolstofvoetafdruk en ISO 14046-watervoetafdruk",
    reason: "Parallel NL footprint wording",
  },

  // ——— TR sectors / resources (allowed; EN/NL skipped) ———
  {
    file: "src/messages/patches/tr.sectorsHeroIntro.ts",
    locale: "tr",
    key: "agriculture-food.hero.p0",
    old: "Tarım ve gıda zincirinde menşe, izlenebilirlik ve tedarikçi verisi; EUDR hazırlığı, çevresel performans ve hammadde kaynağı kanıtı ile birlikte değerlendiriliyor. Su, karbon ve operasyonel veri disiplini; lot, coğrafi kapsam ve tedarikçi beyanı düzeyinde tutarlı bir kayıt modeli gerektiriyor.",
    new: "Tarım ve gıda zincirinde menşe, izlenebilirlik ve tedarikçi verisi; EUDR hazırlığı, çevresel performans ve hammadde kaynağı kanıtı ile birlikte değerlendiriliyor. Su ayak izi, karbon ayak izi ve operasyonel veri disiplini; lot, coğrafi kapsam ve tedarikçi beyanı düzeyinde tutarlı bir kayıt modeli gerektiriyor.",
    reason: "Bare su/karbon as footprints",
  },
  {
    file: "src/messages/patches/tr.sectorsHeroIntro.ts",
    locale: "tr",
    key: "agriculture-food.hero.p1",
    old: "ANKA bu sektörde izlenebilirlik, tedarikçi veri talepleri ve regülasyon hazırlığını aynı veri mimarisi altında yönetir.",
    new: "ANKA bu sektörde izlenebilirlik, tedarikçi veri talepleri ve regülasyon hazırlığını aynı veri yapısı altında yönetir.",
    reason: "Banned mimari",
  },
  {
    file: "src/messages/patches/tr.sectorsHeroIntro.ts",
    locale: "tr",
    key: "metal.hero.p0",
    old: "Metal, alüminyum ve endüstriyel üretimde CBAM; ürün bazlı gömülü emisyon, üretim rotası, elektrik ve yakıt verisi ile prekürsör kayıtlarını aynı hesaplama çerçevesinde toplamayı gerektiriyor.",
    new: "Metal, alüminyum ve endüstriyel üretimde CBAM (SKDM); ürün bazlı gömülü emisyon, üretim rotası, elektrik ve yakıt verisi ile öncül kayıtlarını aynı hesaplama çerçevesinde toplamayı gerektiriyor.",
    reason: "CBAM (SKDM); öncül over prekürsör",
  },
  {
    file: "src/messages/patches/tr.sectorsDetail.ts",
    locale: "tr",
    key: "packaging.ankaHow",
    old: "ANKA, ambalaj ve malzeme çalışmalarında ürün-ambalaj veri mimarisini kurar; PPWR, LCA ve beyan gereksinimlerini aynı teknik dosya mantığında toplar.",
    new: "ANKA, ambalaj ve malzeme çalışmalarında ürün-ambalaj veri yapısını kurar; PPWR, LCA ve beyan gereksinimlerini aynı teknik dosya mantığında toplar.",
    reason: "Banned mimari",
  },
  {
    file: "src/messages/patches/tr.resourcesTechnicalBrief.ts",
    locale: "tr",
    key: "ppwr.brief.p0",
    old: "PPWR kapsamında ambalaj verisi, ürün master verisi ve uyum beyanı aynı mimaride yönetilmelidir. Malzeme kompozisyonu, ağırlık ve sorumluluk haritası parçalı tutulduğunda pazar yerleştirme riski artar.",
    new: "PPWR için ambalaj verisi, ürün ana verisi ve uyum beyanı aynı yapıda yönetilmelidir. Malzeme kompozisyonu, ağırlık ve sorumluluk haritası parçalı tutulduğunda pazara giriş riski artar.",
    reason: "Banned mimari; native TR",
  },
  {
    file: "src/messages/patches/tr.resourcesTechnicalBrief.ts",
    locale: "tr",
    key: "digital-workspace.brief.p1",
    old: "Dijital çalışma alanı bir yazılım vaadi değil; toplama, kontrol ve raporlama adımlarını görünür kılan bir süreç mimarisidir. Bu rehber, hangi yapı taşlarının önce kurulması gerektiğini özetler.",
    new: "Dijital çalışma alanı bir yazılım vaadi değil; toplama, kontrol ve raporlama adımlarını görünür kılan bir süreç yapısıdır. Bu rehber, hangi yapı taşlarının önce kurulması gerektiğini özetler.",
    reason: "Banned mimari",
  },
  {
    file: "src/messages/patches/tr.resourcesTechnicalBrief.ts",
    locale: "tr",
    key: "cbam.brief.p0",
    old: "CBAM’de teknik hazırlık, gömülü emisyon verisinin ürün ve tesis kırılımında tutarlı tanımlanmasıyla başlar.",
    new: "CBAM (SKDM)’de teknik hazırlık, gömülü emisyon verisinin ürün ve tesis kırılımında tutarlı tanımlanmasıyla başlar.",
    reason: "Resources TR first CBAM mention",
  },
  {
    file: "src/messages/patches/tr.resourcesInsights.ts",
    locale: "tr",
    key: "dpp.insight.body",
    old: "Pazara sunulan ürünlerde beyan, izlenebilirlik ve paylaşım beklentileri giderek veri mimarisi sorusuna dönüşüyor.",
    new: "Pazara sunulan ürünlerde beyan, izlenebilirlik ve paylaşım beklentileri giderek veri yapısı sorusuna dönüşüyor.",
    reason: "Banned mimari",
  },
  {
    file: "src/messages/patches/tr.resourcesInsights.ts",
    locale: "tr",
    key: "dpp.ankaHow",
    old: "ANKA, DPP hazırlığını ürün veri mimarisi ve kanıt düzeni üzerinden kurgular. Kritik alanlar önceliklendirilir; sahiplik, doğrulama ve paylaşım akışları işletilebilir bir modele dönüştürülür.",
    new: "ANKA, DPP hazırlığını ürün veri yapısı ve kanıt düzeni üzerinden kurgular. Kritik alanlar önceliklendirilir; sahiplik, doğrulama ve paylaşım akışları işletilebilir bir modele dönüşür.",
    reason: "Banned mimari; light passive cleanup",
  },
];

function applyFix(content, fix) {
  if (!content.includes(fix.old)) {
    return { content, count: 0 };
  }
  const parts = content.split(fix.old);
  const count = parts.length - 1;
  return { content: parts.join(fix.new), count };
}

const results = [];
const missing = [];
const byFile = new Map();

for (const fix of FIXES) {
  const abs = path.join(root, fix.file);
  if (!byFile.has(abs)) byFile.set(abs, fs.readFileSync(abs, "utf8"));
  let content = byFile.get(abs);
  const { content: next, count } = applyFix(content, fix);
  byFile.set(abs, next);
  if (count === 0) missing.push(fix);
  else results.push({ ...fix, count });
}

for (const [abs, content] of byFile) {
  fs.writeFileSync(abs, content, "utf8");
}

// Validate JSON files touched
const jsonFiles = [...byFile.keys()].filter((f) => f.endsWith(".json"));
for (const abs of jsonFiles) {
  JSON.parse(fs.readFileSync(abs, "utf8"));
}

// Write report
const reportPath = path.join(root, "scripts", "premium-native-copy-report.md");
const lines = [
  "# Premium native copy — before → after",
  "",
  `| # | Locale | Key | Old | New | Why | Hits |`,
  `|---|--------|-----|-----|-----|-----|------|`,
];
results.forEach((r, i) => {
  const esc = (s) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");
  lines.push(
    `| ${i + 1} | ${r.locale} | \`${esc(r.key)}\` | ${esc(r.old)} | ${esc(r.new)} | ${esc(r.reason)} | ${r.count} |`,
  );
});
if (missing.length) {
  lines.push("", "## Missing (not found — review)", "");
  for (const m of missing) {
    lines.push(`- \`${m.file}\` / \`${m.key}\`: ${JSON.stringify(m.old)}`);
  }
}
fs.writeFileSync(reportPath, lines.join("\n") + "\n", "utf8");

console.log(`Applied ${results.length} fixes (${results.reduce((a, r) => a + r.count, 0)} hits).`);
console.log(`Missing: ${missing.length}`);
console.log(`Report: ${reportPath}`);
if (missing.length) {
  for (const m of missing) console.log("MISSING", m.file, m.key);
  process.exitCode = 1;
}
