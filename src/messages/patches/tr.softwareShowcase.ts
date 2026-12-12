import type { JsonObject } from "@/lib/merge-messages";

export const trSoftwareShowcasePatch: JsonObject = {
  home: {
    software: {
      eyebrow: "Arvenza yazılımları",
      title: "AB Düzenlemeleri İçin Tasarlanmış Uzman Platformlar",
      description:
        "CBAM (SKDM) gömülü emisyon hesabından PPWR ambalaj uyumuna, EUDR özen yükümlülüğünden dijital ürün pasaportuna—Arvenza, mevzuatın talep ettiği veriyi, kanıtı ve onay izini tek çalışma alanında toplar",
      cta: "Tüm Yazılımları İnceleyin",
      moreLabel: "Ek çalışma alanları",
    },
  },
  softwarePage: {
    meta: {
      title: "Yazılım Çözümleri",
      description:
        "CBAM (SKDM), PPWR, EUDR ve Dijital Ürün Pasaportu için Arvenza yazılımları: mevzuata dayalı hesaplama, tedarikçi kanıtı, onay akışları ve denetlenebilir kayıtlar tek çalışma alanında",
    },
    hero: {
      eyebrow: "Arvenza yazılım ailesi",
      title: "Mevzuatı Veriye, Veriyi Kanıta Dönüştüren Yazılımlar",
      description:
        "Arvenza; CBAM (SKDM) gömülü emisyon hesabını, PPWR ambalaj uyumunu, EUDR özen yükümlülüğünü ve dijital ürün pasaportlarını mevzuat maddelerine dayalı kurallar, tedarikçi kanıtı ve kesintisiz denetim iziyle yönetir",
      primaryCta: "Demo Planla",
      secondaryCta: "Ürünleri İnceleyin",
      trust: [
        "Mevzuat maddelerine izlenebilir kurallar",
        "Tedarikçi portalı ve onay akışı",
        "Sürüm kontrollü, denetlenebilir kayıtlar",
      ],
    },
    regulations: {
      label: "Kapsanan mevzuat",
      items: [
        { code: "CBAM", name: "(AB) 2023/956" },
        { code: "PPWR", name: "(AB) 2025/40" },
        { code: "EUDR", name: "(AB) 2023/1115" },
        { code: "Batarya", name: "(AB) 2023/1542" },
        { code: "ESPR", name: "(AB) 2024/1781" },
        { code: "CSRD / ESRS", name: "(AB) 2022/2464" },
      ],
    },
    flagship: {
      eyebrow: "Yazılımlar",
      title: "Her Düzenlemeye Özel Bir Platform",
      description:
      "Her Arvenza ürünü, bir düzenlemenin ya da standardın gerçek iş akışına göre tasarlandı. Hangi verinin kimden ve hangi kanıtla alınacağı, hangi kuralın hangi maddeye dayandığı ve hangi kaydın kimin onayıyla kesinleşeceği her üründe açıkça tanımlanır",
      exploreCta: "Ürünü İnceleyin",
      products: {
        "cbam-calculation-engine": {
          regulation: "CBAM · (AB) 2023/956",
          tagline: "Tedarikçi beyanından sertifika yükümlülüğüne kadar gömülü emisyonun tamamı tek motorda yönetilir",
          description:
            "Alıcı ve tedarikçi portalları üzerinden tesis ve proses bazında doğrudan, dolaylı ve toplam spesifik gömülü emisyon (SEE) hesaplanır. Öncüller gerçek veri, yalnız elektrik veya Ek IV varsayılan değerleriyle işlenir; ücretsiz tahsis düzeltmesi, ödenen karbon fiyatı düşümü ve sertifika yükümlülüğü ayrı motorlarda hesaplanıp tek bir denetim izinde birleştirilir",
          highlights: [
            "Taslak → İnceleme → Onay → Kesinleşme akışlı tedarikçi beyanları",
            "Tesis ve proses bazında doğrudan, dolaylı ve toplam SEE",
            "Öncüller için gerçek veri, yalnız elektrik ve Ek IV yöntemleri",
            "Ücretsiz tahsis, karbon fiyatı düşümü ve sertifika motorları",
            "A–I bölümleriyle yıllık beyan hazırlığı",
            "Her sonuçta referans veri anlık görüntüsü ve hash kaydı",
          ],
          stats: [
            { value: "570+", label: "CN Kodu Kapsamı" },
            { value: "A–I", label: "Yıllık Beyan Bölümleri" },
            { value: "TR / EN", label: "Arayüz Dili" },
          ],
        },
        "packaging-compliance-tool": {
          regulation: "PPWR · (AB) 2025/40",
          tagline: "Ambalaj konfigürasyonu bazında Teknik Dosya, AB Uygunluk Beyanı ve kanıt zinciri tek merkezde hazırlanır",
          description:
            "Uyum nesnesi tek tek ürün değil, ambalaj konfigürasyonudur; bir Teknik Dosya aynı ambalajı kullanan birçok ürünü kapsar. Bileşen bazında geri dönüştürülmüş içerik, ağır metaller, REACH/SVHC ve PFAS beyanları kanıtıyla toplanır; Madde 5 ve Ek VII Modül A'ya dayalı belge seti iki dilde, revizyon kontrollü olarak Word ve PDF formatında üretilir",
          highlights: [
            "Ambalaj konfigürasyonu (BOM) bazında tek Teknik Dosya",
            "Bileşen bazında madde ve içerik beyanları, kanıtıyla",
            "Madde 5: ağır metaller, PFAS ve endişe verici maddeler",
            "Ek VII Modül A'ya göre AB Uygunluk Beyanı",
            "Hazır / Kısmi / Eksik sınıflandırması ve 17 doğrulama kuralı",
            "Ülke bazında EPR kayıtları ve Excel içe aktarma",
          ],
          stats: [
            { value: "17", label: "Doğrulama Kuralı" },
            { value: "Word + PDF", label: "İki Dilli Belge Seti" },
            { value: "R00 → R01", label: "Revizyon Kontrolü" },
          ],
        },
        "eudr-due-diligence-traceability": {
          regulation: "EUDR · (AB) 2023/1115",
          tagline: "Parselden sevkiyata kadar izlenebilir ve denetime hazır özen yükümlülüğü yönetilir",
          description:
            "Mal kabulünden stoka, üretimden lot ve sevkiyata kadar fabrika zinciri kütle dengesiyle izlenir. Üretim yerleri nokta, poligon veya çoklu poligon olarak kaydedilir; JRC GFC2020 ve Whisp tarama göstergeleri ile (AB) 2025/1093 ülke kıyaslaması, altı risk kriteri üzerinden ekibinizin değerlendirmesini destekler",
          highlights: [
            "Nokta, poligon ve çoklu poligon geolokasyon; 4 ha kuralı",
            "31.12.2020 kesim tarihine göre JRC GFC2020 ve Whisp göstergeleri",
            "(AB) 2025/1093 ülke kıyaslaması ve altı risk kriteri",
            "Mal kabul → stok → üretim → lot → sevkiyat kütle dengesi",
            "Poligon çizimli tedarikçi portalı, virüs taramalı belgeler",
            "Ek II/III DDS taslakları, GeoJSON ve kanıt arşivi",
          ],
          stats: [
            { value: "7", label: "CN 2026 Emtia Grubu" },
            { value: "6", label: "Risk Kriteri" },
            { value: "10", label: "Rol Tanımı" },
          ],
        },
        "digital-product-passport-platform": {
          regulation: "Batarya Tüzüğü · ESPR",
          tagline: "Batarya Tüzüğü ve ESPR gerekliliklerine uygun ürün pasaportları, erişim kontrolüyle yayına hazır hale gelir",
          description:
            "Batarya alanında karbon ayak izi (Madde 7), geri dönüştürülmüş içerik (Madde 8), QR erişimi (Madde 13) ve Ek XIII veri seti; DPP alanında ise tekstilden çimentoya kadar ESPR sektör şablonları yönetilir. Her alan bir erişim sınıfına atanır, pasaportlar dört göz onayıyla yayımlanır ve her sürüm anlık görüntüyle saklanır",
          highlights: [
            "Batarya Tüzüğü Madde 7, 8, 13 ve Ek XIII veri seti",
            "Tekstil, metal, elektronik, inşaat ve diğer ESPR şablonları",
            "Alan bazında dört erişim sınıfı",
            "Taslak → İnceleme → Onay → Yayın, dört göz onayıyla",
            "QR'lı herkese açık pasaport sayfası ve tedarikçi portalı",
            "CSV/Excel toplu içe aktarma, açık API ve API anahtarları",
          ],
          stats: [
            { value: "9", label: "ESPR Sektör Şablonu" },
            { value: "4", label: "Erişim Sınıfı" },
            { value: "2FA", label: "İki Faktörlü Doğrulama" },
          ],
        },
      },
    },
    moreModules: {
      eyebrow: "Ek çalışma alanları",
      title: "Uyum Programınızı Güçlendiren Modüller",
      description:
        "Ana platformlarla aynı veri disiplinini paylaşan modüller: ithalat portföyü görünürlüğü, tedarikçi verisi, ESG kanıtı ve tarımsal iklim programları için",
      items: {
        "cbam-compliance-console":
          "İthalatçılar için CBAM konsolu: ithalat portföyü, CN kodları ve sertifika yükümlülüğü tek ekranda",
        "supplier-data-evidence-workflow":
          "Yapılandırılmış veri talepleri, eksik alan takibi ve kanıta bağlı onay akışı",
        "esg-evidence-reporting-workspace":
          "CSRD/ESRS açıklama alanlarına bağlı kanıt deposu, sahiplik ve hazırlık takibi",
        "agri-climate-platform":
          "Parsel, faaliyet ve doğrulama kanıtını izlenebilir saha kayıtlarında birleştirir",
      },
    },
    foundations: {
      eyebrow: "Ortak altyapı",
      title: "Her Üründe Denetime Dayanıklı Altyapı",
      description:
        "Tüm Arvenza ürünleri aynı mühendislik ilkelerine dayanır: veri sessizce düzeltilmez, her karar izlenir, her belge sürümüyle saklanır",
      items: [
        {
          title: "Eksik Veride Kontrollü Durdurma",
          description:
            "Eksik ya da çelişkili veri sessizce varsayılana çevrilmez; işlem kodlu bir uyarıyla durur ve sorumluya yönlendirilir",
        },
        {
          title: "Kesintisiz Denetim İzi",
          description:
            "Her değişiklik kim, ne zaman ve neden bilgisiyle kaydedilir; kritik kayıtlar hash zinciri ve anlık görüntülerle korunur",
        },
        {
          title: "Rol Bazlı Erişim ve Veri Yalıtımı",
          description:
            "Alıcı, tedarikçi, inceleyici ve yönetici rolleri ayrıdır; her kuruluşun verisi çok kiracılı yapıda yalıtılır",
        },
        {
          title: "Excel ve CSV İçe Aktarma",
          description:
            "Mevcut tablolarınız eşleme ve doğrulama adımlarıyla içeri alınır; geçiş için sıfırdan veri girişi gerekmez",
        },
        {
          title: "Word ve PDF Belgeler",
          description:
            "Teknik dosya, beyan ve özet belgeler düzenlenebilir Word ve PDF olarak, revizyon numarasıyla hazırlanır",
        },
        {
          title: "Çok Dilli Arayüz",
          description:
            "Arayüz ve belgeler Türkçe ve İngilizce çalışır; ekipleriniz ve tedarikçileriniz kendi dilinde ilerler",
        },
      ],
    },
    consultingSoftware: {
      title: "Danışmanlık ve Yazılım Tek Ekipte",
      description:
        "ANKA'nın regülasyon uzmanlığı ve Arvenza yazılımları aynı ekipten çıkar: metodoloji, veri disiplini ve iş akışı tasarımı, kapsam belirlemeden raporlamaya kadar tek elden yürür",
    },
    detail: {
      sections: {
        whatItSolves: "Çözdüğü sorunlar",
        outputs: "Ekibinizin elde ettikleri",
      },
    },
    mocks: {
      cbam: {
        aria: "Arvenza CBAM Calculation Engine kontrol paneli örneği",
        product: "CBAM Calculation Engine",
        navSection: "ÇALIŞMA ALANI",
        locale: "tr-TR",
        nav: [
          "Genel bakış",
          "Tedarikçi beyanları",
          "Tesisler ve prosesler",
          "Öncüller",
          "Hesaplamalar",
          "Yıllık beyan",
          "Referans veri",
        ],
        title: "CBAM Genel Bakış",
        subtitle: "Gömülü emisyonlar · Raporlama yılı 2026",
        period: "2026 · Yıllık",
        footerTitle: "Yıllık beyan hazırlığı",
        footerHint: "A–I bölümleri",
        kpis: ["Tedarikçi beyanı", "İncelemede", "Onaylanan", "Gömülü emisyon"],
        kpiHints: ["+12 bu ay", "4 revizyon talebi", "18 kayıt kesinleşti", "Doğrudan + dolaylı"],
        months: ["Oca", "Şub", "Mar", "Nis", "May", "Haz"],
        legend: ["Doğrudan SEE", "Dolaylı SEE", "Varsayılan değer"],
        chartTitle: "Ürün başına gömülü emisyon (SEE)",
        queueTitle: "İnceleme kuyruğu",
        queueAction: "Tümü",
        queue: [
          "Yassı çelik|7208 · Tesis TR-04",
          "Alüminyum profil|7604 · Tesis TR-11",
          "Çimento klinkeri|2523 · Tesis TR-02",
          "Hidrojen|2804 · Tesis TR-07",
        ],
        statuses: ["Gönderildi", "Revizyon", "Onaylandı", "Kesinleşti"],
        methodTitle: "Öncül hesaplama yöntemi",
        methods: ["Gerçek veri", "Yalnız elektrik", "Varsayılan (Ek IV)"],
        liabilityTitle: "Sertifika yükümlülüğü",
        liabilityValue: "38.940",
        liabilityHint: "Tahmini CBAM sertifikası · 2026",
        liabilityRows: ["Ücretsiz tahsis düzeltmesi", "Karbon fiyatı düşümü"],
      },
      ppwr: {
        aria: "Arvenza PPWR ve Ambalaj Uyum Platformu kontrol paneli örneği",
        product: "PPWR Uyum Platformu",
        navSection: "ÇALIŞMA ALANI",
        locale: "tr-TR",
        nav: [
          "Genel bakış",
          "Ambalaj setleri",
          "Bileşenler",
          "Tedarikçi beyanları",
          "Belge seti",
          "EPR kayıtları",
          "Doğrulama kuralları",
        ],
        title: "Ambalaj Uyumu Genel Bakış",
        subtitle: "Tüzük (AB) 2025/40 · Madde 5 ve Ek VII",
        period: "Revizyon R01",
        footerTitle: "Beyan kapsamı",
        footerHint: "Beyanlı bileşen oranı",
        kpis: ["Ambalaj seti", "Bileşen", "Revizyon", "Tedarikçi"],
        kpiHints: ["Teknik Dosya bazında", "Beyanla eşleşmiş", "R00 → R01 izli", "Aktif beyan veren"],
        tableTitle: "Ambalaj seti hazırlığı",
        tableAction: "17 kural",
        columns: ["Set", "Bileşen", "Beyan kapsamı", "Durum"],
        statuses: ["Hazır", "Kısmi", "Eksik"],
        docsTitle: "Belge seti",
        documents: ["Teknik Dosya", "AB Uygunluk Beyanı", "Etiket", "Sevkiyat Beyanı"],
        substancesTitle: "Madde ve içerik beyanları",
        substances: ["Ağır metaller", "PFAS testi", "REACH / SVHC", "Geri dönüştürülmüş içerik"],
        substancesHint: "Kanıta bağlı bileşen oranı",
        eprTitle: "EPR kayıtları · ülke",
        eprStatuses: ["Taslak", "Gönderildi", "Kabul", "Eksik"],
      },
      eudr: {
        aria: "Arvenza EUDR Özen Yükümlülüğü Platformu kontrol paneli örneği",
        product: "EUDR Özen Platformu",
        navSection: "ÇALIŞMA ALANI",
        locale: "tr-TR",
        nav: [
          "Genel bakış",
          "Üretim yerleri",
          "Tedarikçiler",
          "Lotlar ve sevkiyat",
          "Risk değerlendirmesi",
          "DDS taslakları",
          "Denetim izi",
        ],
        title: "EUDR Özen Yükümlülüğü",
        subtitle: "Tüzük (AB) 2023/1115 · Kesim tarihi 31.12.2020",
        period: "Tüm emtialar",
        footerTitle: "Uygulama başlangıcı",
        footerHint: "Büyük işletmeler için",
        kpis: ["Üretim yeri", "Tedarikçi", "Lot", "DDS taslağı"],
        kpiHints: ["7 geometri eksik", "Portalda aktif", "Kütle dengeli", "İncelemeye hazır"],
        mapTitle: "Üretim yerleri ve geolokasyon",
        legend: ["Orman örtüsü 2020", "Doğrulanmış poligon", "Tarama uyarısı"],
        plotTitle: "Parsel P-0412 · 3,8 ha",
        plotLine1: "JRC GFC2020: kontrol gerekli",
        plotLine2: "Whisp göstergesi: incelemede",
        riskTitle: "Risk kriterleri",
        criteria: [
          "Ülke kıyaslaması",
          "Ormansızlaşma göstergesi",
          "Belge tutarlılığı",
          "Zincir karmaşıklığı",
          "Yasallık kanıtı",
          "Karışma riski",
        ],
        levels: ["Düşük", "Düşük", "İncele", "Tamam", "Tamam", "Standart"],
        commodityTitle: "Kapsamdaki emtialar",
        commodities: ["Kakao", "Kahve", "Palm yağı", "Kauçuk", "Soya", "Ahşap", "Sığır"],
        flowTitle: "Kütle dengesi · Lot L-2318",
        flow: ["Mal kabul", "Üretim", "Sevkiyat"],
      },
      dpp: {
        aria: "Arvenza Dijital Ürün Pasaportu Platformu kontrol paneli örneği",
        product: "Dijital Ürün Pasaportu",
        navSection: "ÇALIŞMA ALANI",
        locale: "tr-TR",
        nav: [
          "Genel bakış",
          "Pasaportlar",
          "Batarya alanı",
          "Sektör şablonları",
          "Tedarikçi talepleri",
          "Onay akışı",
          "API ve erişim",
        ],
        title: "Pasaport Genel Bakış",
        subtitle: "Batarya Tüzüğü 2023/1542 · ESPR 2024/1781",
        period: "Tüm ürün aileleri",
        footerTitle: "Yayındaki pasaport",
        footerHint: "QR ile erişilebilir",
        kpis: ["Yayında", "Onay bekleyen", "Veri gerekli", "Tedarikçi talebi"],
        kpiHints: ["+64 bu ay", "Dört göz onayı", "Zorunlu alan eksik", "9 kanıtın süresi doluyor"],
        passportTitle: "Batarya pasaportu · LFP 48V",
        publicPage: "Herkese açık sayfa",
        fields: ["Kimya", "Nominal kapasite", "Karbon ayak izi", "Sağlık durumu", "Geri dönüştürülmüş içerik"],
        access: ["Herkese açık", "Meşru menfaat", "Yetkili makam", "Dahili"],
        queueTitle: "Öncelikli işler",
        queueAction: "Tümü",
        queue: [
          "Endüstriyel batarya|BAT-IND-2207 · >2 kWh",
          "EV modülü|BAT-EV-0918",
          "LMT batarya paketi|BAT-LMT-0331",
          "Tekstil ürün ailesi|TXT-0144 · ESPR",
          "Çelik profil|MTL-0087 · ESPR",
        ],
        queueStatuses: ["Veri gerekli", "İncelemede", "Onaylandı", "Kanıt süresi", "Yayında"],
        stagesTitle: "Pasaport yaşam döngüsü",
        stagesAction: "Anlık görüntülü",
        stages: ["Taslak", "İncelemede", "Onaylandı", "Yayında"],
        templatesTitle: "Sektör şablonları",
        templates: ["Batarya", "Tekstil", "Metaller", "Elektronik", "İnşaat", "Çimento", "Mobilya", "Lastik"],
      },
    },
    portfolio: {
      products: {
        "cbam-calculation-engine": {
          title: "Arvenza CBAM Calculation Engine",
          summary:
            "Tedarikçi beyanlarından sertifika yükümlülüğüne kadar CBAM gömülü emisyon hesabını mevzuata dayalı, denetlenebilir tek bir motorda yönetir",
          screenshotAlt:
            "Tedarikçi beyanları, gömülü emisyon grafiği ve sertifika yükümlülüğünü gösteren Arvenza CBAM Calculation Engine paneli",
          heroText:
            "Arvenza CBAM Calculation Engine, ithalatçıları ve tedarikçilerini aynı çalışma alanında buluşturur. Tedarikçiler tesis, proses, öncül, hurda ve enerji verisini adım adım sihirbazla ve kanıtıyla girer; motor doğrudan, dolaylı ve toplam spesifik gömülü emisyonu hesaplar, ücretsiz tahsis düzeltmesini, ödenen karbon fiyatı düşümünü ve sertifika yükümlülüğünü ayrı ayrı ortaya koyar. Her sonuç, kullanılan referans verinin anlık görüntüsü ve hash kaydıyla saklanır; resmi beyan AB CBAM Kayıt Sistemi'nde yapılır",
          solves: [
            "CBAM verisi tedarikçilerden e-posta ve tablolarla gelir; hangi değerin hangi tesise, hangi kanıta ve hangi revizyona ait olduğu kaybolur",
            "Öncül malzemeler, elektrik tüketimi ve şebeke faktörleri tutarsız işlendiğinde gömülü emisyon sonucu savunulamaz hale gelir",
            "Varsayılan değerler, ücretsiz tahsis ve karbon fiyatı düşümü ayrı tablolarda hesaplandığında sertifika yükümlülüğü öngörülemez kalır",
          ],
          capabilities: [
            {
              title: "Alıcı ve Tedarikçi Portalları",
              description:
                "Çok kiracılı yapıda alıcılar tedarikçilerini davet eder; her tedarikçi yalnızca kendi tesislerini ve beyanlarını görür",
            },
            {
              title: "Adım Adım Tedarikçi Sihirbazı",
              description:
                "Proses, öncüller, hurda, kanıt, hesaplama ve gönderim adımlarıyla eksiksiz beyan toplanır",
            },
            {
              title: "Doğrudan, Dolaylı ve Toplam SEE",
              description:
                "Doğrudan emisyonlar proses bazında, dolaylı emisyonlar MWh tüketimi ve şebeke emisyon faktörüyle hesaplanır",
            },
            {
              title: "Öncül Hesaplama Yöntemleri",
              description:
                "Gerçek veri, yalnız elektrik, Ek IV varsayılan değeri veya kendi hesabı yöntemleri öncül bazında seçilir ve kayda geçer",
            },
            {
              title: "Ücretsiz Tahsis ve Karbon Fiyatı",
              description:
                "Ücretsiz tahsis düzeltmesi ve menşe ülkede ödenen karbon fiyatı düşümü ayrı motorlarda, izlenebilir biçimde hesaplanır",
            },
            {
              title: "Sertifika Yükümlülüğü",
              description:
                "Gömülü emisyon ve düzeltmelerden sertifika yükümlülüğü ve elde tutma gereksinimi türetilir",
            },
            {
              title: "Yıllık Beyan Hazırlığı",
              description:
                "A–I bölümleriyle yapılandırılmış yıllık beyan taslağı, AB CBAM Kayıt Sistemi'ne aktarım için hazırlanır",
            },
            {
              title: "Mevzuata İzlenebilir Referans Veri",
              description:
                "Varsayılan değerler ve kurallar ilgili uygulama tüzüklerine bağlanır; her sonuç referans veri anlık görüntüsü ve hash ile saklanır",
            },
          ],
          howItWorks: [
            {
              title: "Tedarikçileri Davet Edin",
              description: "Ürün, CN kodu ve tesis kapsamını belirleyin; tedarikçilerinizi portala davet edin",
            },
            {
              title: "Beyanları Kanıtıyla Toplayın",
              description:
                "Tedarikçiler sihirbazla proses, öncül, hurda ve enerji verisini girer, kanıt dosyalarını ekleyip gönderir",
            },
            {
              title: "İnceleyin ve Onaylayın",
              description:
                "Beyanları inceleyin, revizyon isteyin, onaylayın ve kesinleştirin; her adım denetim izine yazılır",
            },
            {
              title: "Yükümlülüğü Hesaplayın",
              description:
                "Gömülü emisyonu, ücretsiz tahsisi, karbon fiyatı düşümünü ve sertifika yükümlülüğünü hesaplayıp yıllık beyanı hazırlayın",
            },
          ],
          whoItsFor: [
            "Demir-çelik, alüminyum, çimento, gübre, hidrojen ve elektrik ithal eden AB ithalatçıları",
            "Alıcılarından CBAM verisi talep edilen AB dışı üreticiler",
            "Gömülü emisyon metodolojisini yöneten sürdürülebilirlik ve uyum ekipleri",
            "Sertifika maliyetini öngörmesi gereken finans ve satın alma ekipleri",
            "CBAM beyan sahibi olan dolaylı gümrük temsilcileri",
          ],
          outputs: [
            "Tesis ve proses bazında doğrulanabilir gömülü emisyon kayıtları",
            "Kanıta bağlı, kesinleşmiş tedarikçi beyanları",
            "Sertifika yükümlülüğü ve maliyet öngörüsü",
            "A–I bölümleriyle yıllık beyan taslağı",
            "Referans veri anlık görüntüsüyle eksiksiz denetim izi",
          ],
          detailPrimaryCta: "Demo Planla",
        },
        "packaging-compliance-tool": {
          title: "Arvenza PPWR ve Ambalaj Uyum Platformu",
          summary:
            "Ambalaj konfigürasyonu bazında tedarikçi beyanlarını, madde kısıtlamalarını, Teknik Dosyayı ve AB Uygunluk Beyanını tek, revizyon kontrollü çalışma alanında yönetir",
          screenshotAlt:
            "Ambalaj seti hazırlığı, belge seti ve EPR kayıtlarını gösteren Arvenza PPWR ve Ambalaj Uyum Platformu paneli",
          heroText:
            "Arvenza PPWR, Tüzük (AB) 2025/40'ın gerektirdiği uyum kanıtını ambalaj konfigürasyonu etrafında kurar: bir Teknik Dosya aynı ambalajı kullanan birçok ürünü kapsar. Her bileşen için geri dönüştürülmüş içerik oranı, ağır metaller, REACH/SVHC ve PFAS testi tedarikçiden kanıtıyla alınır. Platform hazırlığı Hazır, Kısmi veya Eksik olarak sınıflandırır; Teknik Dosya, AB Uygunluk Beyanı, etiket ve sevkiyat beyanını Word ve PDF olarak, iki dilde ve revizyon numarasıyla hazırlar",
          solves: [
            "Ambalaj uyumu yüzlerce SKU üzerinden takip edildiğinde aynı ambalaj için aynı kanıt defalarca toplanır",
            "Bileşen tedarikçilerinden gelen ağır metal, PFAS ve SVHC beyanları dağınık kaldığında Madde 5 uyumu kanıtlanamaz",
            "Teknik Dosya ve AB Uygunluk Beyanı elle hazırlandığında revizyonlar ve müşteri talepleri arasında tutarlılık kaybolur",
          ],
          capabilities: [
            {
              title: "Konfigürasyon Bazlı Uyum Modeli",
              description:
                "Ambalaj seti (BOM) uyum nesnesidir; bir Teknik Dosya aynı seti kullanan tüm ürünleri kapsar",
            },
            {
              title: "Bileşen Bazında Tedarikçi Beyanları",
              description:
                "Geri dönüştürülmüş içerik yüzdesi, ağır metaller, REACH/SVHC ve PFAS test sonuçları kanıt dosyalarıyla toplanır",
            },
            {
              title: "Madde 5 Madde Kontrolleri",
              description: "Ağır metal sınırları, PFAS ve endişe verici maddeler bileşen düzeyinde izlenir",
            },
            {
              title: "Ek VII Modül A'ya Göre Belgeler",
              description:
                "Teknik Dosya, AB Uygunluk Beyanı, etiket ve sevkiyat beyanı Word ve PDF olarak, iki dilde hazırlanır",
            },
            {
              title: "Revizyon Kontrolü",
              description:
                "R00, R01 ve sonraki revizyonlar değişiklik gerekçesiyle saklanır; geçmiş sürümler her zaman erişilebilir kalır",
            },
            {
              title: "Hazırlık Sınıflandırması",
              description:
                "17 doğrulama kuralı her seti Hazır, Kısmi veya Eksik olarak sınıflandırır ve eksik kanıtı gösterir",
            },
            {
              title: "Ülke Bazında EPR Kayıtları",
              description:
                "Genişletilmiş üretici sorumluluğu kayıtları ülke bazında Taslak, Gönderildi, Kabul veya Eksik durumuyla izlenir",
            },
            {
              title: "Excel İçe Aktarma Ve Esnek Kurulum",
              description:
                "Mevcut ambalaj listeleri Excel'den alınır; platform web, masaüstü veya Docker üzerinde, yerinde ya da bulutta çalışır",
            },
          ],
          howItWorks: [
            {
              title: "Ambalaj Setlerini Tanımlayın",
              description: "Bileşenleri, malzemeleri ve setleri kullanan ürünleri Excel'den alın veya doğrudan oluşturun",
            },
            {
              title: "Tedarikçi Beyanlarını Toplayın",
              description: "Her bileşen için içerik ve madde beyanlarını kanıt dosyalarıyla isteyin ve eşleştirin",
            },
            {
              title: "Kuralları Çalıştırın",
              description: "17 doğrulama kuralıyla her seti sınıflandırın, eksikleri sorumlusuna atayın",
            },
            {
              title: "Belge Setini Hazırlayın",
              description:
                "Teknik Dosya, AB Uygunluk Beyanı, etiket ve sevkiyat beyanını revizyon numarasıyla hazırlayın",
            },
          ],
          whoItsFor: [
            "AB pazarına ambalajlı ürün sunan üreticiler ve ihracatçılar",
            "Ambalaj ve ambalaj bileşeni üreten tedarikçiler",
            "Kalite, ürün uyumu ve düzenleyici işler ekipleri",
            "Ambalaj tedarikçilerini yöneten satın alma ekipleri",
            "Ülke bazında EPR yükümlülüklerini izleyen ekipler",
          ],
          outputs: [
            "Ambalaj seti bazında güncel Teknik Dosya",
            "İki dilli AB Uygunluk Beyanı, Word ve PDF",
            "Kanıta bağlı bileşen beyanları",
            "Müşteriye özel belge arşivleri (ZIP)",
            "Ülke bazında EPR durum görünümü",
          ],
          detailPrimaryCta: "Demo Planla",
        },
        "eudr-due-diligence-traceability": {
          pill: "EUDR",
          title: "Arvenza EUDR Özen Yükümlülüğü ve İzlenebilirlik Platformu",
          summary:
            "Üretim yeri geolokasyonundan lot ve sevkiyata kadar EUDR özen yükümlülüğünü kütle dengesi, tarama göstergeleri ve hash zincirli denetim iziyle yönetir",
          screenshotAlt:
            "Üretim yeri haritası, risk kriterleri ve kütle dengesini gösteren Arvenza EUDR platform paneli",
          heroText:
            "Arvenza EUDR, Tüzük (AB) 2023/1115'in gerektirdiği izlenebilirliği fabrikanın gerçek akışı üzerine kurar: mal kabul, stok, üretim, lot ve sevkiyat kütle dengesiyle birbirine bağlanır. Üretim yerleri nokta, poligon veya çoklu poligon olarak kaydedilir; JRC GFC2020 ve Whisp tarama göstergeleri, (AB) 2025/1093 ülke kıyaslaması ve altı risk kriteri değerlendirme ekibinize karar desteği sağlar. Nihai karar her zaman ekibinizde kalır; Ek II/III DDS taslakları, GeoJSON ve kanıt arşivi TRACES'e aktarım için hazırlanır",
          solves: [
            "Geolokasyon verisi tedarikçilerden farklı formatlarda gelir; eksik ya da hatalı poligonlar ancak beyan aşamasında fark edilir",
            "Mal kabulünden sevkiyata kadar lotlar kütle dengesiyle izlenmediğinde hangi sevkiyatın hangi parsele dayandığı kanıtlanamaz",
            "Risk değerlendirmesi ve kanıt dosyaları dağınık kaldığında yetkili makam taleplerine hızlı ve tutarlı yanıt verilemez",
          ],
          capabilities: [
            {
              title: "Fabrika Zinciri Ve Kütle Dengesi",
              description:
                "Mal kabul, stok, üretim, lot ve sevkiyat adımları kütle dengesiyle bağlanır; her sevkiyat kaynağına kadar izlenir",
            },
            {
              title: "Nokta, Poligon Ve Çoklu Poligon",
              description:
                "Üretim yerleri 4 hektar kuralına göre nokta veya poligon olarak kaydedilir; geometri hataları işaretlenir",
            },
            {
              title: "Tarama Göstergeleri",
              description:
                "31 Aralık 2020 kesim tarihine göre JRC GFC2020 v4 ve Whisp göstergeleri inceleme için işaret üretir; otomatik hüküm vermez",
            },
            {
              title: "Ülke Kıyaslaması Ve Risk Kriterleri",
              description:
                "(AB) 2025/1093 ülke sınıflandırması ve altı risk kriteri her değerlendirmede gerekçesiyle kayda geçer",
            },
            {
              title: "Tedarikçi Portalı",
              description: "Tedarikçiler üretim yerlerini harita üzerinde çizer, beyan ve belgelerini doğrudan yükler",
            },
            {
              title: "Sürümlü Ve Taranmış Belgeler",
              description: "Her belge sürümlenir ve virüs taramasından geçer; geçerlilik tarihleri izlenir",
            },
            {
              title: "DDS Taslakları Ve Kanıt Arşivi",
              description: "Ek II/III'e göre DDS taslakları, beyan paketi, GeoJSON ve kanıt arşivi hazırlanır",
            },
            {
              title: "Hash Zincirli Denetim İzi",
              description:
                "Her işlem değiştirilemez bir zincirde saklanır; on rol tanımıyla yetkiler birbirinden ayrılır",
            },
          ],
          howItWorks: [
            {
              title: "Kapsamı Ve Tedarikçileri Tanımlayın",
              description:
                "Yedi emtia ve CN 2026 kodlarına göre kapsamı belirleyin, tedarikçilerinizi portala davet edin",
            },
            {
              title: "Üretim Yerlerini Toplayın",
              description: "Tedarikçilerden nokta ve poligonları, yasallık ve menşe kanıtlarıyla birlikte alın",
            },
            {
              title: "Tarayın Ve Değerlendirin",
              description:
                "Tarama göstergelerini, ülke kıyaslamasını ve altı risk kriterini değerlendirip gerekçenizi kaydedin",
            },
            {
              title: "Lotları Bağlayın, Beyanı Hazırlayın",
              description:
                "Lotları kütle dengesiyle sevkiyatlara bağlayın; DDS taslağını ve kanıt arşivini hazırlayın",
            },
          ],
          whoItsFor: [
            "Kakao, kahve, palm yağı, kauçuk, soya, ahşap veya sığır ürünlerini AB pazarına sunan şirketler",
            "Bu emtiaları işleyen üreticiler ve fabrikalar",
            "İthalatçılar, ihracatçılar ve tüccarlar",
            "Tedarikçi kanıtını yöneten satın alma ve tedarik zinciri ekipleri",
            "Özen yükümlülüğü sistemini yöneten uyum ekipleri",
          ],
          outputs: [
            "Parsel düzeyinde doğrulanmış geolokasyon kayıtları",
            "Kütle dengeli lot ve sevkiyat izlenebilirliği",
            "Gerekçeli risk değerlendirme kayıtları",
            "Ek II/III'e göre DDS taslakları ve GeoJSON",
            "Yetkili makam taleplerine hazır kanıt arşivi",
          ],
          detailPrimaryCta: "Demo Planla",
        },
        "digital-product-passport-platform": {
          title: "Arvenza Dijital Ürün Pasaportu Platformu",
          summary:
            "Batarya Tüzüğü ve ESPR için dijital ürün pasaportlarını erişim sınıfları, dört göz onayı ve sürüm anlık görüntüleriyle hazırlar ve QR ile yayımlar",
          screenshotAlt:
            "QR kodlu batarya pasaportu, yaşam döngüsü ve sektör şablonlarını gösteren Arvenza Dijital Ürün Pasaportu paneli",
          heroText:
            "Arvenza DPP iki alanda çalışır. Batarya alanı, Tüzük (AB) 2023/1542 kapsamında karbon ayak izi (Madde 7), geri dönüştürülmüş içerik (Madde 8), QR erişimi (Madde 13) ve Ek XIII veri setini yönetir; EV ve LMT bataryalarını ve 2 kWh üzeri endüstriyel bataryaları kapsam kontrolüyle ayırır. DPP alanı ise ESPR (AB) 2024/1781 için tekstil, metal, elektronik, inşaat, çimento, mobilya, lastik, boya ve ambalaj şablonları sunar. Her alan bir erişim sınıfına atanır; pasaportlar dört göz onayıyla yayımlanır ve her sürüm anlık görüntüyle saklanır",
          solves: [
            "Pasaport verisi PLM, ERP, tedarikçi dosyaları ve tablolar arasında dağınıktır; hangi alanın kime açık olacağı tanımsız kalır",
            "Karbon ayak izi ve geri dönüştürülmüş içerik gibi alanlar tedarikçi kanıtına bağlanmadığında yayımlanan bilgi savunulamaz",
            "Ürün değiştiğinde hangi pasaportun güncellenmesi gerektiği bilinmez; yayındaki sürümlerle iç kayıtlar birbirinden ayrışır",
          ],
          capabilities: [
            {
              title: "Batarya Alanı",
              description:
                "Madde 7 karbon ayak izi, Madde 8 geri dönüştürülmüş içerik, Madde 13 QR ve Ek XIII alanları tek veri modelinde",
            },
            {
              title: "ESPR Sektör Şablonları",
              description:
                "Tekstil, metal, elektronik, inşaat, çimento, mobilya, lastik, boya ve ambalaj için hazır alan setleri",
            },
            {
              title: "Alan Bazında Erişim Sınıfları",
              description: "Her alan Herkese açık, Meşru menfaat, Yetkili makam veya Dahili olarak sınıflandırılır",
            },
            {
              title: "Dört Göz Onayı ve Yaşam Döngüsü",
              description:
                "Taslak, İncelemede, Onaylandı, Yayında, Yerini aldı ve Geri çekildi durumları onay kuralıyla ilerler",
            },
            {
              title: "Anlık Görüntü Ve Değişiklik Etkisi",
              description:
                "Her yayın anlık görüntüyle saklanır; kaynak veri değiştiğinde etkilenen pasaportlar işaretlenir",
            },
            {
              title: "QR'lı Herkese Açık Sayfa",
              description:
                "Yayımlanan pasaport, erişim sınıfına göre filtrelenmiş herkese açık sayfada QR ile açılır",
            },
            {
              title: "Tedarikçi Portalı Ve Toplu İçe Aktarma",
              description: "Tedarikçiler veri ve kanıt yükler; CSV ve Excel dosyaları alan eşlemesiyle toplu alınır",
            },
            {
              title: "Açık API ve Güvenlik",
              description:
                "API anahtarlarıyla entegrasyon, denetim kaydı, iki faktörlü doğrulama ve çok kiracılı yalıtım",
            },
          ],
          howItWorks: [
            {
              title: "Ürün Ailelerini Kapsamlayın",
              description: "Batarya kapsamını ve ESPR şablonlarını seçin; ürün ailelerinizi ve modellerinizi tanımlayın",
            },
            {
              title: "Veriyi Ve Kanıtı Toplayın",
              description: "Alanları CSV veya Excel ile içe aktarın, eksikleri tedarikçi portalından isteyin",
            },
            {
              title: "Erişimi Ve Onayı Yönetin",
              description: "Her alanın erişim sınıfını belirleyin; pasaportları dört göz onayından geçirin",
            },
            {
              title: "Yayımlayın Ve Güncel Tutun",
              description: "Pasaportu QR ile yayımlayın; değişiklik etkisi işaretleriyle sürümleri güncel tutun",
            },
          ],
          whoItsFor: [
            "EV, LMT ve endüstriyel batarya üreticileri ve ithalatçıları",
            "ESPR kapsamındaki tekstil, metal, elektronik ve inşaat ürünü üreticileri",
            "Ürün uyumu ve düzenleyici işler ekipleri",
            "Tedarikçi ürün verisini yöneten tedarik zinciri ekipleri",
            "Pasaport verisini kendi sistemlerine bağlamak isteyen BT ekipleri",
          ],
          outputs: [
            "QR ile erişilen, yayına hazır dijital ürün pasaportları",
            "Alan bazında erişim kontrollü veri seti",
            "Onay ve sürüm geçmişiyle eksiksiz denetim izi",
            "Değişiklik etkisi uyarılarıyla güncel pasaport portföyü",
            "API üzerinden kendi sistemlerinize bağlanan pasaport verisi",
          ],
          detailPrimaryCta: "Demo Planla",
        },
      },
    },
  },
};
