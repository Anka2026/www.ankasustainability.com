import type { JsonObject } from "@/lib/merge-messages";

export const trSoftwarePortfolioPatch: JsonObject = {
  softwarePage: {
    portfolio: {
      title: "Arvenza Yazılım Portföyü",
      description:
        "İthalatçıların, ihracatçıların ve üreticilerin günlük uyum işine göre tasarlanmış platformlar. Her biri veri modelini, tedarikçi takibini, kanıtı ve onay geçmişini kurumunuza ait tek bir çalışma alanında toplar",
      actions: {
        viewSolution: "Çözümü İncele",
        requestDemo: "Demo Planla",
        explorePlatformStructure: "Platform Yapısını İnceleyin",
      },
      previewBadge: "Platform önizlemesi",
      products: {
        "cbam-compliance-console": {
          title: "Arvenza CBAM Compliance Console",
          summary:
            "İthalatçı ekipleri için tek konsol: GTİP/CN kodları ve ithalat kalemleri bazında gömülü emisyon hesapları, tedarikçi beyan takibi, sertifika yükümlülüğü öngörüsü ve CBAM beyan hazırlığı",
          modalVisualCaption:
            "İthalat portföyünü, tedarikçi beyan durumunu ve hesaplama takibini gösteren CBAM Compliance Console paneli",
          bullets: [
            "İthalat portföyünün GTİP/CN kodu bazında görünümü",
            "Kalem ve parti bazında gömülü emisyon hesapları",
            "Doğrulama kontrollü tedarikçi beyanı toplama",
            "Sertifika maliyeti ve yükümlülük öngörüsü",
            "Beyan dönemi hazırlığı için yönetim paneli",
          ],
          screenshotAlt:
            "İthalat portföyünü, tedarikçi veri durumunu ve CBAM iş akışı takibini gösteren Arvenza CBAM Compliance Console ekranı",
          heroText:
            "Arvenza CBAM Compliance Console; GTİP/CN kodlarını, tedarikçi beyanlarını, gömülü emisyon sonuçlarını ve sertifika yükümlülüğünü ithalatçının ihtiyacına göre tek bir çalışma alanında toplar. Finans, dış ticaret ve uyum ekipleri aynı hesaplama mantığıyla çalışır, eksik veriyi zamanında görür ve beyan dönemi gelmeden yönetime net bir hazırlık tablosu sunar. Platform, düzenleyici yorumun yerini almaz",
          solves: [
            "İthalat portföyü yüzlerce GTİP/CN kodunu ve tedarikçiyi kapsarken CBAM hazırlığı hâlâ dağınık tablolar ve e-posta yazışmalarıyla yürütülür",
            "Her ithalat kalemi farklı yöntemle kontrol edildiğinde gömülü emisyon hesapları ve tedarikçi kanıtı birbiriyle tutarsız hale gelir",
            "Sertifika yükümlülüğü ve maliyet etkisi çoğu zaman raporlama tarihi yaklaşıp inceleme için zaman kalmadığında karar vericilerin önüne gelir",
          ],
          capabilities: [
            {
              title: "İthalat portföyü ve GTİP/CN kodu eşlemesi",
              description:
                "Kapsamdaki ürünleri, GTİP/CN kodlarını ve tedarikçi ilişkilerini tek portföy görünümünde düzenler",
            },
            {
              title: "Parti ve kalem bazında hesaplama",
              description:
                "Gömülü emisyonu tüm ithalat kalemleri ve partiler için aynı metodoloji kontrolleriyle hesaplar",
            },
            {
              title: "Tedarikçi beyan toplama",
              description:
                "Tedarikçi veri taleplerini, yanıtları ve eksik alan takibini izlenebilir bir akışta yapılandırır",
            },
            {
              title: "Referans veriyle doğrulama",
              description:
                "Hesaplamalar raporlamaya alınmadan önce doğrulama kurallarından ve referans veri kontrollerinden geçer",
            },
            {
              title: "Sertifika yükümlülüğü görünümü",
              description:
                "Sertifika adedini, maliyet etkisini ve yükümlülük öngörüsünü finans ve yönetim incelemesi için tek ekranda gösterir",
            },
            {
              title: "Eksik veri ve durum takibi",
              description:
                "Ürün ve tedarikçi bazında eksik verileri, açık revizyonları ve hazırlık durumunu vurgular",
            },
            {
              title: "İç inceleme akışı",
              description:
                "Sonuçlar raporlamaya geçmeden önce inceleme adımlarını, notları ve onayları tek akışta yönetir",
            },
            {
              title: "Yönetim hazırlık paneli",
              description:
                "CBAM hazırlığının ilerleyişini, öncelikleri ve riskin yoğunlaştığı alanları yönetime özet olarak sunar",
            },
          ],
          howItWorks: [
            {
              title: "İthalat kapsamını tek yerde toplayın",
              description:
                "GTİP/CN kodlarını, tedarikçileri ve ithalat kalemlerini sorumlularıyla birlikte tek bir CBAM çalışma alanında eşleyin",
            },
            {
              title: "Tedarikçi verisini toplayın ve doğrulayın",
              description:
                "Beyanları toplayın, referans kontrolleri uygulayın ve yapılandırılmış takiple eksik alanları izleyin",
            },
            {
              title: "Hesaplayın ve yükümlülüğü izleyin",
              description:
                "Parti bazında hesaplamaları çalıştırın; sertifika yükümlülüğünü veri kalitesi göstergeleriyle birlikte izleyin",
            },
            {
              title: "İnceleyin ve raporlamaya hazırlanın",
              description:
                "İç incelemeyi tamamlayın ve hesaplama sonuçlarını beyan dönemine hazır hale getirin",
            },
          ],
          whoItsFor: [
            "İthalat ve dış ticaret ekipleri",
            "CBAM maliyet etkisini değerlendiren finans ekipleri",
            "CBAM hesaplama disiplinini yöneten uyum ekipleri",
            "Tedarikçi beyanlarını koordine eden satın alma ekipleri",
            "Portföyün genel hazırlık durumunu görmek isteyen yöneticiler",
          ],
          outputs: [
            "Doğrulama notlarıyla parti hesaplama sonuçları",
            "Tedarikçi takip ve eksik veri kayıtları",
            "Sertifika yükümlülüğü özetleri",
            "İç inceleme ve onay kayıtları",
            "Yönetim hazırlık panelleri",
          ],
          detailPrimaryCta: "Demo Planla",
        },
        "supplier-data-evidence-workflow": {
          pill: "Tedarikçi verisi",
          title: "Arvenza Tedarikçi Veri Toplama ve Kanıt Akışı",
          summary:
            "E-postayla yürüyen tedarikçi takibinin yerine yapılandırılmış veri talepleri, eksik alan takibi, kanıt bağlantısı ve onay akışı getirir; Scope 3, alıcı anketleri ve tedarik zinciri uyum programları için tasarlanmıştır",
          modalVisualCaption:
            "Talep takibi, eksik alanlar, kanıt dosyaları ve onay durumu içeren tedarikçi veri çalışma alanı",
          bullets: [
            "Şablon tabanlı tedarikçi veri talepleri ve yanıt toplama",
            "Sorumlu ve son tarih atanmış eksik alan takibi",
            "Yanıtlara ve kontrol adımlarına kanıt dosyası bağlantısı",
            "Revizyon, onay ve denetim izi kaydı",
            "Alıcı ve uyum talepleri için hazırlık paneli",
          ],
          screenshotAlt:
            "Talep durumu ve kanıt takibini gösteren Arvenza Tedarikçi Veri Toplama ve Kanıt Akışı paneli",
          heroText:
            "Arvenza Tedarikçi Veri Toplama ve Kanıt Akışı, tedarikçi verisinin talep edilmesini, doğrulanmasını ve onaylanmasını tek bir yerde toplar. Sürdürülebilirlik, satın alma ve uyum ekipleri dağınık e-posta trafiğini bırakıp eksiklerin görünür olduğu, kanıtın ilgili alana bağlandığı ve onay geçmişinin saklandığı yapılandırılmış taleplerle çalışır. Böylece Scope 3, alıcı denetimleri ve düzenleyici veri talepleri daha tutarlı yanıtlanır",
          solves: [
            "Talepler, yanıtlar ve kanıtlar e-posta yazışmalarında kaldığında kimin neyi beklediği görünmez ve tedarikçi veri programı tıkanır",
            "Çok sayıda tedarikçide eksik alanlar ve revizyon turları takip edilemediğinde alıcıya yanıt da uyum takvimi de gecikir",
            "Belgeler ilgili veri alanına, tedarikçiye ve onay adımına bağlanmadığında hangi kanıtın neyi desteklediği belirsizleşir",
          ],
          capabilities: [
            {
              title: "Yapılandırılmış veri talep şablonları",
              description:
                "Programa veya alıcıya göre uyarlanmış standart alan setleriyle talepleri tutarlı biçimde gönderir",
            },
            {
              title: "Tedarikçi yanıt toplama",
              description:
                "Doğrulama kuralları, alan düzeyinde notlar ve iletişim geçmişiyle yanıtları toplar",
            },
            {
              title: "Eksik alan ve boşluk takibi",
              description:
                "Eksik alanları sorumlusu, önceliği ve takip durumuyla tek panelde gösterir",
            },
            {
              title: "Kanıt dosyası yönetimi",
              description:
                "Sertifikaları, beyanları ve destekleyici dosyaları taleplere, alanlara ve onaylara bağlar",
            },
            {
              title: "Revizyon ve onay akışı",
              description:
                "İnceleme, revizyon ve imza adımlarını eksiksiz denetim iziyle yönetir",
            },
            {
              title: "Tedarikçi iletişim geçmişi",
              description:
                "Talep geçmişini, hatırlatmaları ve tedarikçi etkileşimlerini veri kayıtlarıyla birlikte tutar",
            },
            {
              title: "Program ve alıcı talep eşlemesi",
              description:
                "Tedarikçi veri toplamayı Scope 3, CBAM, EUDR veya alıcıya özel gereksinimlerle hizalar",
            },
            {
              title: "Hazırlık ve tamamlanma paneli",
              description:
                "Tamamlanma oranlarını, açık boşlukları ve onay durumunu yönetim incelemesi için gösterir",
            },
          ],
          howItWorks: [
            {
              title: "Talep kapsamını ve şablonları tanımlayın",
              description:
                "Her program için tedarikçi kapsamını, zorunlu alanları, kanıt kurallarını ve sorumluları belirleyin",
            },
            {
              title: "Talepleri gönderin ve yanıtları toplayın",
              description:
                "Yapılandırılmış talepler gönderin, yanıtları alın ve eksik alanları gerçek zamanlı izleyin",
            },
            {
              title: "Kanıtı bağlayın ve incelemeyi yürütün",
              description:
                "Belgeleri ekleyin, doğrulama kontrolleri uygulayın ve revizyon döngülerini inceleyicilerle yönetin",
            },
            {
              title: "Onaylayın ve kayıtları dışa aktarın",
              description:
                "Onayları tamamlayın ve raporlama veya alıcı gönderimi için yapılandırılmış kayıtlar hazırlayın",
            },
          ],
          whoItsFor: [
            "Tedarik zinciri ve satın alma ekipleri",
            "Scope 3 veri programları yürüten sürdürülebilirlik ekipleri",
            "Alıcı ve düzenleyici taleplere yanıt veren uyum ekipleri",
            "Tedarikçi beyanlarını doğrulayan kalite ekipleri",
            "Çok sayıda tedarikçiden veri toplanmasını koordine eden operasyon ekipleri",
          ],
          outputs: [
            "Alan bazında değişiklik geçmişi tutulan tedarikçi veri kayıtları",
            "Eksik alan ve takip günlükleri",
            "Yanıtlara bağlı kanıt paketleri",
            "Onay ve revizyon denetim izleri",
            "Hazırlık panelleri ve dışa aktarma dosyaları",
          ],
          detailPrimaryCta: "Demo Planla",
        },
        "esg-evidence-reporting-workspace": {
          pill: "ESG",
          title: "Arvenza ESG Kanıt ve Raporlama Çalışma Alanı",
          summary:
            "CSRD/ESRS raporlaması için kanıt deposunu, açıklama alanı sorumlularını, eksik takibini ve hazırlık durumunu tek çalışma alanında toplar; kurumsal sürdürülebilirlik raporu denetlenebilir kayıtlara dayanır",
          modalVisualCaption:
            "Kanıt deposunu, açıklama alanı sorumlularını ve hazırlık durumunu gösteren ESG raporlama çalışma alanı",
          bullets: [
            "Açıklama ve veri alanlarına bağlı kanıt deposu",
            "Raporlama ekipleri için sorumluluk, görev ve onay akışı",
            "Açıklama alanı bazında eksik takibi ve hazırlık durumu",
            "Çift önemlilik ve veri toplama kayıtları",
            "Revizyon geçmişi ve denetime hazır dokümantasyon",
          ],
          screenshotAlt:
            "Kanıt deposu ve hazırlık panelini gösteren Arvenza ESG Kanıt ve Raporlama Çalışma Alanı paneli",
          heroText:
            "Arvenza ESG Kanıt ve Raporlama Çalışma Alanı, CSRD/ESRS raporlamasının gerektirdiği kanıt düzenini, sorumluluk dağılımını ve hazırlık takibini yapılandırır. ESG, finans ve uyum ekipleri belgeleri, açıklama alanlarını ve onay adımlarını aynı yerde yönetir. Platform raporlama hazırlığını düzene sokar; önemlilik değerlendirmesinin veya güvence denetiminin yerini almaz",
          solves: [
            "ESG kanıtı ve açıklama verisi ortak klasörler, e-posta ve birim araçları arasında dağılır; hangi belgenin hangi açıklamayı desteklediği belirsiz kalır",
            "Açıklama alanlarının sorumlusu, eksikleri ve onay durumu görünmediğinde CSRD/ESRS hazırlığı uzar",
            "Denetçi ya da iç inceleme ekibi kaynağı belli kayıt istediğinde revizyon geçmişi ve dayanak belgeler eksik çıkar",
          ],
          capabilities: [
            {
              title: "Kanıt deposu ve alan bağlantısı",
              description:
                "Belgeleri ve veri kaynaklarını açıklama alanları, metrikler ve kontrol adımlarına bağlar",
            },
            {
              title: "Açıklama alanı yapısı",
              description:
                "ESRS/CSRD veri alanlarını tanımlar; her alanın sorumlusunu ve güncelleme sıklığını belirler",
            },
            {
              title: "Sahiplik ve görev yönetimi",
              description:
                "Raporlama iş akışları genelinde sorumlulukları, son tarihleri ve onay görevlerini atar",
            },
            {
              title: "Boşluk ve hazırlık takibi",
              description:
                "Açıklama alanı bazında eksik verileri, açık soruları ve tamamlanma durumunu görünür kılar",
            },
            {
              title: "Onay ve revizyon akışı",
              description:
                "İnceleme döngülerini, imzaları ve revizyon notlarını izlenebilir geçmişle yönetir",
            },
            {
              title: "Çift önemlilik kayıtları",
              description:
                "Önemlilik değerlendirmesi ve açıklama kararlarına bağlı girdileri ve kanıtları yapılandırır",
            },
            {
              title: "Birimler arası ortak çalışma",
              description:
                "Sürdürülebilirlik, finans, hukuk ve operasyon ekiplerini aynı raporlama kayıtları üzerinde buluşturur",
            },
            {
              title: "Raporlama hazırlık paneli",
              description:
                "İlerlemeyi, öncelikleri ve açık bulguları üst yönetimin incelemesi için tek görünümde toplar",
            },
          ],
          howItWorks: [
            {
              title: "Açıklama kapsamını ve alanları tanımlayın",
              description:
                "Raporlama gerekliliklerini, alan sorumlularını ve kanıt beklentilerini çalışma alanında tanımlayın",
            },
            {
              title: "Kanıt ve veri girdilerini toplayın",
              description:
                "Belgeleri, metrikleri ve kaynak kayıtlarını sorumlusu ve durumu belli olacak şekilde toplayın",
            },
            {
              title: "İnceleyin, onaylayın ve boşlukları kapatın",
              description:
                "Onay akışlarını yürütün, revizyonları izleyin ve eksik alanları sistematik olarak çözün",
            },
            {
              title: "Raporlamaya hazır kayıtları oluşturun",
              description:
                "Yapılandırılmış kayıtları, hazırlık özetlerini ve kanıt paketlerini açıklama sürecinde kullanmak üzere dışa aktarın",
            },
          ],
          whoItsFor: [
            "ESG ve kurumsal sürdürülebilirlik raporlama ekipleri",
            "CSRD/ESRS açıklama hazırlığı yürüten kuruluşlar",
            "Sürdürülebilirlik raporlama verisini koordine eden finans ekipleri",
            "Açıklama kanıtını yöneten uyum ve hukuk ekipleri",
            "Çift önemlilik değerlendirmesine ve raporlama hazırlığına destek veren danışmanlar",
          ],
          outputs: [
            "Açıklama alanlarına bağlı kanıt kütüphaneleri",
            "Sahiplik ve görev takip kayıtları",
            "Boşluk analizi ve hazırlık panelleri",
            "Onay ve revizyon denetim izleri",
            "Raporlama hazırlığı için dışa aktarılabilir paketler",
          ],
          detailPrimaryCta: "Demo Planla",
        },
        "agri-climate-platform": {
          title: "Agri-Climate Platform",
          summary:
            "Arazi parsellerini, tarımsal faaliyetleri, hesaplama girdilerini ve doğrulama kanıtını tek çalışma alanında birleştirir; sağlam saha kaydı gerektiren iklim, arazi kullanımı ve tedarik zinciri programları için tasarlanmıştır",
          modalVisualCaption:
            "Arazi kayıtlarını, faaliyet takibini ve doğrulama hazırlığını gösteren Agri-Climate Platform çalışma alanı",
          bullets: [
            "Parsel ve arazi kullanımı faaliyet kayıtları",
            "Metodolojiye ve kanıta bağlı hesaplama girdileri",
            "Belge ve saha kanıtının tek yerde görünümü",
            "Doğrulama hazırlığı ve eksik takibi",
            "Portföy düzeyinde ilerleme ve hazırlık paneli",
          ],
          screenshotAlt:
            "Arazi kayıtları ve doğrulama hazırlığı akışını gösteren Agri-Climate Platform arayüzü",
          heroText:
            "Agri-Climate Platform; saha verisinin, faaliyet kayıtlarının ve doğrulama kanıtının birbiriyle tutarlı kalması gereken arazi bazlı iklim ve sürdürülebilirlik programlarını yapılandırır. Proje ekipleri, tedarikçiler ve danışmanlar aynı kayıt düzeniyle çalışır; parsel düzeyindeki girdiden portföy hazırlığına kadar her adım izlenebilir. Platform, teknik doğrulama yargısının yerini almaz",
          solves: [
            "Tarımsal ve arazi kullanım proje verisi tablolar, saha notları ve tedarikçi dosyaları arasında parçalanır—tutarlı parsel düzeyinde kayıt modeli oluşmaz",
            "Faaliyet kayıtları ve destekleyici belgeler ayrı yönetildiğinde hesaplama girdileri ve kanıt bağlantısı kopar",
            "Portföy ilerlemesi ve eksik kanıt proje sahiplerine görünmediğinde doğrulama hazırlığı boşlukları ortaya çıkarır",
          ],
          capabilities: [
            {
              title: "Parsel ve arazi kaydı",
              description:
                "Arazi parsellerini, sınırları ve sahipliği yapılandırılmış meta veri ve güncelleme kontrolleriyle kaydeder",
            },
            {
              title: "Faaliyet ve uygulama kayıtları",
              description:
                "Ekim, arazi kullanım değişiklikleri ve faaliyet verisini tarih damgalı kayıt disipliniyle yakalar",
            },
            {
              title: "Hesaplama girdi yönetimi",
              description:
                "Emisyon ve iklim hesaplama girdilerini metodoloji notları ve kaynaklarla düzenler",
            },
            {
              title: "Kanıt ve belge bağlantısı",
              description:
                "Saha kanıtını, uzaktan algılama verilerini ve belgeleri faaliyet kayıtlarına bağlar",
            },
            {
              title: "Doğrulama ve kalite kontrol noktaları",
              description:
                "Kayıtlar hesaplama akışına girmeden önce veri kalitesi kontrolleri ve inceleme noktaları uygular",
            },
            {
              title: "Doğrulama hazırlığı akışı",
              description:
                "Doğrulama gereksinimlerini, açık boşlukları ve hazırlık adımlarını yapılandırılmış akışta izler",
            },
            {
              title: "Tedarikçi ve çiftlik düzeyinde koordinasyon",
              description:
                "Çiftlikler ve tedarikçiler genelinde veri toplamayı görünür sahiplikle koordine eder",
            },
            {
              title: "Portföy hazırlık paneli",
              description:
                "Program ilerlemesini, kanıt boşluklarını ve öncelikli aksiyonları portföy düzeyinde görünür kılar",
            },
          ],
          howItWorks: [
            {
              title: "Arazi ve program kapsamını kaydedin",
              description:
                "Program için parselleri, faaliyetleri, tedarikçileri ve veri gereksinimlerini tanımlayın",
            },
            {
              title: "Saha verisi ve kanıt toplayın",
              description:
                "Faaliyet kayıtlarını, hesaplama girdilerini ve destekleyici belgeleri bağlantılı kayıtlarda toplayın",
            },
            {
              title: "Doğrulayın ve hesaplamaları hazırlayın",
              description:
                "Kalite kontrolleri çalıştırın ve girdileri hesaplama adımlarından önce metodolojiyle hizalayın",
            },
            {
              title: "Doğrulama hazırlığını izleyin",
              description:
                "Boşlukları izleyin, inceleme adımlarını tamamlayın ve portföy hazırlık görünümünü güncel tutun",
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
          detailPrimaryCta: "Demo Planla",
        },
      },
    },
    detail: {
      backToSoftware: "Yazılım Çözümlerine Dön",
      whoSupportingNote:
        "Arvenza platformları veriyi, kanıtı ve iş akışlarını yapılandırır ve uzman danışmanlıkla birlikte çalışır; düzenleyici yorumun, güvence denetiminin veya hukuki değerlendirmenin yerini almaz",
      finalCta: {
        title: "Kuruluşunuza Uygun Platform Kapsamını Birlikte Belirleyelim",
        description:
          "Sizi etkileyen düzenlemeleri, veri yapınızı ve operasyonel önceliklerinizi paylaşın; doğru modülü, erişim modelini ve devreye alma planını ekibinizle birlikte belirleyelim",
      },
    },
    finalCta: {
      title: "Uyum Programınıza Uygun Dijital Altyapıyı Birlikte Tanımlayalım",
      description:
          "CBAM, EUDR, PPWR ambalaj kuralları, dijital ürün pasaportu ya da ESG raporlaması: hangisine hazırlanıyor olursanız olun, veri yapınızı ve önceliklerinizi değerlendirip size uygun Arvenza platformunu önerelim",
      primaryCta: "Görüşme Planlayın",
      secondaryCta: "Bize Ulaşın",
    },
  },
};
