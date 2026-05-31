import type { JsonObject } from "@/lib/merge-messages";

export const trSoftwarePortfolioPatch: JsonObject = {
  home: {
    software: {
      description:
        "Sekiz Arvenza çalışma alanı; tedarikçi verisi, hesaplama, kanıt ve raporlama hazırlığını merkezileştirir—sürdürülebilirlik ve uyum programlarınız ANKA danışmanlığıyla birlikte izlenebilir, denetlenebilir ve uygulanabilir kılar.",
      portfolioTitle: "Danışmanlıkla uyumlu dijital çözüm seti",
      portfolioSupport:
        "CBAM, EUDR, DPP, PPWR, tedarikçi kanıtı, ESG raporlama ve agri-iklim modülleri Avrupa uyum gerçeklerine göre şekillenir; ANKA çalışma modeliyle aynı ritimde sunulur.",
      items: [
        "Arvenza CBAM Calculation Engine",
        "Arvenza CBAM Compliance Console",
        "Arvenza EUDR Özen ve İzlenebilirlik Platformu",
        "Arvenza PPWR ve Ambalaj Uyum Platformu",
        "Arvenza Dijital Ürün Pasaportu Platformu",
        "Arvenza Tedarikçi Veri ve Kanıt Akışı",
        "Arvenza ESG Kanıt ve Raporlama Çalışma Alanı",
        "Agri-Climate Platform",
      ],
    },
  },
  softwarePage: {
    meta: {
      title: "Yazılım Çözümleri",
      description:
        "CBAM, EUDR, ambalaj, ürün pasaportu, tedarikçi kanıtı ve ESG raporlaması için Arvenza dijital çalışma alanları—yapılandırılmış veri, denetlenebilir iş akışları ve raporlamaya hazır çıktılar.",
    },
    hero: {
      title: "İzlenebilir uyum ve sürdürülebilirlik operasyonları için kurumsal yazılım",
      description:
        "Danışmanlığın ötesinde ANKA; tedarikçi verisi, gömülü emisyon hesapları, özen yükümlülüğü kayıtları, kanıt dosyaları ve raporlama hazırlığını merkezileştiren Arvenza çalışma alanları sunar—karmaşık düzenleyici programlar disiplinli, incelemeye hazır iş akışları üzerinde yürür.",
      panel: {
        title: "Yapılandırılmış dijital iş akışları",
        description:
          "Danışmanlıkla birlikte pratik çalışma alanları: daha net sahiplik, güçlü izlenebilirlik ve ekiplerinizin denetim ve alıcı incelemelerinde savunabileceği çıktılar.",
        items: [
          "Tedarikçi verisi ve kanıt disiplini",
          "Hesaplama ve maruziyet görünürlüğü",
          "Özen yükümlülüğü ve izlenebilirlik kayıtları",
          "Raporlama ve beyan hazırlığı",
        ],
      },
    },
    portfolio: {
      title: "Arvenza Yazılım Portföyü",
      description:
        "Gerçek ithalatçı, ihracatçı ve üretici ihtiyaçlarına göre şekillenen sekiz modül. Her platform veri modeli, tedarikçi takibi, kanıt ve çıktıları kurumsal bir çalışma alanında toplar—kart görselleri canlı ürün ekranlarıdır.",
      actions: {
        viewSolution: "Çözümü İncele",
        requestDemo: "Demo Talep Et",
        explorePlatformStructure: "Platform Yapısını İnceleyin",
      },
      previewBadge: "Platform önizlemesi",
      cardPreview: {
        "cbam-calculation-engine": {
          chips: ["Gömülü emisyon", "Tedarikçi veri modeli", "Raporlamaya hazır çıktılar"],
        },
        "cbam-compliance-console": {
          chips: ["İthalat portföy görünümü", "Sertifika maruziyeti", "Tedarikçi takibi"],
        },
        "eudr-due-diligence-traceability": {
          chips: ["Menşe ve geolokasyon", "Risk sınıflandırması", "Beyan hazırlığı"],
        },
        "digital-product-passport-platform": {
          chips: ["Ürün veri mimarisi", "İzlenebilirlik kayıtları", "Pasaport alanları"],
        },
        "packaging-compliance-tool": {
          chips: ["Ambalaj envanteri", "Malzeme kompozisyonu", "Pazar yükümlülük haritası"],
        },
        "supplier-data-evidence-workflow": {
          chips: ["Yapılandırılmış veri talepleri", "Eksik alan takibi", "Onay izi"],
        },
        "esg-evidence-reporting-workspace": {
          chips: ["Kanıt deposu", "Sorumluluk takibi", "Açıklama hazırlığı"],
        },
        "agri-climate-platform": {
          chips: ["Arazi ve faaliyet kayıtları", "Doğrulama hazırlığı", "Portföy görünürlüğü"],
        },
      },
      products: {
        "cbam-calculation-engine": {
          title: "Arvenza CBAM Calculation Engine",
          summary:
            "Tedarikçi emisyon verisi, gömülü emisyon hesapları, öncül girdiler ve kanıtı tek bir yönetilen CBAM çalışma alanında toplar—ürün ve tesis düzeyinde raporlama hazırlığı raporlama yılları boyunca izlenebilir kalır.",
          modalVisualCaption:
            "Tedarikçi incelemesi, hesaplama kontrolleri ve raporlamaya hazır çıktı yapısı içeren CBAM portföy paneli",
          bullets: [
            "Ürün, tesis, GTİP/CN kodu ve raporlama yılı kayıt modeli",
            "İnceleme, revizyon ve onay akışlı tedarikçi veri toplama",
            "Öncül ve hurda yönetimiyle doğrudan ve dolaylı emisyonlar",
            "Kanıtla ilişkilendirilmiş varsayımlar, kaynaklar ve metodoloji notları",
            "Raporlamaya hazır hesaplama dosyaları ve denetim dostu kayıt düzeni",
          ],
          screenshotAlt:
            "Tedarikçi verisi, gömülü emisyonlar ve inceleme akışını gösteren Arvenza CBAM Calculation Engine paneli",
          heroText:
            "Arvenza CBAM Calculation Engine, tedarikçi veri toplamadan gömülü emisyon hesaplamasına ve raporlama hazırlığına kadar tüm süreci yapılandırır. İthalatçı ve tedarikçi ekipleri ürün, tesis, GTİP/CN kodu, enerji, öncül ve kanıt verilerini tek bir kontrollü modelde çalışır—hesaplama çıktıları açıklanabilir, revize edilebilir ve uzman metodoloji yargısının yerini almadan CBAM raporlama döngülerine hazır kalır.",
          solves: [
            "CBAM kapsamındaki tedarikçi verisi e-posta, elektronik tablo ve dağınık dosyalarla gelir—sahiplik, varsayım ve kanıt için tek kayıt düzeni oluşmaz.",
            "Öncül girdiler, enerji verisi ve revizyon geçmişi yönetilen bir akışın dışında kaldığında gömülü emisyon hesapları izlenebilirliğini kaybeder.",
            "Hesaplama çıktıları kaynaklara, onaylara ve metodoloji notlarına geri bağlanamadığında raporlama ve doğrulama talepleri boşlukları ortaya çıkarır.",
          ],
          capabilities: [
            {
              title: "CBAM veri modeli ve kapsam kontrolü",
              description:
                "Ürün, tesis, GTİP/CN kodu ve raporlama yılı kayıtlarını net sahiplik ve kapsam sınırlarıyla tanımlar.",
            },
            {
              title: "Tedarikçi veri toplama akışı",
              description:
                "Üretim, enerji, öncül ve tesis verilerini inceleme ve revizyon kontrolleriyle yapılandırılmış talepler üzerinden toplar.",
            },
            {
              title: "Doğrudan ve dolaylı emisyon yönetimi",
              description:
                "Doğrudan ve dolaylı emisyon girdilerini tutarlı hesaplama disipliniyle ayırır ve dokümante eder.",
            },
            {
              title: "Öncül, hurda ve malzeme girdileri",
              description:
                "Gömülü emisyon sonuçlarını etkileyen öncül zincirleri, hurda akışları ve malzeme girdilerini izler.",
            },
            {
              title: "Kanıt ve belge ilişkilendirme",
              description:
                "Kanıt dosyalarını veri alanları, varsayımlar ve onay adımlarına bağlayarak denetlenebilir bir iz oluşturur.",
            },
            {
              title: "Alıcı inceleme ve onay akışı",
              description:
                "Çıktılar kesinleşmeden önce iç inceleme, tedarikçi revizyon döngüleri ve onay kapılarını destekler.",
            },
            {
              title: "Metodoloji ve varsayım notları",
              description:
                "Sayısal çıktıların yanında hesaplama varsayımlarını, referans kaynaklarını ve metodoloji notlarını kaydeder.",
            },
            {
              title: "Raporlamaya hazır çıktı paketleme",
              description:
                "CBAM raporlama hazırlığına uygun yapılandırılmış hesaplama çıktıları ve kayıt özetleri hazırlar.",
            },
          ],
          howItWorks: [
            {
              title: "Kapsam ve veri modelini tanımlayın",
              description:
                "Ürün, tesis, tedarikçi ve raporlama yılı kapsamını gerekli veri alanları ve kanıt kurallarıyla belirleyin.",
            },
            {
              title: "Tedarikçi girdilerini toplayın ve doğrulayın",
              description:
                "Yapılandırılmış veri toplama çalıştırın, doğrulama kontrolleri uygulayın ve kanıtla bağlantılı revizyon döngülerini yönetin.",
            },
            {
              title: "Gömülü emisyonları hesaplayın",
              description:
                "Dokümante edilmiş varsayımlar, öncüller ve enerji girdileriyle kontrollü hesaplama adımlarını yürütün.",
            },
            {
              title: "İnceleyin, onaylayın ve çıktıları paketleyin",
              description:
                "Onay akışını tamamlayın ve raporlamaya hazır hesaplama dosyaları ile denetim dostu kayıtlar hazırlayın.",
            },
          ],
          whoItsFor: [
            "CBAM gömülü emisyon raporlamasına hazırlanan ithalatçılar",
            "Alıcı CBAM veri taleplerine yanıt veren üreticiler",
            "Hesaplama metodolojisini yöneten sürdürülebilirlik ve uyum ekipleri",
            "Tedarikçi veri toplamayı koordine eden tedarik zinciri ekipleri",
            "CBAM hazırlığına destek veren danışmanlar ve doğrulama hazırlık ekipleri",
          ],
          outputs: [
            "Ürün ve tesis düzeyinde hesaplama kayıtları",
            "Tedarikçi verisi ve varsayım dokümantasyonu",
            "Kanıtla ilişkilendirilmiş hesaplama dosyaları",
            "İnceleme ve onay denetim izi",
            "Raporlamaya hazır CBAM çıktı paketleri",
          ],
          detailPrimaryCta: "Demo Talep Et",
        },
        "cbam-compliance-console": {
          title: "Arvenza CBAM Compliance Console",
          summary:
            "İthalatçı ekiplerine GTİP/CN kodları ve ithalat hatları genelinde gömülü emisyon hesapları, tedarikçi beyan takibi, sertifika maruziyeti ve CBAM hazırlığı için merkezi bir konsol sunar.",
          modalVisualCaption:
            "İthalat portföy maruziyeti, tedarikçi durumu ve hesaplama izlemesi içeren CBAM Compliance Console paneli",
          bullets: [
            "İthalat portföyü ve GTİP/CN kodu maruziyet görünürlüğü",
            "Hat ve parti düzeyinde gömülü emisyon hesapları",
            "Doğrulama kontrolleriyle tedarikçi beyan toplama",
            "Sertifika maliyeti ve yükümlülük maruziyet sinyalleri",
            "Beyan dönemi hazırlığı için yönetim paneli",
          ],
          screenshotAlt:
            "İthalat maruziyeti, tedarikçi veri durumu ve CBAM akış izlemesini gösteren Arvenza CBAM Compliance Console",
          heroText:
            "Arvenza CBAM Compliance Console; GTİP/CN kodları, tedarikçi beyanları, gömülü emisyon sonuçları ve sertifika maruziyetini ithalatçı odaklı tek bir çalışma alanında toplar. Finans, ticaret ve uyum ekipleri tutarlı hesaplama mantığı, görünür veri boşlukları ve beyan dönemlerinden önce yönetim düzeyinde hazırlık sinyalleri kazanır—düzenleyici yorumun yerini almadan.",
          solves: [
            "İthalat portföyleri yüzlerce GTİP/CN kodu ve tedarikçiyi kapsar; CBAM hazırlığı hâlâ dağınık tablolar ve gelen kutusu takibiyle yürür.",
            "Her ticaret hattı farklı kontroller uyguladığında gömülü emisyon hesapları ve tedarikçi kanıtı tutarlılığını kaybeder.",
            "Sertifika maruziyeti ve maliyet sinyalleri, raporlama son tarihleri inceleme penceresini daraltana kadar karar vericilerden gizli kalır.",
          ],
          capabilities: [
            {
              title: "İthalat portföyü ve GTİP/CN kodu eşlemesi",
              description:
                "Kapsamdaki ürünleri, GTİP/CN kodlarını ve tedarikçi ilişkilerini tek portföy görünümünde düzenler.",
            },
            {
              title: "Parti ve hat düzeyinde hesaplamalar",
              description:
                "Tutarlı metodoloji kontrolleriyle hatlar ve partiler genelinde gömülü emisyon hesapları yürütür.",
            },
            {
              title: "Tedarikçi beyan toplama",
              description:
                "Tedarikçi veri taleplerini, yanıtları ve eksik alan takibini izlenebilir bir akışta yapılandırır.",
            },
            {
              title: "Referans destekli doğrulama kontrolleri",
              description:
                "Hesaplamalar raporlama kullanımına kabul edilmeden önce doğrulama mantığı ve referans kontrolleri uygular.",
            },
            {
              title: "Sertifika maruziyet görünürlüğü",
              description:
                "Finans ve yönetim incelemesi için sertifika hacmi, maliyet maruziyeti ve yükümlülük sinyallerini görünür kılar.",
            },
            {
              title: "Veri boşluğu ve durum izleme",
              description:
                "Ürün ve tedarikçi bazında eksik verileri, açık revizyonları ve hazırlık durumunu vurgular.",
            },
            {
              title: "İç inceleme akışı",
              description:
                "Çıktılar raporlama hazırlığına geçmeden önce inceleme kapıları, notlar ve onay adımlarını destekler.",
            },
            {
              title: "Yönetim hazırlık paneli",
              description:
                "CBAM hazırlık ilerlemesi, öncelikler ve risk yoğunlaşması için üst düzey görünürlük sağlar.",
            },
          ],
          howItWorks: [
            {
              title: "İthalat kapsamını konsolide edin",
              description:
                "GTİP/CN kodları, tedarikçiler ve ithalat hatlarını net sahiplikle tek CBAM kontrol yüzeyine eşleyin.",
            },
            {
              title: "Tedarikçi verisini toplayın ve doğrulayın",
              description:
                "Beyanları toplayın, referans kontrolleri uygulayın ve yapılandırılmış takiple eksik alanları izleyin.",
            },
            {
              title: "Hesaplayın ve maruziyeti izleyin",
              description:
                "Parti hesaplamalarını yürütün ve veri kalitesi sinyalleriyle birlikte sertifika maruziyetini izleyin.",
            },
            {
              title: "İnceleyin ve raporlama çıktılarını hazırlayın",
              description:
                "İç incelemeyi tamamlayın ve beyan dönemi hazırlığı için hesaplama çıktılarını paketleyin.",
            },
          ],
          whoItsFor: [
            "İthalat ve ticaret operasyon ekipleri",
            "CBAM maliyet maruziyetini değerlendiren finans ekipleri",
            "CBAM hesaplama disiplinini yöneten uyum ekipleri",
            "Tedarikçi beyanlarını koordine eden satın alma ekipleri",
            "Portföy düzeyinde hazırlık görünürlüğü gerektiren yönetim ekipleri",
          ],
          outputs: [
            "Doğrulama notlarıyla parti hesaplama çıktıları",
            "Tedarikçi takip ve eksik veri günlükleri",
            "Sertifika maruziyet özetleri",
            "İç inceleme ve onay kayıtları",
            "Yönetim hazırlık panelleri",
          ],
          detailPrimaryCta: "Demo Talep Et",
        },
        "eudr-due-diligence-traceability": {
          pill: "EUDR",
          status: "selected_use",
          title: "Arvenza EUDR Özen Yükümlülüğü ve İzlenebilirlik Platformu",
          summary:
            "EUDR kapsamındaki ürünler için özen yükümlülüğünü yapılandırır—tedarikçi beyanları, menşe verisi, geolokasyon kayıtları, risk sınıflandırması ve kanıtı tek bir beyan hazırlığı akışında birleştirir.",
          modalTagline:
            "EUDR kapsamındaki ürünler için özen yükümlülüğünü yapılandırır—tedarikçi beyanları, menşe verisi, geolokasyon kayıtları, risk sınıflandırması ve kanıtı tek bir beyan hazırlığı akışında birleştirir.",
          modalWhatFor:
            "1 Ocak 2027 itibarıyla EUDR özen yükümlülüğü yalnızca ürün listelerinden ibaret değildir. Tedarikçi beyanları, parti eşleştirmeleri, menşe ve geolokasyon verisi, risk değerlendirme sonuçları ve kanıt dosyaları tek bir izlenebilir kayıt modelinde yönetilmelidir.",
          modalTeamValue:
            "Platform; EUDR ürün ve tedarik zinciri verisini merkezileştirir, eksik bilgileri görünür kılar, risk değerlendirme adımlarını dokümante eder ve beyan hazırlığı için gerekli kayıt düzenini güçlendirir.",
          modalPrimaryCta: "EUDR Hazırlığını Planlayın",
          modalSecondaryCta: "Platform Yapısını İnceleyin",
          detailPrimaryCta: "EUDR Hazırlığını Planlayın",
          detailSecondaryCta: "Platform Yapısını İnceleyin",
          bullets: [
            "Parti bağlantılı ürün ve GTİP/HS kapsam kaydı",
            "Ürün düzeyinde tedarikçi beyanları ve menşe verisi",
            "Kanıtla birlikte geolokasyon ve üretim alanı kayıtları",
            "Durum sınıflandırmalı risk değerlendirme akışı",
            "Eksik veri, revizyon ve onay kontrolleri",
            "Beyan hazırlığı için yönetim paneli",
          ],
          screenshotAlt: "Özen yükümlülüğü ve izlenebilirlik akışları için Arvenza EUDR platform paneli",
          modalVisualCaption:
            "Menşe kayıtları, risk durumu ve beyan hazırlığı görünürlüğü içeren EUDR özen yükümlülüğü paneli",
          heroText:
            "Arvenza EUDR Özen Yükümlülüğü ve İzlenebilirlik Platformu; tedarikçi beyanları, menşe ve geolokasyon verisi, risk değerlendirme sonuçları ile kanıt dosyalarını merkezileştirerek kuruluşları operasyonel EUDR gerekliliklerine hazırlar. Ekipler dağınık dosya toplamadan yönetilen bir akışa geçer—eksik alanlar, revizyonlar ve hazırlık durumu görünür kalır; otomatik yasal uyum iddiası olmadan beyan hazırlığını destekler.",
          solves: [
            "EUDR kapsamındaki ürün ve tedarik zinciri verisi tablolar, e-posta ve tedarikçi portalları arasında dağılır—tek bir hazırlık görünümü oluşmaz.",
            "Menşe, geolokasyon ve risk değerlendirme adımları tutarsız dokümante edilir; denetçi veya gümrük taleplerinde izlenebilirlik zayıflar.",
            "Eksik tedarikçi verisi, parti uyumsuzlukları ve revizyon geçmişi tek denetlenebilir akışta izlenemediğinde beyan hazırlığı durur.",
          ],
          capabilities: [
            {
              title: "Ürün ve GTİP/HS kapsam kaydı",
              description:
                "Kapsamdaki ürünler, kod eşleştirmeleri ve parti ilişkileri için yapılandırılmış kayıtlar tutar.",
            },
            {
              title: "Tedarikçi beyan yönetimi",
              description:
                "Tedarikçi beyanlarını ürünlere, partilere ve menşe kayıtlarına bağlı toplar ve ilişkilendirir.",
            },
            {
              title: "Menşe ve geolokasyon kayıtları",
              description:
                "Arazi veya üretim alanı verilerini geolokasyon koordinatları ve destekleyici kanıtla yönetir.",
            },
            {
              title: "Risk değerlendirme ve sınıflandırma",
              description:
                "Risk değerlendirme sonuçlarını durum sınıfları, gerekçe ve sahiplikle dokümante eder.",
            },
            {
              title: "Kanıt dosyası ve belge takibi",
              description:
                "Sertifikalar, haritalar ve destekleyici belgeleri ürünlere ve kontrol adımlarına izlenebilir bağlar.",
            },
            {
              title: "Eksik veri ve revizyon akışı",
              description:
                "Boşlukları, tedarikçi revizyonlarını ve onay adımlarını kontrollü takip ritminde izler.",
            },
            {
              title: "Parti ve ürün eşleştirme mantığı",
              description:
                "Ürün partilerini tedarikçi, menşe ve risk kayıtlarıyla tutarlı izlenebilirlik için hizalar.",
            },
            {
              title: "Beyan hazırlığı paneli",
              description:
                "Hazırlık durumu, öncelikler ve açık bulguları yönetim incelemesi için birleştirir.",
            },
          ],
          howItWorks: [
            {
              title: "Kapsam ve ürün kayıtlarını tanımlayın",
              description:
                "Kapsamdaki ürünleri, GTİP/HS kodlarını, tedarikçileri ve parti yapılarını veri gereksinimleriyle belirleyin.",
            },
            {
              title: "Menşe, geolokasyon ve kanıt toplayın",
              description:
                "Tedarikçi beyanları, üretim alanı verisi ve kanıt dosyalarını yapılandırılmış kayıtlarda toplayın.",
            },
            {
              title: "Riski değerlendirin ve durumu sınıflandırın",
              description:
                "Risk değerlendirme adımlarını yürütün, durum sınıfları atayın ve sonuçları sahiplikle dokümante edin.",
            },
            {
              title: "Boşlukları kapatın ve hazırlığı güçlendirin",
              description:
                "Beyan kayıtları incelemeye hazır olana kadar revizyon, onay ve eksik alan takibini yönetin.",
            },
          ],
          whoItsFor: [
            "AB pazarına EUDR kapsamındaki emtiaları sunan şirketler",
            "İthalatçı, ihracatçı, üretici ve ticaret firmaları",
            "Tedarikçi kanıtı toplayan satın alma ve tedarik zinciri ekipleri",
            "Özen yükümlülüğü kayıt disiplinini yöneten uyum ekipleri",
            "EUDR beyan ve izlenebilirlik gerekliliklerine hazırlanan kuruluşlar",
          ],
          outputs: [
            "Yapılandırılmış EUDR ürün ve tedarik zinciri kayıtları",
            "Durum sınıflandırmalı risk değerlendirme özetleri",
            "Geolokasyon ve menşe kanıt paketleri",
            "Eksik veri ve revizyon takip günlükleri",
            "Beyan hazırlığı panelleri ve kayıt dışa aktarımları",
          ],
        },
        "digital-product-passport-platform": {
          title: "Arvenza Dijital Ürün Pasaportu Platformu",
          summary:
            "Pasaporta hazır ürün veri mimarisi oluşturur—malzemeler, bileşenler, tedarikçi kayıtları, teknik dokümantasyon ve sürdürülebilirlik beyanlarını izlenebilir bir açıklama çalışma alanında birleştirir.",
          modalVisualCaption:
            "Ürün portföy tamamlanması, izlenebilirlik kayıtları ve pazar hazırlığı içeren Dijital Ürün Pasaportu paneli",
          bullets: [
            "Ürün ve bileşen veri mimarisi",
            "Malzeme kompozisyonu ve tedarikçi kayıt bağlantısı",
            "Teknik dokümantasyon ve uyum beyanları",
            "İzlenebilirlik ve revizyon geçmişi disiplini",
            "Pasaport uyumlu veri alanları ve hazırlık skoru",
          ],
          screenshotAlt:
            "Ürün portföyü, tamamlanma durumu ve izlenebilirlik kayıtlarını gösteren Arvenza Dijital Ürün Pasaportu Platformu paneli",
          heroText:
            "Arvenza Dijital Ürün Pasaportu Platformu; Dijital Ürün Pasaportu gerekliliklerinin talep ettiği ürün bilgisi, teknik kayıtlar ve izlenebilirlik verisini yapılandırır. Ürün, uyum ve tedarik zinciri ekipleri tek bir veri mimarisinden çalışır—malzeme iddiaları, tedarikçi kayıtları ve açıklama alanları tutarlı, revize edilebilir ve pasaport uyumlu çıktılara hazır kalır.",
          solves: [
            "Ürün sürdürülebilirlik ve uyum verisi PLM sistemleri, tedarikçi dosyaları ve iç tablolar arasında dağılır—pasaport uyumlu yapı oluşmaz.",
            "Revizyonlar ve kanıtlar açıklama alanlarına bağlanmadığında malzeme, bileşen ve tedarikçi kayıtları izlenebilirliğini kaybeder.",
            "Pazar bazlı pasaport gereklilikleri, ekipler veri sahipliği ve güncelleme ritmini sürdüremeden hızla çoğalır.",
          ],
          capabilities: [
            {
              title: "Ürün veri mimarisi",
              description:
                "Pasaportla ilgili ürün ve bileşen verisi için varlıkları, hiyerarşileri ve sahipliği tanımlar.",
            },
            {
              title: "Malzeme ve bileşen kaydı",
              description:
                "Malzemeleri, BOM yapılarını ve bileşen niteliklerini net güncelleme sorumluluklarıyla kaydeder.",
            },
            {
              title: "Tedarikçi ve kaynak kayıtları",
              description:
                "Tedarikçi beyanlarını, sertifikaları ve kaynak verisini ürün kayıtlarına bağlar.",
            },
            {
              title: "Teknik dokümantasyon bağlantısı",
              description:
                "Teknik dosyaları, test raporlarını ve uyum belgelerini ürün veri nesneleriyle ilişkilendirir.",
            },
            {
              title: "Sürdürülebilirlik beyan alanları",
              description:
                "Sürdürülebilirlik iddialarını ve destekleyici kanıtları pasaport uyumlu alan setlerine göre yapılandırır.",
            },
            {
              title: "İzlenebilirlik ve revizyon kontrolü",
              description:
                "Denetim dostu kayıtlar için revizyon geçmişi, kanıt bağlantıları ve onay notlarını korur.",
            },
            {
              title: "Pazar kapsamı ve yükümlülük haritası",
              description:
                "Ürün kapsamını pazar bazlı pasaport veri ihtiyaçları ve açık gerekliliklerle eşler.",
            },
            {
              title: "Pasaport hazırlık görünümleri",
              description:
                "Ürün ve portföy düzeyinde tamamlanma durumu, boşluklar ve öncelikli aksiyonları görünür kılar.",
            },
          ],
          howItWorks: [
            {
              title: "Ürünleri ve pazarları kapsamlandırın",
              description:
                "Ürün kapsamını, hedef pazarları ve yönetilmesi gereken pasaport veri nesnelerini netleştirin.",
            },
            {
              title: "Kayıtları ve kanıtı yapılandırın",
              description:
                "Malzeme, tedarikçi ve teknik kayıtları bağlantılı kanıt ve sahiplikle oluşturun.",
            },
            {
              title: "Doğrulayın ve veri boşluklarını kapatın",
              description:
                "Hazırlık kontrolleri çalıştırın, eksik alanları izleyin ve tedarikçi takibini tek çalışma alanında yönetin.",
            },
            {
              title: "Pasaport uyumlu çıktıları hazırlayın",
              description:
                "Açıklama ve inceleme adımları için yapılandırılmış veri paketleri ve hazırlık özetleri dışa aktarın.",
            },
          ],
          whoItsFor: [
            "Ürün uyumu ve düzenleyici işler ekipleri",
            "Ürün düzeyinde açıklama hazırlayan sürdürülebilirlik ekipleri",
            "Teknik dokümantasyon ve kalite ekipleri",
            "Tedarikçi ürün verisini yöneten tedarik zinciri ekipleri",
            "Pasaporta hazır veri altyapısı kuran üreticiler",
          ],
          outputs: [
            "Yapılandırılmış ürün ve bileşen veri görünümleri",
            "İzlenebilirlik ve kanıt kayıt özetleri",
            "Pasaport uyumlu veri alanı dışa aktarımları",
            "Hazırlık ve boşluk takip panelleri",
            "Revizyon ve onay denetim izleri",
          ],
          detailPrimaryCta: "Demo Talep Et",
        },
        "packaging-compliance-tool": {
          title: "Arvenza PPWR ve Ambalaj Uyum Platformu",
          summary:
            "Ambalaj reçeteleri, malzeme kompozisyonu, tedarikçi beyanları ve pazar bazlı PPWR yükümlülüklerini merkezileştirir—tablo takibini yönetilen bir uyum çalışma alanı ve aksiyon alınabilir bulgularla değiştirir.",
          modalVisualCaption:
            "Envanter, tedarikçi belgeleri ve pazar yükümlülük haritası içeren PPWR ve ambalaj uyum çalışma alanı",
          bullets: [
            "Bileşen hiyerarşili ambalaj ve malzeme envanteri",
            "Geri dönüştürülmüş içerik ve geri dönüştürülebilirlik kanıt takibi",
            "Tedarikçi beyan ve belge takip akışı",
            "Ülke ve pazar bazlı yükümlülük haritalama",
            "Açık bulgular, sahiplik ve yönetim paneli",
          ],
          screenshotAlt:
            "Uyum özeti ve açık bulguları gösteren Arvenza PPWR ve Ambalaj Uyum Platformu paneli",
          heroText:
            "Arvenza PPWR ve Ambalaj Uyum Platformu; satın alma, kalite ve düzenleyici ekiplere ambalaj verisi, tedarikçi dokümantasyonu ve pazar bazlı yükümlülükler için tek çalışma alanı sunar. Ekipler gelen kutusu takibini yapılandırılmış envanter, kanıtla bağlantılı malzeme kayıtları ve görünür açık bulgularla değiştirir—otomatik yasal uygunluk iddiası olmadan PPWR hazırlığını güçlendirir.",
          solves: [
            "Ambalaj uyum verisi tedarikçiler, SKU'lar ve ulusal kurallar arasında parçalanır—tek envanter veya kanıt yapısı oluşmaz.",
            "Denetim veya müşteri taleplerinde geri dönüştürülmüş içerik ve malzeme iddiaları izlenebilir tedarikçi dokümantasyonundan yoksun kalır.",
            "Pazar bazlı PPWR yükümlülükleri ve açık bulgular informal izlenir; yanıt süreleri uzar ve sahiplik belirsizleşir.",
          ],
          capabilities: [
            {
              title: "Ambalaj envanteri ve BOM yapısı",
              description:
                "Ambalaj bileşenlerini, malzemeleri ve hiyerarşileri net ürün bağlantısıyla modeller.",
            },
            {
              title: "Malzeme kompozisyon kayıtları",
              description:
                "Malzeme türleri, ağırlıklar ve kompozisyon verisini revizyon disipliniyle kaydeder.",
            },
            {
              title: "Geri dönüştürülmüş içerik ve geri dönüştürülebilirlik kanıtı",
              description:
                "Tedarikçi beyanlarını ve test kanıtlarını geri dönüştürülmüş içerik alanlarına bağlar.",
            },
            {
              title: "Tedarikçi belge akışı",
              description:
                "Belge taleplerini, gönderimleri, boşlukları ve tedarikçi sahipliğiyle takibi izler.",
            },
            {
              title: "Pazar ve ülke yükümlülük haritası",
              description:
                "Ambalaj kapsamını ülke ve pazar bazlı gereklilikler ve kontrol noktalarıyla eşler.",
            },
            {
              title: "Uyum bulguları ve aksiyon listesi",
              description:
                "Açık bulguları sahip, son tarih ve durumla operasyonel takip için önceliklendirir.",
            },
            {
              title: "Belge hazırlık takibi",
              description:
                "İnceleme döngüleri için gerekli teknik dosya, beyan ve çıktı paketlerini izler.",
            },
            {
              title: "Yönetim uyum paneli",
              description:
                "Hazırlık, riskler ve tamamlanma durumu için portföy düzeyinde görünürlük sağlar.",
            },
          ],
          howItWorks: [
            {
              title: "Ambalaj veri setini oluşturun",
              description:
                "Bileşenleri, malzemeleri, tedarikçileri ve pazar kapsamını yönetilen bir envanterde tanımlayın.",
            },
            {
              title: "Beyanları ve kanıtı toplayın",
              description:
                "Tedarikçi belge akışlarını yürütün ve kanıtı malzeme alanlarına bağlayın.",
            },
            {
              title: "Yükümlülükleri eşleyin ve kontrolleri çalıştırın",
              description:
                "Pazar bazlı kontrol noktalarını uygulayın ve bulguları net sahiplikle kaydedin.",
            },
            {
              title: "Aksiyonları önceliklendirin ve çıktıları hazırlayın",
              description:
                "Boşlukları kapatın, özet raporlar hazırlayın ve iç/müşteri incelemesi için paketler oluşturun.",
            },
          ],
          whoItsFor: [
            "Ambalaj ve ürün geliştirme ekipleri",
            "Ambalaj tedarikçilerini yöneten satın alma ekipleri",
            "Kalite ve düzenleyici uyum ekipleri",
            "Ambalaj etkilerini raporlayan sürdürülebilirlik ekipleri",
            "Ulusal yükümlülükleri izleyen ticaret ve pazar erişim ekipleri",
          ],
          outputs: [
            "Ambalaj envanteri ve malzeme kompozisyon görünümleri",
            "Tedarikçi beyan ve kanıt paketleri",
            "Pazar yükümlülük haritası özetleri",
            "Açık bulgu ve aksiyon takip günlükleri",
            "Yönetim uyum panelleri ve rapor dışa aktarımları",
          ],
          detailPrimaryCta: "Demo Talep Et",
        },
        "supplier-data-evidence-workflow": {
          pill: "Tedarikçi verisi",
          title: "Arvenza Tedarikçi Veri Toplama ve Kanıt Akışı",
          summary:
            "Gelen kutusu odaklı tedarikçi takibini yapılandırılmış veri talepleri, eksik alan izleme, kanıt bağlantısı ve onay akışlarıyla değiştirir—Scope 3, alıcı anketleri ve tedarik zinciri uyum programları için.",
          modalVisualCaption:
            "Talep takibi, eksik alanlar, kanıt dosyaları ve onay durumu içeren tedarikçi veri çalışma alanı",
          bullets: [
            "Şablon tabanlı tedarikçi veri talepleri ve yanıt toplama",
            "Sahip atamalı eksik alan takibi ve son tarihler",
            "Yanıtlara ve kontrol adımlarına kanıt dosyası bağlantısı",
            "Revizyon, onay ve denetim izi disiplini",
            "Alıcı ve uyum talepleri için hazırlık paneli",
          ],
          screenshotAlt:
            "Talep durumu ve kanıt takibini gösteren Arvenza Tedarikçi Veri Toplama ve Kanıt Akışı paneli",
          heroText:
            "Arvenza Tedarikçi Veri Toplama ve Kanıt Akışı; kuruluşların tedarikçi verisini talep etme, doğrulama ve onaylama biçimini merkezileştirir. Sürdürülebilirlik, satın alma ve uyum ekipleri dağınık e-posta trafiğinden görünür boşluklar, bağlantılı kanıt ve onay geçmişi olan yapılandırılmış taleplere geçer—Scope 3, alıcı denetimleri ve düzenleyici veri ihtiyaçlarına daha güçlü yanıt verir.",
          solves: [
            "Tedarikçi veri programları; talepler, yanıtlar ve kanıt e-posta dizilerinde kaldığında durum görünürlüğü ve sahiplik olmadan durur.",
            "Eksik alanlar ve revizyon döngüleri ölçekte izlenemediğinde alıcı yanıtları ve uyum son tarihleri gecikir.",
            "Belgeler belirli veri alanlarına, tedarikçilere ve onay adımlarına bağlanamadığında kanıt disiplini bozulur.",
          ],
          capabilities: [
            {
              title: "Yapılandırılmış veri talep şablonları",
              description:
                "Program veya alıcı gereksinimlerine uyarlanmış standart alan setleri ve talep mantığı dağıtır.",
            },
            {
              title: "Tedarikçi yanıt toplama",
              description:
                "Doğrulama kuralları, alan düzeyinde notlar ve iletişim geçmişiyle yanıtları toplar.",
            },
            {
              title: "Eksik alan ve boşluk takibi",
              description:
                "Eksik alanları sahip, öncelik ve takip durumuyla tek panelde görünür kılar.",
            },
            {
              title: "Kanıt dosyası yönetimi",
              description:
                "Sertifikaları, beyanları ve destekleyici dosyaları taleplere, alanlara ve onaylara bağlar.",
            },
            {
              title: "Revizyon ve onay akışı",
              description:
                "İnceleme kapıları, revizyon döngüleri ve imza adımlarını net denetim iziyle yönetir.",
            },
            {
              title: "Tedarikçi iletişim görünürlüğü",
              description:
                "Talep geçmişini, hatırlatmaları ve tedarikçi etkileşimlerini veri kayıtlarıyla birlikte tutar.",
            },
            {
              title: "Program ve alıcı talep eşlemesi",
              description:
                "Tedarikçi veri toplamayı Scope 3, CBAM, EUDR veya alıcıya özel gereksinimlerle hizalar.",
            },
            {
              title: "Hazırlık ve tamamlanma paneli",
              description:
                "Tamamlanma oranlarını, açık boşlukları ve onay durumunu yönetim incelemesi için gösterir.",
            },
          ],
          howItWorks: [
            {
              title: "Talep kapsamını ve şablonları tanımlayın",
              description:
                "Her program için tedarikçi kapsamı, gerekli alanlar, kanıt kuralları ve sahipliği belirleyin.",
            },
            {
              title: "Talepleri gönderin ve yanıtları toplayın",
              description:
                "Yapılandırılmış talepler gönderin, yanıtları alın ve eksik alanları gerçek zamanlı izleyin.",
            },
            {
              title: "Kanıtı bağlayın ve incelemeyi yürütün",
              description:
                "Belgeleri ekleyin, doğrulama kontrolleri uygulayın ve revizyon döngülerini inceleyicilerle yönetin.",
            },
            {
              title: "Onaylayın ve hazırlık çıktılarını dışa aktarın",
              description:
                "Onayları tamamlayın ve raporlama veya alıcı gönderimi için yapılandırılmış kayıtlar hazırlayın.",
            },
          ],
          whoItsFor: [
            "Tedarik zinciri ve satın alma ekipleri",
            "Scope 3 veri programları yürüten sürdürülebilirlik ekipleri",
            "Alıcı ve düzenleyici taleplere yanıt veren uyum ekipleri",
            "Tedarikçi beyanlarını doğrulayan kalite ekipleri",
            "Çok tedarikçili veri toplamayı koordine eden operasyon ekipleri",
          ],
          outputs: [
            "Alan düzeyinde geçmişli yapılandırılmış tedarikçi veri kayıtları",
            "Eksik alan ve takip günlükleri",
            "Yanıtlara bağlı kanıt paketleri",
            "Onay ve revizyon denetim izleri",
            "Hazırlık panelleri ve dışa aktarma dosyaları",
          ],
          detailPrimaryCta: "Demo Talep Et",
        },
        "esg-evidence-reporting-workspace": {
          pill: "ESG",
          title: "Arvenza ESG Kanıt ve Raporlama Çalışma Alanı",
          summary:
            "CSRD/ESRS odaklı kanıt deposu, açıklama alanı sahipliği, boşluk takibi ve raporlama hazırlığı için çalışma alanı oluşturur—kurumsal sürdürülebilirlik raporlaması denetlenebilir kayıtlar üzerinde yürür.",
          modalVisualCaption:
            "Kanıt deposu, açıklama alanı sahipliği ve hazırlık görünürlüğü içeren ESG raporlama çalışma alanı",
          bullets: [
            "Açıklama ve veri alanlarına bağlı kanıt deposu",
            "Raporlama ekipleri için sahiplik, görev ve onay akışı",
            "Açıklama alanı bazında boşluk takibi ve hazırlık görünürlüğü",
            "Çifte önemlilik ve veri toplama kayıt yapısı",
            "Revizyon geçmişi ve denetim dostu dokümantasyon izi",
          ],
          screenshotAlt:
            "Kanıt deposu ve hazırlık panelini gösteren Arvenza ESG Kanıt ve Raporlama Çalışma Alanı paneli",
          heroText:
            "Arvenza ESG Kanıt ve Raporlama Çalışma Alanı; CSRD/ESRS odaklı raporlamanın gerektirdiği kanıt, sahiplik ve hazırlık disiplinini yapılandırır. ESG, finans ve uyum ekipleri belgeleri, açıklama alanlarını ve onay adımlarını tek çalışma alanında toplar—önemlilik yargısının veya güvence çalışmasının yerini almadan raporlama hazırlığını güçlendirir.",
          solves: [
            "ESG kanıtı ve açıklama verisi paylaşımlı sürücüler, e-posta ve departman araçları arasında dağılır—raporlama alanlarına zayıf bağlantı kurulur.",
            "Sahiplik, boşluklar ve onay durumu açıklama alanları genelinde görünmez; CSRD/ESRS hazırlık döngüleri yavaşlar.",
            "Denetçi veya iç inceleme ekipleri savunulabilir kayıt istediğinde revizyon geçmişi ve kaynak dokümantasyonu eksik kalır.",
          ],
          capabilities: [
            {
              title: "Kanıt deposu ve alan bağlantısı",
              description:
                "Belgeleri ve veri kaynaklarını açıklama alanları, metrikler ve kontrol adımlarına bağlar.",
            },
            {
              title: "Açıklama alanı yapısı",
              description:
                "ESRS/CSRD odaklı veri alanlarını tanımlar, sahipleri ve güncelleme ritmini düzenler.",
            },
            {
              title: "Sahiplik ve görev yönetimi",
              description:
                "Raporlama iş akışları genelinde sorumlulukları, son tarihleri ve onay görevlerini atar.",
            },
            {
              title: "Boşluk ve hazırlık takibi",
              description:
                "Açıklama alanı bazında eksik verileri, açık soruları ve tamamlanma durumunu görünür kılar.",
            },
            {
              title: "Onay ve revizyon akışı",
              description:
                "İnceleme döngülerini, imzaları ve revizyon notlarını izlenebilir geçmişle yönetir.",
            },
            {
              title: "Çifte önemlilik kayıt desteği",
              description:
                "Önemlilik değerlendirmesi ve açıklama kararlarına bağlı girdileri ve kanıtları yapılandırır.",
            },
            {
              title: "Ekipler arası iş birliği görünümleri",
              description:
                "Sürdürülebilirlik, finans, hukuk ve operasyon ekiplerini ortak raporlama kayıtlarında hizalar.",
            },
            {
              title: "Raporlama hazırlık paneli",
              description:
                "İlerlemeyi, öncelikleri ve açık bulguları liderlik incelemesi için birleştirir.",
            },
          ],
          howItWorks: [
            {
              title: "Açıklama kapsamını ve alanları tanımlayın",
              description:
                "Raporlama gereksinimlerini, alan sahipliğini ve kanıt beklentilerini çalışma alanına eşleyin.",
            },
            {
              title: "Kanıt ve veri girdilerini toplayın",
              description:
                "Belgeleri, metrikleri ve kaynak kayıtlarını bağlantılı sahiplik ve durumla toplayın.",
            },
            {
              title: "İnceleyin, onaylayın ve boşlukları kapatın",
              description:
                "Onay akışlarını yürütün, revizyonları izleyin ve eksik alanları sistematik olarak çözün.",
            },
            {
              title: "Raporlamaya hazır çıktıları hazırlayın",
              description:
                "Açıklama adımları için yapılandırılmış kayıtlar, hazırlık özetleri ve kanıt paketleri dışa aktarın.",
            },
          ],
          whoItsFor: [
            "ESG ve kurumsal sürdürülebilirlik raporlama ekipleri",
            "CSRD/ESRS açıklama hazırlığı yürüten kuruluşlar",
            "Sürdürülebilirlik raporlama verisini koordine eden finans ekipleri",
            "Açıklama kanıtını yöneten uyum ve hukuk ekipleri",
            "Çifte önemlilik ve raporlama hazırlığına destek veren danışmanlar",
          ],
          outputs: [
            "Açıklama alanlarına bağlı kanıt kütüphaneleri",
            "Sahiplik ve görev takip kayıtları",
            "Boşluk analizi ve hazırlık panelleri",
            "Onay ve revizyon denetim izleri",
            "Raporlama hazırlık dışa aktarma paketleri",
          ],
          detailPrimaryCta: "Demo Talep Et",
        },
        "agri-climate-platform": {
          title: "Agri-Climate Platform",
          summary:
            "Arazi parselleri, tarımsal faaliyetler, hesaplama girdileri ve doğrulama kanıtını savunulabilir saha kayıtları gerektiren iklim, arazi kullanımı ve tedarik zinciri programları için izlenebilir bir çalışma alanında birleştirir.",
          modalVisualCaption:
            "Arazi kayıtları, faaliyet takibi ve doğrulama hazırlığı görünümleri içeren Agri-Climate çalışma alanı",
          bullets: [
            "Parsel ve arazi kullanım faaliyet kayıt yapısı",
            "Metodolojiyle bağlantılı kanıtlı hesaplama girdileri",
            "Belge ve saha kanıtı görünürlüğü",
            "Doğrulama hazırlığı akışı ve boşluk takibi",
            "Portföy düzeyinde ilerleme ve hazırlık paneli",
          ],
          screenshotAlt:
            "Arazi kayıtları ve doğrulama hazırlığı akışını gösteren Agri-Climate Platform arayüzü",
          heroText:
            "Agri-Climate Platform; saha verisi, faaliyet kayıtları ve doğrulama kanıtının hizalı kalması gereken arazi bazlı iklim ve sürdürülebilirlik programlarını yapılandırır. Proje ekipleri, tedarikçiler ve danışmanlar tek kayıt disiplininden çalışır—parsel düzeyinde girdilerden portföy hazırlık sinyallerine izlenebilirliği güçlendirir; teknik doğrulama yargısının yerini almadan.",
          solves: [
            "Tarımsal ve arazi kullanım proje verisi tablolar, saha notları ve tedarikçi dosyaları arasında parçalanır—tutarlı parsel düzeyinde kayıt modeli oluşmaz.",
            "Faaliyet kayıtları ve destekleyici belgeler ayrı yönetildiğinde hesaplama girdileri ve kanıt bağlantısı kopar.",
            "Portföy ilerlemesi ve eksik kanıt proje sahiplerine görünmediğinde doğrulama hazırlığı boşlukları ortaya çıkarır.",
          ],
          capabilities: [
            {
              title: "Parsel ve arazi kaydı",
              description:
                "Arazi parsellerini, sınırları ve sahipliği yapılandırılmış meta veri ve güncelleme kontrolleriyle kaydeder.",
            },
            {
              title: "Faaliyet ve uygulama kayıtları",
              description:
                "Ekim, arazi kullanım değişiklikleri ve faaliyet verisini tarih damgalı kayıt disipliniyle yakalar.",
            },
            {
              title: "Hesaplama girdi yönetimi",
              description:
                "Emisyon ve iklim hesaplama girdilerini metodoloji notları ve kaynaklarla düzenler.",
            },
            {
              title: "Kanıt ve belge bağlantısı",
              description:
                "Saha kanıtını, uzaktan algılama çıktılarını ve belgeleri faaliyet kayıtlarına bağlar.",
            },
            {
              title: "Doğrulama ve kalite kontrol noktaları",
              description:
                "Kayıtlar hesaplama akışına girmeden önce veri kalitesi kontrolleri ve inceleme noktaları uygular.",
            },
            {
              title: "Doğrulama hazırlığı akışı",
              description:
                "Doğrulama gereksinimlerini, açık boşlukları ve hazırlık adımlarını yapılandırılmış akışta izler.",
            },
            {
              title: "Tedarikçi ve çiftlik düzeyinde koordinasyon",
              description:
                "Çiftlikler ve tedarikçiler genelinde veri toplamayı görünür sahiplikle koordine eder.",
            },
            {
              title: "Portföy hazırlık paneli",
              description:
                "Program ilerlemesini, kanıt boşluklarını ve öncelikli aksiyonları portföy düzeyinde görünür kılar.",
            },
          ],
          howItWorks: [
            {
              title: "Arazi ve program kapsamını kaydedin",
              description:
                "Program için parselleri, faaliyetleri, tedarikçileri ve veri gereksinimlerini tanımlayın.",
            },
            {
              title: "Saha verisi ve kanıt toplayın",
              description:
                "Faaliyet kayıtlarını, hesaplama girdilerini ve destekleyici belgeleri bağlantılı kayıtlarda toplayın.",
            },
            {
              title: "Doğrulayın ve hesaplamaları hazırlayın",
              description:
                "Kalite kontrolleri çalıştırın ve girdileri hesaplama adımlarından önce metodolojiyle hizalayın.",
            },
            {
              title: "Doğrulama hazırlığını izleyin",
              description:
                "Boşlukları izleyin, inceleme adımlarını tamamlayın ve portföy hazırlık çıktılarını hazırlayın.",
            },
          ],
          whoItsFor: [
            "Tarımsal tedarik zinciri ve satın alma ekipleri",
            "Arazi kullanımı iklim programları yürüten sürdürülebilirlik ekipleri",
            "Doğrulama dokümantasyonu hazırlayan proje geliştiriciler",
            "MRV ve saha veri toplamaya destek veren danışmanlar",
            "Çok lokasyonlu tarımsal portföyleri yöneten kuruluşlar",
          ],
          outputs: [
            "Parsel ve faaliyet kayıt dışa aktarımları",
            "Hesaplama girdi ve metodoloji dokümantasyonu",
            "Saha kayıtlarına bağlı kanıt paketleri",
            "Doğrulama hazırlığı boşluk raporları",
            "Portföy hazırlık panelleri",
          ],
          detailPrimaryCta: "Demo Talep Et",
        },
      },
    },
    workflows: {
      eyebrow: "Operasyonel mantık",
      title: "Arvenza çalışma alanları gerçek uyum operasyonlarını nasıl destekler",
      description:
        "Her modül aynı operasyonel mantığı izler: veriyi yapılandırın, izlenebilirliği güçlendirin, kontrollü hesaplama veya değerlendirme yürütün, ekiplerinizin inceleyip onaylayabileceği çıktılar hazırlayın.",
      c1: "Yapılandırılmış veri toplama",
      c2: "Kanıt ve izlenebilirlik",
      c3: "Hesaplama ve değerlendirme",
      c4: "İnceleme ve onay",
      c5: "Raporlama hazırlığı",
      c6: "Yönetim görünürlüğü",
    },
    consultingSoftware: {
      title: "Tek teslimat modelinde danışmanlık ve yazılım",
      description:
        "ANKA düzenleyici uzmanlığı Arvenza çalışma alanlarıyla birleştirir—metodoloji, veri disiplini ve dijital iş akışı tasarımı kapsamdan raporlama hazırlığına kadar hizalı kalır.",
    },
    detail: {
      backToSoftware: "Yazılım Çözümlerine Dön",
      whoSupportingNote:
        "Arvenza platformları veri, kanıt ve iş akışlarını yapılandırır—uzman danışmanlığı tamamlar; düzenleyici yorum, güvence veya hukuki yargının yerini almaz.",
      finalCta: {
        title: "Kuruluşunuz için doğru platform kapsamını birlikte netleştirelim",
        description:
          "Düzenleyici maruziyetinizi, veri yapınızı ve operasyonel önceliklerinizi paylaşın—modül, erişim modeli ve devreye alma yolunu ekibinizle hizalayalım.",
      },
    },
    finalCta: {
      title: "Uyum programınızın ihtiyaç duyduğu dijital kurulumu tanımlayalım",
      description:
          "CBAM, EUDR, ambalaj kuralları, ürün pasaportu gereklilikleri veya ESG raporlamasına hazırlanıyor olun—veri yapınızı ve önceliklerinizi değerlendirerek doğru Arvenza çalışma alanını önerelim.",
      primaryCta: "Görüşme Planlayın",
      secondaryCta: "Bize Ulaşın",
    },
  },
};
