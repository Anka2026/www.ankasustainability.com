import type { JsonObject } from "@/lib/merge-messages";

export const trServicesDigitalSolutionPatch: JsonObject = {
  servicesPage: {
    overview: {
      eyebrow: "Hizmet yaklaşımımız",
      title: "Regülasyon yükünü ekiplerinizin sürdürebileceği bir çalışma düzenine dönüştürürüz",
      text: "Karbon ayak izi yönetimi, ESG raporlaması, ürün sürdürülebilirliği, tedarik zinciri ve pazar hazırlığı çalışmalarında öncelikleri, veri sahipliğini, kanıt düzenini ve iş akışlarını birbirine bağlarız. Böylece regülasyon beklentileri değiştiğinde de çalışmanız kaynağı belli, denetimde açıklanabilir ve ekiplerinizin kontrolünde kalır.",
      strip: [
        { title: "Kapsam ve öncelik" },
        { title: "Veri sahipliği" },
        { title: "Kanıt ve izlenebilirlik" },
        { title: "Uygulanabilir iş akışı" },
      ],
    },
    relatedDigitalSolution: {
      eyebrow: "DİJİTAL ÇALIŞMA DESTEĞİ",
      mainTitle: "Bu Çalışmayı Destekleyen Arvenza Yazılımları",
      intro:
        "Buradaki yazılımlar danışmanlık çalışmasının yerine geçmez; veri toplamayı, kanıt düzenini, eksik alan takibini ve hazırlık durumunu kontrol altında tutmanızı sağlar. Teknik değerlendirme böylece kurum içinde kaynağı belli ve tekrarlanabilir bir düzende ilerler.",
      moduleCta: "Yazılım Çözümünü İnceleyin",
      allSoftwareCta: "Tüm Yazılım Çözümlerini Gör",
      cta: "Yazılım Çözümünü İnceleyin",
      previewBadge: "Dijital destek",
      modules: {
        cbam: {
          title: "CBAM (SKDM) Hesaplamasını ve Uyum Sürecini Birlikte Yönetin",
          description:
            "CBAM'de hesaplama tek başına yeterli değildir; ürün, tesis, tedarikçi verisi, kanıt dosyası ve beyan hazırlığının aynı düzende yönetilmesi gerekir. CBAM Calculation Engine hesaplamayı, CBAM Compliance Console ise tedarikçi veri akışını ve uyum sürecini üstlenir.",
          submodules: [
            "Arvenza CBAM Calculation Engine",
            "Arvenza CBAM Compliance Console",
          ],
          submoduleFocus: [
            "Ürün ve tesis düzeyinde gömülü emisyon hesapları ile metodoloji kontrolünü destekler.",
            "Tedarikçi veri akışı, kanıt dosyası, eksik alan takibi ve beyan hazırlığı için uyum operasyonunu destekler.",
          ],
          chips: [
            "Gömülü emisyon hesabı",
            "Tedarikçi veri akışı",
            "Kanıt ve hazırlık takibi",
          ],
        },
      },
      categoryBand: {
        productCircularity: {
          extraNote:
            "Bu dijital yapı LCA veya EPD hesaplama yazılımı olarak konumlandırılmaz; ürün verisi, ambalaj bilgisi, beyan alanları ve izlenebilirlik düzenini güçlendirmek için kullanılır.",
        },
      },
      digitalModules: {
        "cbam-calculation-engine": {
          title: "Arvenza CBAM Calculation Engine",
          description:
            "Ürün ve tesis verisi ile metodoloji kontrolü eşliğinde gömülü emisyon hesabını destekler.",
          chips: ["Gömülü emisyon hesabı", "Ürün ve tesis verisi", "Metodoloji kontrolü"],
        },
        "cbam-compliance-console": {
          title: "Arvenza CBAM Compliance Console",
          description:
            "Tedarikçi veri akışı, kanıt dosyası, eksik alan takibi ve beyan hazırlığını destekler.",
          chips: ["Tedarikçi veri akışı", "Kanıt dosyası", "Beyan hazırlığı"],
        },
        "eudr-due-diligence-traceability": {
          title: "Arvenza EUDR Özen Yükümlülüğü ve İzlenebilirlik Platformu",
          description:
            "EUDR kapsamındaki ürün ve tedarik zinciri verisini menşe, geolokasyon, risk değerlendirmesi ve beyan hazırlığı için tek bir kayıt düzeninde toplar.",
          chips: ["Menşe ve geolokasyon", "Risk değerlendirme", "Beyan hazırlığı"],
        },
        "digital-product-passport-platform": {
          title: "Arvenza Dijital Ürün Pasaportu Platformu",
          description:
            "Ürün verisi, beyan alanları, izlenebilirlik ve pasaport hazırlığı için veri düzenini destekler. LCA veya EPD teknik çalışmasının yerine geçmez.",
          chips: ["Ürün veri modeli", "İzlenebilirlik", "Beyan alanları"],
        },
        "packaging-compliance-tool": {
          title: "Arvenza PPWR ve Ambalaj Uyum Platformu",
          description:
            "Ambalaj envanteri, malzeme kompozisyonu ve uygunluk kanıtını yapılandırılmış veri ve belge akışında yönetmeye yardımcı olur.",
          chips: ["Ambalaj envanteri", "Malzeme kompozisyonu", "Uygunluk kanıtı"],
        },
        "supplier-data-evidence-workflow": {
          title: "Arvenza Tedarikçi Veri Toplama ve Kanıt Akışı",
          description:
            "Tedarikçi veri talepleri, eksik alan takibi, onay ve revizyon adımlarını izlenebilirlik ve kanıt disipliniyle birlikte yönetmeye yardımcı olur.",
          chips: ["Veri talebi", "Eksik alan takibi", "Onay ve revizyon"],
        },
        "esg-evidence-reporting-workspace": {
          title: "Arvenza ESG Kanıt ve Raporlama Çalışma Alanı",
          description:
            "CSRD/ESRS ve kurumsal raporlamada kanıt deposunu, sorumluluk takibini ve hazırlık durumunu tek çalışma alanında yönetir.",
          chips: ["Kanıt deposu", "Sorumluluk takibi", "Hazırlık görünürlüğü"],
        },
      },
    },
  },
};
