import type { JsonObject } from "@/lib/merge-messages";

export const trSoftwareExpansionPatch: JsonObject = {
  home: {
    software: {
      title: "Mevzuata ve Standartlara Göre Tasarlanmış Uzman Platformlar",
      description:
        "CBAM gömülü emisyonlarından PPWR ambalaj uyumuna, EUDR özen yükümlülüğünden dijital ürün pasaportuna, tarımsal iklim programlarından kampüs sürdürülebilirliğine ve su verimliliğine—Arvenza, her mevzuatın ve standardın talep ettiği veriyi, kanıtı ve onay izini tek bir çalışma alanında toplar",
    },
  },
  softwarePage: {
    meta: {
      description:
        "CBAM (SKDM), PPWR, EUDR, Dijital Ürün Pasaportu, tarımsal iklim, kampüs sürdürülebilirliği ve su verimliliği için Arvenza yazılımları: mevzuata dayalı hesaplama, tedarikçi kanıtı, onay akışları ve denetlenebilir kayıtlar",
    },
    hero: {
      description:
        "Arvenza; CBAM gömülü emisyonlarını, PPWR ambalaj uyumunu, EUDR özen yükümlülüğünü, dijital ürün pasaportlarını, tarımsal iklim programlarını, kampüs sürdürülebilirliğini ve su verimliliğini mevzuat maddelerine dayalı kurallar, tedarikçi kanıtı ve kesintisiz denetim iziyle yönetir",
    },
    flagship: {
      description:
      "Her Arvenza ürünü, bir düzenlemenin ya da standardın gerçek iş akışına göre tasarlandı. Hangi verinin kimden ve hangi kanıtla alınacağı, hangi kuralın hangi maddeye dayandığı ve hangi kaydın kimin onayıyla kesinleşeceği her üründe açıkça tanımlanır",
      products: {
        "cbam-atlas": {
          regulation: "CBAM · Varsayılan Değerler",
          tagline: "İthalat portföyünüzün gömülü emisyonu, tek sevkiyattan binlerce satırlık listeye kadar AB varsayılan değerleriyle hızla hesaplanır",
          description:
            "CBAM Atlas, ithalatçının sevkiyat verisini AB varsayılan değerleri ve kıyas değerleriyle eşleştirir. Her değer ülke, CN kodu, üretim rotası ve yıl anahtarıyla aranır; Yöntem A ve Yöntem B ayrı ayrı uygulanır, 2026–2027 ve 2028–2030 dönem bantları otomatik seçilir. Tekli hesaplama anında sonuç üretir; toplu CSV yüklemesi önce önizlenir, doğrulanır ve ardından kayda alınır",
          highlights: [
            "570+ CN kodu için varsayılan değer kapsamı",
            "Ülke · CN kodu · rota · yıl anahtarlı değer araması",
            "Yöntem A ve Yöntem B hesaplaması",
            "2026–2027 ve 2028–2030 dönem bantları",
            "Önizlemeli ve doğrulamalı toplu CSV hesaplama",
            "Kuruluş bazında saklanan hesaplama geçmişi",
          ],
          stats: [
            { value: "570+", label: "CN Kodu Kapsamı" },
            { value: "A / B", label: "Hesaplama Yöntemi" },
            { value: "2026–2030", label: "Dönem Bantları" },
          ],
        },
        "agri-climate-platform": {
          regulation: "Arazi Sektörü · Tarımsal İklim",
          tagline: "Tarladan portföye izlenebilir arazi sektörü envanteri ve finansman hazırlığı tek kayıtta yönetilir",
          description:
            "Agri-Climate Platform, tarım-gıda şirketlerinin ve değer zincirlerinin tedarikçi verisini, parsel sınırlarını ve arazi yönetim birimlerini (LMU) tek kayıtta birleştirir. Arazi sektörü envanter motoru emisyonları ve uzaklaştırmaları ayrı hesaplar; finansman hazırlık motoru program eksiklerini ortaya koyar ve kredi tahsisi çifte sayım kontrolüyle gerçekleştirilir",
          highlights: [
            "Çiftçi ve tedarikçi verisi toplama",
            "Parsel sınırı ve LMU bazında izlenebilirlik",
            "Arazi sektörü emisyon ve uzaklaştırma envanteri",
            "Finansman hazırlığı değerlendirmesi",
            "Çifte sayım kontrollü kredi tahsisi",
            "Kiracı bazında yalıtılmış kanıt ve hesap geçmişi",
          ],
          stats: [
            { value: "LMU", label: "Arazi Birimi Bazında İzlenebilirlik" },
            { value: "tCO₂e", label: "Ayrı Hesaplanan Kalemler" },
            { value: "Tek Tahsis", label: "Çifte Sayım Kontrolü" },
          ],
        },
        lumen: {
          regulation: "ISO 14064-1 · ISO 14046 · THE Impact",
          tagline: "Üniversitenin karbon ayak izi, su ayak izi, SDG kanıtı ve kalite raporu tek platformda yönetilir",
          description:
            "Lumen, üniversiteler için tasarlanmış sürdürülebilirlik ve kalite platformudur. Kampüs ve yurtların aylık karbon ayak izi ISO 14064-1'e, su ayak izi ISO 14046'ya göre hesaplanır; atık su parametreleri SKKY sınır değerleriyle karşılaştırılır. Faaliyetler SDG ve alt hedef bazında THE Impact Rankings kanıtı olarak toplanır, stratejik plan göstergeleri izlenir ve Kurum İç Değerlendirme Raporu (KİDR), birim katkılarıyla hazırlanır",
          highlights: [
            "Kampüs ve yurtlar için aylık ISO 14064-1 karbon ayak izi hesabı",
            "ISO 14046 su ayak izi ve SKKY atık su kontrolü",
            "SDG ve alt hedef bazında THE Impact kanıt havuzu",
            "Stratejik plan gösterge izleme",
            "Birim katkılarıyla, gizlilik korumalı KİDR hazırlığı",
            "Rol bazlı yetki; Excel ve PDF dönem raporları",
          ],
          stats: [
            { value: "17", label: "SDG Kanıt Alanı" },
            { value: "Aylık", label: "Karbon Ayak İzi ve Su Ayak İzi Hesabı" },
            { value: "Excel + PDF", label: "Dönem Raporu" },
          ],
        },
        aquatrack: {
          regulation: "Su Verimliliği",
          badge: "Türkiye'ye Özel",
          tagline: "Tesislerinizin su verimliliği uyumu, sayaçtan belgeye kadar tek merkezden yönetilir",
          description:
            "Aquatrack, Türkiye'deki sanayi tesisleri için su verimliliği uyum merkezidir. NACE koduna göre yükümlülükler önizlenir; ana ve alt sayaç hiyerarşisiyle aylık tüketim, spesifik tüketim (m³/ton) ve anomaliler izlenir. 5 Adım Sistemi kanıtla takip edilir, Mavi, Yeşil ve Turkuaz belge seviyelerine hazırlık skoru tesis bazında hesaplanır. Danışmanlık firmaları için ajans portalı tüm müşteri portföyünü tek ekranda gösterir",
          highlights: [
            "NACE koduna göre yükümlülük önizlemesi",
            "Ana ve alt sayaç hiyerarşisi, kaynak dağılımı",
            "Spesifik tüketim (m³/ton) ve anomali uyarıları",
            "Kanıtlı 5 Adım Sistemi takibi",
            "Mavi, Yeşil ve Turkuaz belge hazırlık skoru",
            "Danışmanlar için çok müşterili ajans portalı",
          ],
          stats: [
            { value: "5", label: "Adımlı Uyum Sistemi" },
            { value: "3", label: "Belge Seviyesi" },
            { value: "m³/ton", label: "Spesifik Tüketim Göstergesi" },
          ],
        },
      },
    },
    moreModules: {
      description:
        "Ana platformlarla aynı veri disiplinini paylaşan modüller: ithalat portföyü görünürlüğü, tedarikçi verisi ve ESG kanıtı için",
    },
    mocks: {
      atlas: {
        aria: "Arvenza CBAM Atlas kontrol paneli örneği",
        product: "CBAM Atlas",
        navSection: "ÇALIŞMA ALANI",
        locale: "tr-TR",
        nav: ["Genel bakış", "Tekli hesaplama", "Toplu hesaplama", "Hesaplama geçmişi", "Referans veri", "CN kapsamı", "Ayarlar"],
        title: "Atlas Genel Bakış",
        subtitle: "Varsayılan değerler · Dönem 2026–2027",
        period: "2026 · Ç1",
        footerTitle: "CN kodu kapsamı",
        footerHint: "Varsayılan değer tablosu",
        kpis: ["Hesaplama", "Toplu iş", "Doğrulanan satır", "Gömülü emisyon"],
        kpiValues: ["1.284", "36", "18.420", "12,6k"],
        kpiUnits: ["", "", "", "tCO₂e"],
        kpiHints: ["+214 bu ay", "3 iş önizlemede", "CSV yüklemelerinden", "Varsayılan değerlerle"],
        chartTitle: "Sektöre göre gömülü emisyon",
        chartAction: "ktCO₂e",
        chartLegend: ["Gömülü emisyon"],
        chartLabels: ["Demir-çelik", "Alüminyum", "Çimento", "Gübre", "Hidrojen", "Elektrik"],
        listTitle: "Son toplu işler",
        listAction: "Tümü",
        list: [
          "ithalat_2026_Q1.csv|4.120 satır · Yöntem A",
          "celik_tedarik.csv|1.860 satır · doğrulanıyor",
          "aluminyum_mart.csv|640 satır · 12 rota kodu eksik",
          "gubre_sevkiyat.csv|312 satır · Yöntem B",
        ],
        listStatuses: ["Tamamlandı", "Önizleme", "Eksik alan", "Kaydedildi"],
        progressTitle: "Yöntem ve dönem kapsamı",
        progressAction: "",
        progress: ["Varsayılan değer eşleşmesi", "Yöntem A", "Yöntem B", "2026–2027 bandı", "2028–2030 bandı"],
        tilesTitle: "Değer arama anahtarı",
        tiles: ["Ülke|TR", "CN kodu|7208 51", "Rota|BF-BOF", "Yıl|2026", "Yöntem|A", "Değer|1,94 tCO₂e/t"],
      },
      agri: {
        aria: "Arvenza Agri-Climate Platform kontrol paneli örneği",
        product: "Agri-Climate Platform",
        navSection: "ÇALIŞMA ALANI",
        locale: "tr-TR",
        nav: ["Genel bakış", "Tedarikçiler", "Parseller ve LMU", "Arazi envanteri", "Finansman hazırlığı", "Kredi tahsisi", "Kanıt arşivi"],
        title: "Tarımsal İklim Genel Bakış",
        subtitle: "Arazi sektörü envanteri · 2026 sezonu",
        period: "2026 sezonu",
        footerTitle: "Finansman hazırlığı",
        footerHint: "Program kriterleri",
        kpis: ["Tedarikçi", "Parsel", "Net emisyon", "Hazırlık"],
        kpiValues: ["342", "1.906", "8,4k", "72"],
        kpiUnits: ["", "", "tCO₂e", "%"],
        kpiHints: ["+28 bu sezon", "LMU ile eşleşmiş", "Uzaklaştırmalar düşülmüş", "+9 puan"],
        chartTitle: "Emisyon ve uzaklaştırma",
        chartAction: "ktCO₂e",
        chartLegend: ["Uzaklaştırma", "Emisyon"],
        chartLabels: ["2021", "2022", "2023", "2024", "2025", "2026"],
        listTitle: "Parsel doğrulama",
        listAction: "Tümü",
        list: [
          "Parsel KY-118|Buğday · 42,6 ha · LMU-07",
          "Parsel AD-204|Fındık · 18,2 ha · LMU-12",
          "Parsel KN-031|Mısır · 63,0 ha · sınır eksik",
          "Parsel ŞU-077|Pamuk · 27,4 ha · LMU-03",
        ],
        listStatuses: ["Doğrulandı", "İncelemede", "Eksik veri", "Doğrulandı"],
        progressTitle: "Finansman hazırlığı kriterleri",
        progressAction: "",
        progress: ["Tedarikçi verisi", "Parsel sınırları", "Envanter hesabı", "Kanıt kapsamı", "Kredi tahsisi"],
        tilesTitle: "Çifte sayım kontrolü",
        tiles: ["Tahsis edilen|5.240 t", "Ayrılmış|1.180 t", "Çakışma|0", "Program|3", "LMU|48", "Sezon|2026"],
      },
      lumen: {
        aria: "Arvenza Lumen kampüs sürdürülebilirlik paneli örneği",
        product: "Lumen",
        navSection: "ÇALIŞMA ALANI",
        locale: "tr-TR",
        nav: ["Genel bakış", "Karbon ayak izi", "Su ayak izi", "SDG faaliyetleri", "Stratejik plan", "KİDR", "Raporlar"],
        title: "Kampüs Sürdürülebilirlik Paneli",
        subtitle: "ISO 14064-1 · ISO 14046 · 2026",
        period: "2026 · Aylık",
        footerTitle: "Stratejik plan",
        footerHint: "Gösterge gerçekleşmesi",
        kpis: ["Karbon ayak izi", "Su ayak izi", "SDG kanıtı", "Plan göstergesi"],
        kpiValues: ["4.812", "186,4k", "214", "68"],
        kpiUnits: ["tCO₂e", "m³", "", "%"],
        kpiHints: ["Geçen yıla göre −6%", "Kampüs ve yurtlar", "+38 bu dönem", "42 gösterge izleniyor"],
        chartTitle: "Kategoriye göre emisyon · ISO 14064-1",
        chartAction: "2026",
        chartCenter: "4.812",
        chartLabels: ["Kategori 1 · Doğrudan", "Kategori 2 · Enerji", "Kategori 3 · Ulaşım", "Kategori 4 · Ürün ve hizmet"],
        listTitle: "SDG kanıtları",
        listAction: "THE Impact",
        list: [
          "SDG 6 · Temiz su|38 faaliyet · 4 alt hedef",
          "SDG 7 · Temiz enerji|26 faaliyet",
          "SDG 13 · İklim eylemi|19 faaliyet · kanıt eksik",
          "SDG 4 · Nitelikli eğitim|61 faaliyet",
        ],
        listStatuses: ["Hazır", "İncelemede", "Eksik kanıt", "Hazır"],
        progressTitle: "KİDR hazırlığı",
        progressAction: "Birim katkıları",
        progress: ["Liderlik ve yönetişim", "Eğitim-öğretim", "Araştırma-geliştirme", "Toplumsal katkı", "Kurumsal özet"],
        tilesTitle: "Atık su · SKKY sınırları",
        tiles: ["KOİ|96 / 120 mg/L", "BOİ|31 / 45 mg/L", "AKM|38 / 45 mg/L", "Deşarj oranı|%80", "Ölçüm|Aylık", "Durum|Sınır içinde"],
      },
      aquatrack: {
        aria: "Aquatrack su verimliliği paneli örneği",
        product: "Aquatrack",
        navSection: "ÇALIŞMA ALANI",
        locale: "tr-TR",
        nav: ["Genel bakış", "Tesisler", "Su verileri", "5 Adım Sistemi", "Belgeler", "Ajans portalı", "Ayarlar"],
        title: "Su Verimliliği Genel Bakış",
        subtitle: "12 tesis · 2026",
        period: "Son 12 ay",
        footerTitle: "Hazırlık skoru",
        footerHint: "Mavi Belge hedefi",
        kpis: ["Toplam tüketim", "Spesifik tüketim", "Tasarruf oranı", "Hazırlık skoru"],
        kpiValues: ["118,4k", "3,8", "12", "78"],
        kpiUnits: ["m³", "m³/ton", "%", "/100"],
        kpiHints: ["Son 12 ay", "Hedefin 0,4 altında", "Geçen yıla göre +3 puan", "4 eksik kanıt"],
        chartTitle: "Aylık su tüketimi",
        chartAction: "m³",
        chartLegend: ["Tüketim", "Hedef"],
        chartLabels: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"],
        listTitle: "Tesisler",
        listAction: "Tümü",
        list: [
          "Ankara üretim tesisi|NACE 10.51 · 3,4 m³/ton",
          "Bursa tekstil tesisi|NACE 13.30 · 6,1 m³/ton",
          "Kocaeli kimya tesisi|NACE 20.16 · anomali",
          "İzmir gıda tesisi|NACE 10.32 · 2,2 m³/ton",
        ],
        listStatuses: ["Mavi Belge", "Yeşil Belge", "Hazırlıkta", "Turkuaz Belge"],
        progressTitle: "5 Adım Sistemi",
        progressAction: "Kanıtlı",
        progress: ["Ekip görevlendirme", "Mevcut durum", "Hedefler", "5 yıllık plan", "Eğitim ve materyal"],
        tilesTitle: "Su kaynakları",
        tiles: ["Şebeke|%54", "Yeraltı suyu|%28", "Geri kazanım|%14", "Yağmur suyu|%4", "Ana sayaç|3", "Alt sayaç|17"],
      },
    },
    portfolio: {
      products: {
        "cbam-atlas": {
          title: "Arvenza CBAM Atlas",
          summary:
            "İthalatçılar için AB varsayılan değerleriyle tekli ve toplu CBAM gömülü emisyon hesabı: 570+ CN kodu, Yöntem A ve B, 2026–2030 dönem bantları",
          screenshotAlt:
            "Toplu hesaplama işleri, sektöre göre gömülü emisyon ve değer arama anahtarını gösteren Arvenza CBAM Atlas paneli",
          heroText:
            "Arvenza CBAM Atlas, ithalatçının elindeki sevkiyat verisinden gömülü emisyonu AB varsayılan değerleri ve kıyas değerleriyle hesaplar. Her değer ülke, CN kodu, üretim rotası ve yıl anahtarıyla aranır; dönem bandı otomatik seçilir, Yöntem A ve Yöntem B ayrı ayrı uygulanır. Tek bir sevkiyat anında hesaplanır, binlerce satırlık CSV dosyası önce önizlenir, doğrulanır ve kuruluşunuzun hesaplama geçmişine kaydedilir. Tedarikçiden gerçek veri geldiğinde aynı portföy Arvenza CBAM Calculation Engine ile ayrıntılı hesaba taşınır",
          solves: [
            "Tedarikçiden gerçek veri gelmeden önce ithalat portföyünün CBAM maliyetini görmek gerekir, ancak varsayılan değer tabloları dağınık ve dönemlere göre değişkendir",
            "Yüzlerce satırlık sevkiyat listelerinde ülke, CN kodu ve rota eşleşmesi elle yapıldığında hata ve tutarsızlık kaçınılmazdır",
            "Hangi hesabın hangi değer tablosu, yöntem ve dönemle yapıldığı kaydedilmediğinde sonuçlar sonradan açıklanamaz",
          ],
          capabilities: [
            {
              title: "Tekli Hesaplama",
              description: "Ülke, CN kodu, rota ve miktarı girin; gömülü emisyon ve kullanılan varsayılan değer anında görünür",
            },
            {
              title: "Toplu CSV Hesaplama",
              description: "Sevkiyat listesini yükleyin; satırlar önizlenir, doğrulanır ve hatasız olanlar tek işte kaydedilir",
            },
            {
              title: "570+ CN Kodu Kapsamı",
              description: "Demir-çelik, alüminyum, çimento, gübre, hidrojen ve elektrik için varsayılan değer tabloları tek yerde",
            },
            {
              title: "Anahtarlı Değer Araması",
              description: "Her değer ülke · CN kodu · rota · yıl anahtarıyla bulunur; eşleşmeyen satırlar açıkça işaretlenir",
            },
            {
              title: "Yöntem A ve Yöntem B",
              description: "İki hesaplama yöntemi ayrı uygulanır; her sonuçta hangi yöntemin kullanıldığı kayıtlıdır",
            },
            {
              title: "Dönem Bantları",
              description: "2026–2027 ve 2028–2030 dönemlerine ait değerler hesaplama yılına göre otomatik seçilir",
            },
            {
              title: "Hesaplama Geçmişi",
              description: "Her hesap kuruluşunuz adına saklanır; kim, ne zaman, hangi veriyle hesapladı izlenebilir",
            },
            {
              title: "Referans Veri Yönetimi",
              description: "Varsayılan değer ve kıyas tabloları kaynak çalışma kitabından denetlenebilir biçimde içe aktarılır",
            },
          ],
          howItWorks: [
            { title: "Veriyi Girin", description: "Tek bir sevkiyatı formdan girin ya da tüm listeyi CSV olarak yükleyin" },
            { title: "Önizleyin", description: "Satırlar değer tablosuyla eşleştirilir; eksik CN kodu ya da rota anında görünür" },
            { title: "Hesaplayın", description: "Doğru dönem bandı ve yöntemle gömülü emisyon satır bazında hesaplanır" },
            { title: "Kaydedin", description: "Sonuçlar hesaplama geçmişine yazılır, portföy toplamları panelde izlenir" },
          ],
          whoItsFor: [
            "CBAM kapsamındaki malları ithal eden AB ithalatçıları",
            "Portföy maliyetini hızlıca öngörmesi gereken satın alma ve finans ekipleri",
            "Müşterileri adına çok sayıda sevkiyatı değerlendiren dolaylı gümrük temsilcileri",
            "Tedarikçi verisi gelmeden önce ilk değerlendirmeyi yapan uyum ekipleri",
          ],
          outputs: [
            "Satır bazında, yöntemi ve dönemi kayıtlı gömülü emisyon sonuçları",
            "Sektör ve CN koduna göre portföy toplamları",
            "Doğrulama sonuçlarıyla saklanan toplu hesaplama işleri",
            "Kuruluş bazında izlenebilir hesaplama geçmişi",
          ],
          detailPrimaryCta: "Demo Planla",
        },
        "agri-climate-platform": {
          title: "Arvenza Agri-Climate Platform",
          summary:
            "Tarım-gıda şirketleri ve değer zincirleri için tedarikçi verisi, parsel ve LMU izlenebilirliği, arazi sektörü envanteri, finansman hazırlığı ve çifte sayım kontrollü kredi tahsisi",
          screenshotAlt:
            "Emisyon ve uzaklaştırma grafiği, parsel doğrulama listesi ve finansman hazırlığı kriterlerini gösteren Arvenza Agri-Climate Platform paneli",
          heroText:
            "Arvenza Agri-Climate Platform, tarım-gıda şirketlerinin ve değer zincirlerinin iklim programlarını sahadan portföye kadar tek kayıtta yönetir. Çiftçi ve tedarikçi verisi toplanır, parsel sınırları ve arazi yönetim birimleri (LMU) üzerinden izlenebilirlik kurulur. Arazi sektörü envanter motoru emisyonları ve uzaklaştırmaları ayrı hesaplar; finansman hazırlığı motoru programın eksiklerini gösterir, kredi tahsisi çifte sayım kontrolüyle yapılır",
          solves: [
            "Saha verisi binlerce çiftçiden farklı biçimlerde gelir; hangi değerin hangi parsele ve hangi sezona ait olduğu kaybolur",
            "Parsel sınırı ve arazi yönetim birimi tanımlanmadığında emisyon ve uzaklaştırma hesapları denetimde açıklanamaz",
            "Aynı uzaklaştırma birden fazla programa ya da alıcıya tahsis edildiğinde çifte sayım riski doğar",
          ],
          capabilities: [
            { title: "Tedarikçi Verisi Toplama", description: "Çiftçi ve tedarikçilerden yapılandırılmış veri, kanıtıyla birlikte toplanır" },
            { title: "Parsel ve LMU İzlenebilirliği", description: "Parsel sınırları, coğrafi bilgiler ve arazi yönetim birimleri tek kayıtta eşleşir" },
            { title: "Arazi Sektörü Envanteri", description: "Emisyonlar ve uzaklaştırmalar ayrı hesaplanır, sezon ve parsel bazında izlenir" },
            { title: "Finansman Hazırlığı", description: "Program kriterlerine göre eksik veri ve kanıt açıkça görünür, hazırlık skoru hesaplanır" },
            { title: "Kredi Tahsisi", description: "Uzaklaştırmalar programlara ve alıcılara izlenebilir biçimde tahsis edilir" },
            { title: "Çifte Sayım Kontrolü", description: "Aynı uzaklaştırmanın ikinci kez tahsis edilmesi sistem tarafından engellenir" },
          ],
          howItWorks: [
            { title: "Tedarikçileri Ekleyin", description: "Çiftçi ve tedarikçi kayıtlarını oluşturun, veri taleplerini gönderin" },
            { title: "Parselleri Eşleyin", description: "Parsel sınırlarını ve arazi yönetim birimlerini tanımlayın" },
            { title: "Envanteri Hesaplayın", description: "Emisyon ve uzaklaştırmaları sezon ve parsel bazında hesaplayın" },
            { title: "Tahsis Edin", description: "Finansman hazırlığını değerlendirin, kredileri çifte sayım kontrolüyle tahsis edin" },
          ],
          whoItsFor: [
            "Tarım-gıda şirketleri ve tedarik zinciri sürdürülebilirlik ekipleri",
            "Çiftçi ağlarıyla çalışan kooperatifler ve toplayıcılar",
            "Tarımsal iklim programı yürüten proje geliştiricileri",
            "Programları değerlendiren finansman ve yatırım ekipleri",
          ],
          outputs: [
            "Parsel ve LMU bazında izlenebilir saha kayıtları",
            "Emisyon ve uzaklaştırmaları ayrı gösteren arazi sektörü envanteri",
            "Program kriterlerine göre finansman hazırlığı skoru",
            "Çifte sayım kontrolünden geçmiş kredi tahsis kayıtları",
          ],
          detailPrimaryCta: "Demo Planla",
        },
        lumen: {
          title: "Arvenza Lumen",
          summary:
            "Üniversiteler için karbon ayak izi, su ayak izi, SDG kanıtı, stratejik plan izleme ve KİDR hazırlığını tek platformda birleştiren sürdürülebilirlik ve kalite platformu",
          screenshotAlt:
            "Kategoriye göre emisyon, SDG kanıtları ve KİDR hazırlığını gösteren Arvenza Lumen kampüs paneli",
          heroText:
            "Arvenza Lumen, üniversitelerin sürdürülebilirlik ve kalite çalışmalarını tek platformda toplar. Kampüs ve yurtların aylık karbon ayak izi ISO 14064-1'e, su ayak izi ISO 14046'ya göre hesaplanır; atık su ölçümleri SKKY sınır değerleriyle karşılaştırılır. Faaliyetler SDG ve alt hedef bazında THE Impact Rankings kanıtı olarak toplanır, stratejik plan göstergeleri dönem dönem izlenir ve Kurum İç Değerlendirme Raporu (KİDR) birim katkılarıyla, gizlilik korunarak hazırlanır",
          solves: [
            "Karbon ayak izi, su ayak izi, SDG faaliyetleri ve kalite raporu farklı birimlerde, farklı tablolarda tutulur; dönem sonunda bir araya getirmek haftalar sürer",
            "THE Impact Rankings ve KİDR için gereken kanıt dağınık olduğunda başvurular eksik ve tutarsız kalır",
            "Birimlerin katkıları kurumsal metne dönüşürken kim neyi yazdı, hangi kanıt hangi göstergeye ait izlenemez",
          ],
          capabilities: [
            { title: "Karbon Ayak İzi", description: "Kampüs ve yurtlar için aylık ISO 14064-1 hesabı; elektrik, yakıt, soğutucu ve ulaşım kategorileriyle" },
            { title: "Su Ayak İzi", description: "ISO 14046'ya göre su ayak izi; atık su KOİ, BOİ ve AKM değerleri SKKY sınırlarıyla karşılaştırılır" },
            { title: "SDG Kanıt Havuzu", description: "Kurumsal faaliyetler SDG ve alt hedef bazında kaydedilir, THE Impact Rankings kanıtı olarak hazırlanır" },
            { title: "Stratejik Plan İzleme", description: "Plan göstergeleri dönem bazında girilir, kanıtlarıyla saklanır ve gerçekleşme oranı izlenir" },
            { title: "KİDR Hazırlığı", description: "Birimler katkılarını girer, kurumsal metni kalite komisyonu yazar; birim katkıları gizli kalır" },
            { title: "Rol Bazlı Yetki", description: "Her kullanıcı yalnızca kendi birimi ve yetkisi kapsamındaki veriyi görür ve düzenler" },
            { title: "Dönem Raporları", description: "Karbon ayak izi, su ayak izi ve gösterge raporları Excel ve PDF olarak hazırlanır" },
          ],
          howItWorks: [
            { title: "Birimleri Tanımlayın", description: "Kampüsleri, yurtları, birimleri ve kullanıcı yetkilerini oluşturun" },
            { title: "Veriyi Girin", description: "Aylık enerji, su ve yakıt verisini, faaliyetleri ve gösterge değerlerini kaydedin" },
            { title: "Kanıtı Bağlayın", description: "Her faaliyeti SDG alt hedefine, her göstergeyi kanıt dosyasına bağlayın" },
            { title: "Raporlayın", description: "Dönem raporlarını, THE Impact kanıtını ve KİDR taslağını hazırlayın" },
          ],
          whoItsFor: [
            "Sürdürülebilirlik ofisleri ve yeşil kampüs koordinatörlükleri",
            "Kalite komisyonları ve strateji geliştirme birimleri",
            "THE Impact Rankings başvurusunu yürüten ekipler",
            "Enerji, su ve tesis yönetimi birimleri",
          ],
          outputs: [
            "Aylık ISO 14064-1 karbon ayak izi ve ISO 14046 su ayak izi kayıtları",
            "SDG ve alt hedef bazında düzenlenmiş THE Impact kanıt havuzu",
            "Kanıtlarıyla izlenen stratejik plan göstergeleri",
            "Birim katkılarından hazırlanan KİDR taslağı",
            "Excel ve PDF dönem raporları",
          ],
          detailPrimaryCta: "Demo Planla",
        },
        aquatrack: {
          title: "Aquatrack",
          pill: "Türkiye'ye özel",
          summary:
            "Türkiye'deki sanayi tesisleri için su verimliliği uyum merkezi: NACE bazlı yükümlülükler, sayaç hiyerarşisi, 5 Adım Sistemi ve belge hazırlık skoru",
          screenshotAlt:
            "Aylık su tüketimi, tesis belge durumları ve 5 Adım Sistemi ilerlemesini gösteren Aquatrack paneli",
          heroText:
            "Aquatrack, Türkiye'deki sanayi tesislerinin su verimliliği uyumunu tek merkezden yönetir. Tesis eklenirken NACE koduna göre yükümlülükler önizlenir; ana ve alt sayaç hiyerarşisiyle aylık tüketim, spesifik tüketim (m³/ton), kaynak dağılımı ve anomaliler izlenir. 5 Adım Sistemi kanıtla takip edilir, Mavi, Yeşil ve Turkuaz belge seviyelerine hazırlık skoru tesis bazında hesaplanır. Danışmanlık firmaları ajans portalıyla tüm müşteri portföyünü ve yaklaşan son tarihleri tek ekranda görür",
          solves: [
            "Su verimliliği yükümlülükleri tesisin sektörüne göre değişir; hangi tesisin neyle yükümlü olduğu net değildir",
            "Sayaç verisi tablolarda dağınık kaldığında spesifik tüketim ve anomaliler zamanında görülmez",
            "Belge hazırlığı için gereken kanıtlar takip edilmediğinde son tarihler kaçırılır",
          ],
          capabilities: [
            { title: "NACE Bazlı Yükümlülük Önizlemesi", description: "Tesis eklenirken su denetimi, verimlilik planı ve raporlama sıklığı önizlenir" },
            { title: "Sayaç Hiyerarşisi", description: "Ana ve alt sayaçlar tanımlanır; tüketim kaynak bazında (şebeke, yeraltı suyu, geri kazanım, yağmur suyu) izlenir" },
            { title: "Spesifik Tüketim ve Anomaliler", description: "m³/ton göstergesi hedefle karşılaştırılır, tüketim sapmaları uyarı olarak görünür" },
            { title: "5 Adım Sistemi", description: "Ekip görevlendirmeden eğitim ve materyale kadar her adım kanıtla takip edilir" },
            { title: "Belge Hazırlık Skoru", description: "Mavi, Yeşil ve Turkuaz belge seviyeleri için eksik kalemler ve hazırlık oranı tesis bazında hesaplanır" },
            { title: "Ajans Portalı", description: "Danışmanlık firmaları tüm müşterilerinin tesislerini, skorlarını ve son tarihlerini tek ekranda izler" },
          ],
          howItWorks: [
            { title: "Tesisi Ekleyin", description: "Tesis bilgilerini ve NACE kodunu girin; yükümlülük önizlemesini görün" },
            { title: "Sayaçları Bağlayın", description: "Ana ve alt sayaç yapısını tanımlayın, aylık tüketim verisini girin" },
            { title: "Adımları Tamamlayın", description: "5 Adım Sistemi'ni kanıt yükleyerek ilerletin" },
            { title: "Belgeye Hazırlanın", description: "Hazırlık skorunu izleyin, eksik kalemleri kapatın ve hedef belge seviyesine ilerleyin" },
          ],
          whoItsFor: [
            "Türkiye'de su verimliliği yükümlülüğü bulunan sanayi tesisleri",
            "Çok tesisli üretim grupları ve enerji-çevre yöneticileri",
            "Su verimliliği danışmanlığı veren firmalar",
            "Su tüketimini hedefle yönetmek isteyen sürdürülebilirlik ekipleri",
          ],
          outputs: [
            "Tesis bazında NACE yükümlülük önizlemesi",
            "Sayaç ve kaynak bazında aylık su tüketimi kayıtları",
            "Kanıtlarıyla tamamlanan 5 Adım Sistemi",
            "Belge seviyesine göre hazırlık skoru ve eksik kalem listesi",
          ],
          detailPrimaryCta: "Demo Planla",
        },
      },
    },
  },
};
