import type { JsonObject } from "@/lib/merge-messages";

export const trSoftwarePortfolioPatch: JsonObject = {
  softwarePage: {
    portfolio: {
      title: "Arvenza Yazılım Portföyü",
      description:
        "Gerçek ithalatçı, ihracatçı ve üretici ihtiyaçlarına göre şekillenen sekiz modül. Her platform veri modelini, tedarikçi takibini, kanıtı ve onay izini kurumsal bir çalışma alanında toplar",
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
            "İthalatçı ekiplerine GTİP/CN kodları ve ithalat hatları genelinde gömülü emisyon hesapları, tedarikçi beyan takibi, sertifika maruziyeti ve CBAM hazırlığı için merkezi bir konsol sunar",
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
            "Arvenza CBAM Compliance Console; GTİP/CN kodları, tedarikçi beyanları, gömülü emisyon sonuçları ve sertifika maruziyetini ithalatçı odaklı tek bir çalışma alanında toplar. Finans, ticaret ve uyum ekipleri tutarlı hesaplama mantığı, görünür veri boşlukları ve beyan dönemlerinden önce yönetim düzeyinde hazırlık sinyalleri kazanır—düzenleyici yorumun yerini almadan",
          solves: [
            "İthalat portföyleri yüzlerce GTİP/CN kodu ve tedarikçiyi kapsar; CBAM hazırlığı hâlâ dağınık tablolar ve gelen kutusu takibiyle yürür",
            "Her ticaret hattı farklı kontroller uyguladığında gömülü emisyon hesapları ve tedarikçi kanıtı tutarlılığını kaybeder",
            "Sertifika maruziyeti ve maliyet sinyalleri, raporlama son tarihleri inceleme penceresini daraltana kadar karar vericilerden gizli kalır",
          ],
          capabilities: [
            {
              title: "İthalat portföyü ve GTİP/CN kodu eşlemesi",
              description:
                "Kapsamdaki ürünleri, GTİP/CN kodlarını ve tedarikçi ilişkilerini tek portföy görünümünde düzenler",
            },
            {
              title: "Parti ve hat düzeyinde hesaplamalar",
              description:
                "Tutarlı metodoloji kontrolleriyle hatlar ve partiler genelinde gömülü emisyon hesapları yürütür",
            },
            {
              title: "Tedarikçi beyan toplama",
              description:
                "Tedarikçi veri taleplerini, yanıtları ve eksik alan takibini izlenebilir bir akışta yapılandırır",
            },
            {
              title: "Referans destekli doğrulama kontrolleri",
              description:
                "Hesaplamalar raporlama kullanımına kabul edilmeden önce doğrulama mantığı ve referans kontrolleri uygular",
            },
            {
              title: "Sertifika maruziyet görünürlüğü",
              description:
                "Finans ve yönetim incelemesi için sertifika hacmi, maliyet maruziyeti ve yükümlülük sinyallerini görünür kılar",
            },
            {
              title: "Veri boşluğu ve durum izleme",
              description:
                "Ürün ve tedarikçi bazında eksik verileri, açık revizyonları ve hazırlık durumunu vurgular",
            },
            {
              title: "İç inceleme akışı",
              description:
                "Sonuçlar raporlama hazırlığına geçmeden önce inceleme kapıları, notlar ve onay adımlarını destekler",
            },
            {
              title: "Yönetim hazırlık paneli",
              description:
                "CBAM hazırlık ilerlemesi, öncelikler ve risk yoğunlaşması için üst düzey görünürlük sağlar",
            },
          ],
          howItWorks: [
            {
              title: "İthalat kapsamını konsolide edin",
              description:
                "GTİP/CN kodları, tedarikçiler ve ithalat hatlarını net sahiplikle tek CBAM kontrol yüzeyine eşleyin",
            },
            {
              title: "Tedarikçi verisini toplayın ve doğrulayın",
              description:
                "Beyanları toplayın, referans kontrolleri uygulayın ve yapılandırılmış takiple eksik alanları izleyin",
            },
            {
              title: "Hesaplayın ve maruziyeti izleyin",
              description:
                "Parti hesaplamalarını yürütün ve veri kalitesi sinyalleriyle birlikte sertifika maruziyetini izleyin",
            },
            {
              title: "İnceleyin ve raporlamaya hazırlanın",
              description:
                "İç incelemeyi tamamlayın ve hesaplama sonuçlarını beyan dönemine hazır hale getirin",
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
            "Doğrulama notlarıyla parti hesaplama sonuçları",
            "Tedarikçi takip ve eksik veri günlükleri",
            "Sertifika maruziyet özetleri",
            "İç inceleme ve onay kayıtları",
            "Yönetim hazırlık panelleri",
          ],
          detailPrimaryCta: "Demo Planla",
        },
        "supplier-data-evidence-workflow": {
          pill: "Tedarikçi verisi",
          title: "Arvenza Tedarikçi Veri Toplama ve Kanıt Akışı",
          summary:
            "Gelen kutusu odaklı tedarikçi takibini yapılandırılmış veri talepleri, eksik alan izleme, kanıt bağlantısı ve onay akışlarıyla değiştirir—Scope 3, alıcı anketleri ve tedarik zinciri uyum programları için",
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
            "Arvenza Tedarikçi Veri Toplama ve Kanıt Akışı; kuruluşların tedarikçi verisini talep etme, doğrulama ve onaylama biçimini merkezileştirir. Sürdürülebilirlik, satın alma ve uyum ekipleri dağınık e-posta trafiğinden görünür boşluklar, bağlantılı kanıt ve onay geçmişi olan yapılandırılmış taleplere geçer—Scope 3, alıcı denetimleri ve düzenleyici veri ihtiyaçlarına daha güçlü yanıt verir",
          solves: [
            "Tedarikçi veri programları; talepler, yanıtlar ve kanıt e-posta dizilerinde kaldığında durum görünürlüğü ve sahiplik olmadan durur",
            "Eksik alanlar ve revizyon döngüleri ölçekte izlenemediğinde alıcı yanıtları ve uyum son tarihleri gecikir",
            "Belgeler belirli veri alanlarına, tedarikçilere ve onay adımlarına bağlanamadığında kanıt disiplini bozulur",
          ],
          capabilities: [
            {
              title: "Yapılandırılmış veri talep şablonları",
              description:
                "Program veya alıcı gereksinimlerine uyarlanmış standart alan setleri ve talep mantığı dağıtır",
            },
            {
              title: "Tedarikçi yanıt toplama",
              description:
                "Doğrulama kuralları, alan düzeyinde notlar ve iletişim geçmişiyle yanıtları toplar",
            },
            {
              title: "Eksik alan ve boşluk takibi",
              description:
                "Eksik alanları sahip, öncelik ve takip durumuyla tek panelde görünür kılar",
            },
            {
              title: "Kanıt dosyası yönetimi",
              description:
                "Sertifikaları, beyanları ve destekleyici dosyaları taleplere, alanlara ve onaylara bağlar",
            },
            {
              title: "Revizyon ve onay akışı",
              description:
                "İnceleme kapıları, revizyon döngüleri ve imza adımlarını net denetim iziyle yönetir",
            },
            {
              title: "Tedarikçi iletişim görünürlüğü",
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
                "Her program için tedarikçi kapsamı, gerekli alanlar, kanıt kuralları ve sahipliği belirleyin",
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
            "Çok tedarikçili veri toplamayı koordine eden operasyon ekipleri",
          ],
          outputs: [
            "Alan düzeyinde geçmişli yapılandırılmış tedarikçi veri kayıtları",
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
            "CSRD/ESRS odaklı kanıt deposu, açıklama alanı sahipliği, boşluk takibi ve raporlama hazırlığı için çalışma alanı oluşturur—kurumsal sürdürülebilirlik raporlaması denetlenebilir kayıtlar üzerinde yürür",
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
            "Arvenza ESG Kanıt ve Raporlama Çalışma Alanı; CSRD/ESRS odaklı raporlamanın gerektirdiği kanıt, sahiplik ve hazırlık disiplinini yapılandırır. ESG, finans ve uyum ekipleri belgeleri, açıklama alanlarını ve onay adımlarını tek çalışma alanında toplar—önemlilik yargısının veya güvence çalışmasının yerini almadan raporlama hazırlığını güçlendirir",
          solves: [
            "ESG kanıtı ve açıklama verisi paylaşımlı sürücüler, e-posta ve departman araçları arasında dağılır—raporlama alanlarına zayıf bağlantı kurulur",
            "Sahiplik, boşluklar ve onay durumu açıklama alanları genelinde görünmez; CSRD/ESRS hazırlık döngüleri yavaşlar",
            "Denetçi veya iç inceleme ekipleri savunulabilir kayıt istediğinde revizyon geçmişi ve kaynak dokümantasyonu eksik kalır",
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
                "ESRS/CSRD odaklı veri alanlarını tanımlar, sahipleri ve güncelleme ritmini düzenler",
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
              title: "Çifte önemlilik kayıt desteği",
              description:
                "Önemlilik değerlendirmesi ve açıklama kararlarına bağlı girdileri ve kanıtları yapılandırır",
            },
            {
              title: "Ekipler arası iş birliği görünümleri",
              description:
                "Sürdürülebilirlik, finans, hukuk ve operasyon ekiplerini ortak raporlama kayıtlarında hizalar",
            },
            {
              title: "Raporlama hazırlık paneli",
              description:
                "İlerlemeyi, öncelikleri ve açık bulguları liderlik incelemesi için birleştirir",
            },
          ],
          howItWorks: [
            {
              title: "Açıklama kapsamını ve alanları tanımlayın",
              description:
                "Raporlama gereksinimlerini, alan sahipliğini ve kanıt beklentilerini çalışma alanına eşleyin",
            },
            {
              title: "Kanıt ve veri girdilerini toplayın",
              description:
                "Belgeleri, metrikleri ve kaynak kayıtlarını bağlantılı sahiplik ve durumla toplayın",
            },
            {
              title: "İnceleyin, onaylayın ve boşlukları kapatın",
              description:
                "Onay akışlarını yürütün, revizyonları izleyin ve eksik alanları sistematik olarak çözün",
            },
            {
              title: "Raporlamaya hazır kayıtları oluşturun",
              description:
                "Açıklama adımları için yapılandırılmış kayıtlar, hazırlık özetleri ve kanıt paketleri dışa aktarın",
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
          detailPrimaryCta: "Demo Planla",
        },
        "agri-climate-platform": {
          title: "Agri-Climate Platform",
          summary:
            "Arazi parselleri, tarımsal faaliyetler, hesaplama girdileri ve doğrulama kanıtını savunulabilir saha kayıtları gerektiren iklim, arazi kullanımı ve tedarik zinciri programları için izlenebilir bir çalışma alanında birleştirir",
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
            "Agri-Climate Platform; saha verisi, faaliyet kayıtları ve doğrulama kanıtının hizalı kalması gereken arazi bazlı iklim ve sürdürülebilirlik programlarını yapılandırır. Proje ekipleri, tedarikçiler ve danışmanlar tek kayıt disiplininden çalışır—parsel düzeyinde girdilerden portföy hazırlık sinyallerine izlenebilirliği güçlendirir; teknik doğrulama yargısının yerini almadan",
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
        "Arvenza platformları veri, kanıt ve iş akışlarını yapılandırır—uzman danışmanlığı tamamlar; düzenleyici yorum, güvence veya hukuki yargının yerini almaz",
      finalCta: {
        title: "Kuruluşunuz için doğru platform kapsamını birlikte netleştirelim",
        description:
          "Düzenleyici maruziyetinizi, veri yapınızı ve operasyonel önceliklerinizi paylaşın—modül, erişim modeli ve devreye alma yolunu ekibinizle hizalayalım",
      },
    },
    finalCta: {
      title: "Uyum programınızın ihtiyaç duyduğu dijital kurulumu tanımlayalım",
      description:
          "CBAM, EUDR, ambalaj kuralları, ürün pasaportu gereklilikleri veya ESG raporlamasına hazırlanıyor olun—veri yapınızı ve önceliklerinizi değerlendirerek doğru Arvenza çalışma alanını önerelim",
      primaryCta: "Görüşme Planlayın",
      secondaryCta: "Bize Ulaşın",
    },
  },
};
