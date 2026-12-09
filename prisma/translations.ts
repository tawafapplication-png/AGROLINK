// English & Turkish translations of the seeded catalogue content.
// Arabic stays in the original columns; these go into each row's `i18n` JSON.
// Used by prisma/seed.ts (fresh databases) and prisma/backfill-i18n.ts (existing ones).

type Tr<T> = { en: T; tr: T };
type Spec = [string, string][];

const MOQ = {
  en: "Full container (approx. 25 tonnes) · partial shipments available on request",
  tr: "Tam konteyner (yaklaşık 25 ton) · talep üzerine parsiyel sevkiyat mümkündür",
};
const PACK = {
  en: "PP bags from 5 to 50 kg · 1000–1250 kg jumbo bags · private-label packing",
  tr: "5–50 kg PP çuvallar · 1000–1250 kg big bag · alıcı markasıyla paketleme",
};

export const CATEGORY_I18N: Record<string, Tr<{ name: string }>> = {
  lentils: { en: { name: "Lentils" }, tr: { name: "Mercimek" } },
  pulses: { en: { name: "Pulses" }, tr: { name: "Bakliyat" } },
  bulgur: { en: { name: "Bulgur" }, tr: { name: "Bulgur" } },
  rice: { en: { name: "Rice" }, tr: { name: "Pirinç" } },
  cereals: { en: { name: "Cereals" }, tr: { name: "Hububat" } },
  seeds: { en: { name: "Seeds" }, tr: { name: "Tohumlar" } },
};

type ProductText = { name: string; summary: string; highlight: string; specs: Spec };
const product = (en: ProductText, tr: ProductText) => ({
  en: { ...en, moq: MOQ.en, packaging: PACK.en },
  tr: { ...tr, moq: MOQ.tr, packaging: PACK.tr },
});

export const PRODUCT_I18N: Record<string, ReturnType<typeof product>> = {
  "red-lentils": product(
    { name: "Red Lentils", summary: "Hulled and split red lentils, selected from the most fertile growing plains.", highlight: "Protein content 24–26%", specs: [["Moisture", "≤ 13%"], ["Foreign matter", "≤ 0.1%"], ["Types", "Football · Split"]] },
    { name: "Kırmızı Mercimek", summary: "En verimli ekim ovalarından seçilmiş, kabuğu soyulmuş ve kırılmış kırmızı mercimek.", highlight: "Protein oranı %24–26", specs: [["Nem", "≤ %13"], ["Yabancı madde", "≤ %0,1"], ["Çeşitler", "Futbol · Kırmızı kırık"]] },
  ),
  "yellow-lentils": product(
    { name: "Yellow Lentils", summary: "Hulled yellow lentils that cook quickly — ideal for soups and purées.", highlight: "Quick cooking", specs: [["Moisture", "≤ 13%"], ["Foreign matter", "≤ 0.1%"]] },
    { name: "Sarı Mercimek", summary: "Kabuğu soyulmuş, çabuk pişen sarı mercimek; çorba ve püreler için idealdir.", highlight: "Çabuk pişer", specs: [["Nem", "≤ %13"], ["Yabancı madde", "≤ %0,1"]] },
  ),
  "green-lentils": product(
    { name: "Green Lentils", summary: "Whole large-calibre green lentils, rich in fibre and holding their shape after cooking.", highlight: "Calibre 5–7 mm", specs: [["Moisture", "≤ 14%"], ["Calibre", "5–7 mm"]] },
    { name: "Yeşil Mercimek", summary: "Lif açısından zengin, pişince şeklini koruyan iri kalibreli bütün yeşil mercimek.", highlight: "Kalibre 5–7 mm", specs: [["Nem", "≤ %14"], ["Kalibre", "5–7 mm"]] },
  ),
  chickpeas: product(
    { name: "Chickpeas", summary: "Kabuli-type chickpeas with uniform grains and a light cream colour.", highlight: "Kabuli type · calibre 7–9 mm and above", specs: [["Moisture", "≤ 14%"], ["Calibre", "7 / 8 / 9 mm"]] },
    { name: "Nohut", summary: "Taneleri homojen, açık krem renkli Kabuli tipi nohut.", highlight: "Kabuli tipi · 7–9 mm ve üzeri kalibre", specs: [["Nem", "≤ %14"], ["Kalibre", "7 / 8 / 9 mm"]] },
  ),
  "white-beans": product(
    { name: "White Beans", summary: "Sorted and calibrated white beans, suitable for canning and direct consumption.", highlight: "Multiple sizes", specs: [["Moisture", "≤ 16%"], ["Sizes", "Small · Medium · Large"]] },
    { name: "Beyaz Fasulye", summary: "Konserve ve doğrudan tüketime uygun, ayıklanmış ve kalibre edilmiş beyaz fasulye.", highlight: "Farklı boyutlar", specs: [["Nem", "≤ %16"], ["Boyutlar", "Küçük · Orta · Büyük"]] },
  ),
  "red-kidney-beans": product(
    { name: "Red Kidney Beans", summary: "Kidney-shaped red beans with an even colour and glossy skin.", highlight: "Uniform dark colour", specs: [["Moisture", "≤ 16%"]] },
    { name: "Kırmızı Barbunya", summary: "Homojen renkli ve parlak kabuklu, böbrek şeklinde kırmızı fasulye.", highlight: "Homojen koyu renk", specs: [["Nem", "≤ %16"]] },
  ),
  "broad-beans": product(
    { name: "Broad Beans", summary: "Whole dried broad beans, perfect for traditional dishes.", highlight: "Whole beans", specs: [["Moisture", "≤ 15%"]] },
    { name: "Bakla", summary: "Geleneksel yemekler için ideal, bütün taneli kuru bakla.", highlight: "Bütün tane", specs: [["Nem", "≤ %15"]] },
  ),
  "mung-beans": product(
    { name: "Mung Beans", summary: "Small green mung beans for cooking and sprouting.", highlight: "High germination rate", specs: [["Moisture", "≤ 13%"]] },
    { name: "Maş Fasulyesi", summary: "Pişirme ve filizlendirme için küçük taneli yeşil maş fasulyesi.", highlight: "Yüksek çimlenme oranı", specs: [["Nem", "≤ %13"]] },
  ),
  "coarse-bulgur": product(
    { name: "Coarse Bulgur", summary: "Coarse bulgur from durum wheat, ideal for pilafs and main dishes.", highlight: "100% durum wheat", specs: [["Moisture", "≤ 12%"]] },
    { name: "Pilavlık Bulgur", summary: "Durum buğdayından pilavlık bulgur; pilav ve ana yemekler için idealdir.", highlight: "%100 durum buğdayı", specs: [["Nem", "≤ %12"]] },
  ),
  "fine-bulgur": product(
    { name: "Fine Bulgur", summary: "Fine bulgur for tabbouleh, kibbeh and salads.", highlight: "Highly uniform grain size", specs: [["Moisture", "≤ 12%"]] },
    { name: "Köftelik Bulgur", summary: "Tabule, içli köfte ve salatalar için ince bulgur.", highlight: "Yüksek tane homojenliği", specs: [["Nem", "≤ %12"]] },
  ),
  "vermicelli-bulgur": product(
    { name: "Bulgur with Vermicelli", summary: "A ready mix of bulgur and vermicelli for quick preparation.", highlight: "Ready to cook", specs: [["Moisture", "≤ 12%"]] },
    { name: "Şehriyeli Bulgur", summary: "Hızlı hazırlık için bulgur ve şehriyeden oluşan hazır karışım.", highlight: "Pişirmeye hazır", specs: [["Nem", "≤ %12"]] },
  ),
  "baldo-rice": product(
    { name: "Baldo Rice", summary: "Medium-grain rice that absorbs flavours and stays firm.", highlight: "Medium grain", specs: [["Broken grains", "≤ 5%"]] },
    { name: "Baldo Pirinç", summary: "Lezzeti iyi emen ve dağılmayan orta taneli pirinç.", highlight: "Orta tane", specs: [["Kırık oranı", "≤ %5"]] },
  ),
  "osmancik-rice": product(
    { name: "Osmancık Rice", summary: "Medium-length rice with a soft texture, suitable for everyday use.", highlight: "Even cooking", specs: [["Broken grains", "≤ 5%"]] },
    { name: "Osmancık Pirinç", summary: "Günlük kullanıma uygun, yumuşak dokulu orta boy pirinç.", highlight: "Homojen pişme", specs: [["Kırık oranı", "≤ %5"]] },
  ),
  "long-grain-rice": product(
    { name: "Long Grain Rice", summary: "Long-grain rice whose grains stay separate after cooking.", highlight: "Long grain", specs: [["Broken grains", "≤ 5%"]] },
    { name: "Uzun Taneli Pirinç", summary: "Pişince taneleri ayrı kalan uzun taneli pirinç.", highlight: "Uzun tane", specs: [["Kırık oranı", "≤ %5"]] },
  ),
  popcorn: product(
    { name: "Popcorn Maize", summary: "Popcorn maize with a high popping rate and excellent expansion volume.", highlight: "Popping rate ≥ 98%", specs: [["Moisture", "13–14%"], ["Popping rate", "≥ 98%"]] },
    { name: "Cin Mısır", summary: "Yüksek patlama oranı ve mükemmel genleşme hacmine sahip cin mısır.", highlight: "Patlama oranı ≥ %98", specs: [["Nem", "%13–14"], ["Patlama oranı", "≥ %98"]] },
  ),
  wheat: product(
    { name: "Wheat", summary: "Soft and durum wheat for flour mills and pasta production.", highlight: "Protein 12% and above", specs: [["Moisture", "≤ 13%"]] },
    { name: "Buğday", summary: "Un değirmenleri ve makarna üretimi için ekmeklik ve durum buğdayı.", highlight: "Protein %12 ve üzeri", specs: [["Nem", "≤ %13"]] },
  ),
  barley: product(
    { name: "Barley", summary: "Barley for animal feed and the food industry.", highlight: "High hectolitre weight", specs: [["Moisture", "≤ 13%"]] },
    { name: "Arpa", summary: "Yem ve gıda sanayii için arpa.", highlight: "Yüksek hektolitre ağırlığı", specs: [["Nem", "≤ %13"]] },
  ),
  "sunflower-seeds": product(
    { name: "Sunflower Seeds", summary: "Sunflower seeds for roasting and direct consumption.", highlight: "Large kernel", specs: [["Moisture", "≤ 9%"]] },
    { name: "Ayçiçeği Çekirdeği", summary: "Kavurma ve doğrudan tüketim için ayçiçeği çekirdeği.", highlight: "İri tane", specs: [["Nem", "≤ %9"]] },
  ),
  sesame: product(
    { name: "Sesame", summary: "Hulled and natural sesame for tahini and bakeries.", highlight: "99.95% purity", specs: [["Moisture", "≤ 6%"]] },
    { name: "Susam", summary: "Tahin ve fırıncılık için kabuklu ve kabuksuz susam.", highlight: "%99,95 saflık", specs: [["Nem", "≤ %6"]] },
  ),
};

type ServiceText = { title: string; summary: string; longText: string; details: string[] };
export const SERVICE_I18N: Record<string, Tr<ServiceText>> = {
  export: {
    en: {
      title: "Export Services",
      summary: "We handle the full export process for you: certificates of origin, phytosanitary certificates and customs clearance.",
      longText: "We prepare the complete set of export documents: certificates of origin, phytosanitary certificates, commercial invoices and customs declarations. Our team knows the import requirements of every market we serve, so your order arrives without delay.",
      details: ["Certificates of origin under trade agreements", "Phytosanitary certificates", "Customs clearance and banking documents"],
    },
    tr: {
      title: "İhracat Hizmetleri",
      summary: "İhracat sürecinin tamamını sizin yerinize yürütüyoruz: menşe şahadetnameleri, bitki sağlık sertifikaları ve gümrük işlemleri.",
      longText: "Tüm ihracat belgelerini eksiksiz hazırlıyoruz: menşe şahadetnameleri, bitki sağlık sertifikaları, ticari faturalar ve gümrük beyannameleri. Ekibimiz çalıştığımız her pazarın ithalat gerekliliklerine hâkimdir; böylece siparişiniz gecikmeden ulaşır.",
      details: ["Ticaret anlaşmalarına uygun menşe şahadetnameleri", "Bitki sağlık sertifikaları", "Gümrük işlemleri ve banka evrakları"],
    },
  },
  quality: {
    en: {
      title: "Quality Control",
      summary: "Laboratory analysis of every batch to ISO 22000 and HACCP standards before shipment.",
      longText: "Our products undergo comprehensive analysis in accredited laboratories before shipment — moisture, protein, aflatoxin, heavy metals and foreign matter — and every shipment comes with reports confirming compliance with ISO 22000 and HACCP.",
      details: ["Aflatoxin and moisture analysis", "Foreign matter and insect inspection", "Transparent analysis reports for every shipment"],
    },
    tr: {
      title: "Kalite Kontrol",
      summary: "Sevkiyattan önce her partiye ISO 22000 ve HACCP standartlarına göre laboratuvar analizi.",
      longText: "Ürünlerimiz sevkiyattan önce akredite laboratuvarlarda nem, protein, aflatoksin, ağır metaller ve yabancı madde dahil kapsamlı analizlerden geçer; her sevkiyata ISO 22000 ve HACCP uygunluğunu gösteren raporlar eşlik eder.",
      details: ["Aflatoksin ve nem analizi", "Yabancı madde ve böcek kontrolü", "Her sevkiyat için şeffaf analiz raporları"],
    },
  },
  logistics: {
    en: {
      title: "Logistics & Shipping",
      summary: "Door-to-door shipping solutions with FCL and LCL containers, including insurance and documentation.",
      longText: "Safe shipping to ports worldwide in full or part container loads. Our experienced team fully coordinates insurance, letters of credit, bills of lading and pre-alerts.",
      details: ["Full and part container loads", "Cargo insurance", "Shipment tracking until arrival"],
    },
    tr: {
      title: "Lojistik ve Nakliye",
      summary: "Sigorta ve dokümantasyon dahil FCL ve LCL konteynerlerle kapıdan kapıya nakliye çözümleri.",
      longText: "Tam veya parsiyel konteynerlerle dünya limanlarına güvenli sevkiyat. Sigorta, akreditif, konşimento ve ön bildirim süreçlerini deneyimli ekibimizle eksiksiz koordine ediyoruz.",
      details: ["Tam ve parsiyel konteyner", "Kargo sigortası", "Varışa kadar sevkiyat takibi"],
    },
  },
  sourcing: {
    en: {
      title: "Custom Sourcing",
      summary: "We select the best origin for your specifications, with competitive prices through a wide network of producers.",
      longText: "We find the best source for your exact specifications — size, colour, moisture and packaging type — and use our wide network of farmers and producers to offer you a competitive price.",
      details: ["Matching technical specifications", "Private-label packing", "Long-term supply contracts"],
    },
    tr: {
      title: "Özel Tedarik",
      summary: "Geniş üretici ağımızla, spesifikasyonlarınıza en uygun menşei rekabetçi fiyatlarla seçiyoruz.",
      longText: "Boyut, renk, nem ve ambalaj türü gibi tam spesifikasyonlarınıza en uygun kaynağı buluyor, geniş çiftçi ve üretici ağımız sayesinde size rekabetçi bir fiyat sunuyoruz.",
      details: ["Teknik spesifikasyonlara uygunluk", "Alıcı markasıyla paketleme", "Uzun vadeli tedarik sözleşmeleri"],
    },
  },
};

type CertText = { title: string; scope: string; description: string };
export const CERTIFICATE_I18N: Record<string, Tr<CertText>> = {
  "iso-22000": {
    en: {
      title: "ISO 22000:2018 Food Safety Management System",
      scope: "Cleaning, processing and packing of pulses, grains and oilseeds.",
      description: "An international management system that controls food safety hazards at every stage of the supply chain, combining HACCP principles with management requirements.",
    },
    tr: {
      title: "ISO 22000:2018 Gıda Güvenliği Yönetim Sistemi",
      scope: "Bakliyat, hububat ve yağlı tohumların elenmesi, işlenmesi ve paketlenmesi.",
      description: "Tedarik zincirinin her aşamasında gıda güvenliği tehlikelerini kontrol eden, HACCP ilkelerini yönetim gereklilikleriyle birleştiren uluslararası bir yönetim sistemi.",
    },
  },
  "eu-organic": {
    en: {
      title: "EU Organic Production Certificate (EU) 2018/848",
      scope: "Preparation · Distribution · Storage · Export.",
      description: "Confirms that our organic products are produced, stored and shipped under the EU organic regulation; it can be verified through TRACES NT.",
    },
    tr: {
      title: "AB Organik Üretim Sertifikası (AB) 2018/848",
      scope: "Hazırlama · Dağıtım · Depolama · İhracat.",
      description: "Organik ürünlerimizin AB organik üretim yönetmeliğine uygun olarak üretildiğini, depolandığını ve sevk edildiğini belgeler; TRACES NT üzerinden doğrulanabilir.",
    },
  },
};

type ContentText = { title?: string; text: string; extra?: string };
/** Keyed by `${group}|${Arabic title}` so it survives re-ordering. */
export const CONTENT_I18N: Record<string, Tr<ContentText>> = {
  "history|2000": { en: { text: "The company is founded and begins trading pulses locally." }, tr: { text: "Şirket kuruldu ve yurt içinde bakliyat ticaretine başladı." } },
  "history|2008": { en: { text: "First exports to Middle Eastern markets." }, tr: { text: "Orta Doğu pazarlarına ilk ihracat." } },
  "history|2015": { en: { text: "A modern processing and packing facility opens." }, tr: { text: "Modern işleme ve paketleme tesisi açıldı." } },
  "history|2020": { en: { text: "ISO 22000 certification and expansion into Europe." }, tr: { text: "ISO 22000 sertifikası alındı ve Avrupa'ya açılındı." } },
  "history|2025": { en: { text: "EU organic certification and exports to more than 30 countries." }, tr: { text: "AB organik sertifikası ve 30'dan fazla ülkeye ihracat." } },

  "incoterms|FOB": { en: { text: "Goods are delivered loaded on board the vessel at the port of export, after export customs clearance." }, tr: { text: "Mal, ihracat gümrük işlemleri tamamlandıktan sonra ihracat limanında gemiye yüklenmiş olarak teslim edilir." } },
  "incoterms|CFR": { en: { text: "We cover sea freight to the port of destination; risk transfers on loading." }, tr: { text: "Varış limanına kadar deniz navlununu biz üstleniriz; risk yükleme anında devredilir." } },
  "incoterms|CIF": { en: { text: "Sea freight and insurance to the port of destination are on us." }, tr: { text: "Varış limanına kadar deniz navlunu ve sigorta bize aittir." } },
  "incoterms|EXW": { en: { text: "Goods are collected from our warehouse; the buyer handles transport and clearance." }, tr: { text: "Mal depomuzdan teslim alınır; nakliye ve gümrük işlemlerini alıcı üstlenir." } },

  "organicProcess|مزارع معتمدة فقط": {
    en: { title: "Certified farms only", text: "We work exclusively with farmers holding valid organic certificates, who are regularly inspected by independent bodies." },
    tr: { title: "Yalnızca sertifikalı çiftlikler", text: "Yalnızca geçerli organik sertifikaya sahip ve bağımsız kuruluşlarca düzenli denetlenen çiftçilerle çalışıyoruz." },
  },
  "organicProcess|حصاد ونقل منفصلان": {
    en: { title: "Separate harvest and transport", text: "Organic products are transported and stored in areas fully separated from conventional products to prevent any cross-contamination." },
    tr: { title: "Ayrı hasat ve nakliye", text: "Organik ürünler, çapraz bulaşmayı önlemek için konvansiyonel ürünlerden tamamen ayrılmış alanlarda taşınır ve depolanır." },
  },
  "organicProcess|تحليل كل دفعة": {
    en: { title: "Every batch analysed", text: "Each batch is lab-tested for pesticide residues and aflatoxin before it is approved for export." },
    tr: { title: "Her parti analiz edilir", text: "Her parti, ihracat onayı öncesinde pestisit kalıntısı ve aflatoksin açısından laboratuvarda test edilir." },
  },
  "organicProcess|توثيق الشحنة": {
    en: { title: "Shipment documentation", text: "Every shipment carries the electronic certificate of inspection and all documents required under EU organic regulations." },
    tr: { title: "Sevkiyat belgeleri", text: "Her sevkiyata elektronik kontrol sertifikası ve AB organik mevzuatının gerektirdiği tüm belgeler eklenir." },
  },

  "organicReasons|تتبع على مستوى الدفعة": {
    en: { title: "Batch-level traceability", text: "A complete field-to-port record for every shipment, so buyers know the farm and the production conditions." },
    tr: { title: "Parti bazında izlenebilirlik", text: "Her sevkiyat için tarladan limana eksiksiz kayıt; alıcı çiftliği ve üretim koşullarını bilir." },
  },
  "organicReasons|امتثال كامل للأنظمة": {
    en: { title: "Full regulatory compliance", text: "Official documents with every shipment under Regulation (EU) 2018/848, with audit records available on request." },
    tr: { title: "Mevzuata tam uyum", text: "(AB) 2018/848 sayılı yönetmeliğe uygun resmi belgeler her sevkiyatla birlikte; denetim kayıtları talep üzerine sunulur." },
  },
  "organicReasons|كميات مرنة": {
    en: { title: "Flexible volumes", text: "From trial batches to full containers, with private-label packing available." },
    tr: { title: "Esnek miktarlar", text: "Deneme partilerinden tam konteynere kadar; alıcı markasıyla paketleme seçeneğiyle." },
  },

  "process|الإنتاج": {
    en: { title: "Production", text: "We work with certified farmers in the most fertile regions and directly oversee soil analysis, seed selection and irrigation." },
    tr: { title: "Üretim", text: "En verimli bölgelerdeki sertifikalı çiftçilerle çalışıyor; toprak analizi, tohum seçimi ve sulamayı doğrudan denetliyoruz." },
  },
  "process|المعالجة": {
    en: { title: "Processing", text: "Modern optical sorting, calibration and cleaning lines, with independent analysis of every batch before approval." },
    tr: { title: "İşleme", text: "Modern optik ayıklama, kalibrasyon ve temizleme hatları; her parti onay öncesi bağımsız olarak analiz edilir." },
  },
  "process|التعبئة والتغليف": {
    en: { title: "Packing", text: "From 25 and 50 kg bags to big bags and retail packs under the buyer's own brand." },
    tr: { title: "Paketleme", text: "25 ve 50 kg çuvallardan big bag'lere ve alıcının kendi markasıyla perakende ambalajlara kadar." },
  },
  "process|التصدير والشحن": {
    en: { title: "Export & shipping", text: "Shipment planning, documentation and customs clearance until the goods reach the buyer's port." },
    tr: { title: "İhracat ve sevkiyat", text: "Mal alıcının limanına ulaşana kadar sevkiyat planlaması, dokümantasyon ve gümrük işlemleri." },
  },

  "quality|اعتماد الموردين": {
    en: { title: "Supplier approval", text: "Every supplier is assessed on origin, production method and analysis history; for organic batches we work only with certified farmers." },
    tr: { title: "Tedarikçi onayı", text: "Her tedarikçi menşe, üretim yöntemi ve analiz geçmişine göre değerlendirilir; organik partilerde yalnızca sertifikalı çiftçilerle çalışırız." },
  },
  "quality|تتبع الدفعات": {
    en: { title: "Batch traceability", text: "A unique LOT number for every shipment, tracing all records back to the field." },
    tr: { title: "Parti izlenebilirliği", text: "Her sevkiyat için tüm kayıtları tarlaya kadar geriye izlemeyi sağlayan benzersiz LOT numarası." },
  },
  "quality|التحليل قبل الشحن": {
    en: { title: "Pre-shipment analysis", text: "Laboratory testing of every batch for moisture, aflatoxin, pesticide residues and foreign matter." },
    tr: { title: "Sevkiyat öncesi analiz", text: "Her partide nem, aflatoksin, pestisit kalıntısı ve yabancı madde için laboratuvar testi." },
  },
  "quality|التحسين المستمر": {
    en: { title: "Continuous improvement", text: "Regular internal audits, management reviews and ongoing team training." },
    tr: { title: "Sürekli iyileştirme", text: "Düzenli iç denetimler, yönetimin gözden geçirmesi ve sürekli ekip eğitimi." },
  },

  "qualityPolicy|الالتزام بالتشريعات": {
    en: { title: "Regulatory compliance", text: "Compliance with local and international food safety legislation and customer requirements." },
    tr: { title: "Mevzuata uyum", text: "Ulusal ve uluslararası gıda güvenliği mevzuatına ve müşteri gerekliliklerine uyum." },
  },
  "qualityPolicy|تقارير شفافة": {
    en: { title: "Transparent reporting", text: "Every batch is analysed before shipment, with transparent reports for the buyer." },
    tr: { title: "Şeffaf raporlama", text: "Her parti sevkiyattan önce analiz edilir ve alıcıya şeffaf raporlar sunulur." },
  },
  "qualityPolicy|التحسين المستمر": {
    en: { title: "Continuous improvement", text: "Continuous improvement of our processes and regular team training." },
    tr: { title: "Sürekli iyileştirme", text: "Süreçlerimizin sürekli iyileştirilmesi ve ekibin düzenli eğitimi." },
  },
  "qualityPolicy|موردون قابلون للتتبع": {
    en: { title: "Traceable suppliers", text: "Suppliers and farmers are selected against clear, traceable criteria." },
    tr: { title: "İzlenebilir tedarikçiler", text: "Tedarikçi ve çiftçiler açık ve izlenebilir kriterlere göre seçilir." },
  },

  "reasons|خبرة تتجاوز ٢٦ عاماً": {
    en: { title: "Over 26 years of experience", text: "Deep knowledge of seasonal price cycles, market dynamics and buyer expectations." },
    tr: { title: "26 yılı aşkın deneyim", text: "Mevsimsel fiyat döngüleri, pazar dinamikleri ve alıcı beklentileri konusunda derin bilgi birikimi." },
  },
  "reasons|شهادات دولية معتمدة": {
    en: { title: "Accredited international certificates", text: "Food safety and organic production systems audited by independent certification bodies." },
    tr: { title: "Akredite uluslararası sertifikalar", text: "Bağımsız sertifikasyon kuruluşlarınca denetlenen gıda güvenliği ve organik üretim sistemleri." },
  },
  "reasons|مرونة وسرعة": {
    en: { title: "Flexibility & speed", text: "From small batches to full containers, we adapt to every buyer's needs." },
    tr: { title: "Esneklik ve hız", text: "Küçük partilerden tam konteynere kadar her alıcının ihtiyacına uyum sağlıyoruz." },
  },
  "reasons|شبكة عالمية في أكثر من ٣٠ دولة": {
    en: { title: "A global network in 30+ countries", text: "Active export relationships and a reliable logistics network across four continents." },
    tr: { title: "30'dan fazla ülkede küresel ağ", text: "Dört kıtada aktif ihracat ilişkileri ve güvenilir lojistik ağı." },
  },

  "regions|الشرق الأوسط": {
    en: { title: "Middle East", text: "Iraq, Syria, Yemen, Saudi Arabia, UAE, Jordan, Palestine" },
    tr: { title: "Orta Doğu", text: "Irak, Suriye, Yemen, Suudi Arabistan, BAE, Ürdün, Filistin" },
  },
  "regions|شمال أفريقيا": {
    en: { title: "North Africa", text: "Egypt, Algeria, Libya, Tunisia, Morocco, Sudan" },
    tr: { title: "Kuzey Afrika", text: "Mısır, Cezayir, Libya, Tunus, Fas, Sudan" },
  },
  "regions|أوروبا": {
    en: { title: "Europe", text: "Germany, Netherlands, Spain, Italy, Belgium, France" },
    tr: { title: "Avrupa", text: "Almanya, Hollanda, İspanya, İtalya, Belçika, Fransa" },
  },
  "regions|آسيا وأخرى": {
    en: { title: "Asia & others", text: "India, Pakistan, Bangladesh, Sri Lanka, Australia" },
    tr: { title: "Asya ve diğerleri", text: "Hindistan, Pakistan, Bangladeş, Sri Lanka, Avustralya" },
  },

  "stats|26+": { en: { text: "Years of industry experience" }, tr: { text: "Yıllık sektör deneyimi" } },
  "stats|30+": { en: { text: "Export countries" }, tr: { text: "İhracat yapılan ülke" } },
  "stats|19+": { en: { text: "Product varieties" }, tr: { text: "Ürün çeşidi" } },
  "stats|100+": { en: { text: "Active customers" }, tr: { text: "Aktif müşteri" } },

  "values|جودة بلا تنازل": {
    en: { title: "Uncompromising quality", text: "We apply the highest quality standards to every shipment and fully comply with international food safety requirements." },
    tr: { title: "Tavizsiz kalite", text: "Her sevkiyatta en yüksek kalite standartlarını uygular, uluslararası gıda güvenliği gerekliliklerine tam olarak uyarız." },
  },
  "values|خبرة عميقة في التجارة": {
    en: { title: "Deep trade expertise", text: "Accumulated knowledge of markets and seasons makes us the first choice for buyers on four continents." },
    tr: { title: "Derin ticari uzmanlık", text: "Pazarlar ve sezonlar hakkındaki birikimimiz bizi dört kıtadaki alıcıların ilk tercihi yapıyor." },
  },
  "values|الشفافية": {
    en: { title: "Transparency", text: "Clear analysis reports and open communication at every stage of the order." },
    tr: { title: "Şeffaflık", text: "Siparişin her aşamasında net analiz raporları ve açık iletişim." },
  },
  "values|شراكات طويلة الأمد": {
    en: { title: "Long-term partnerships", text: "We build lasting relationships with farmers and buyers, founded on trust and commitment." },
    tr: { title: "Uzun vadeli ortaklıklar", text: "Çiftçiler ve alıcılarla güven ve bağlılığa dayalı kalıcı ilişkiler kuruyoruz." },
  },

  "workflow|الاستفسار والتواصل": {
    en: { title: "Inquiry & contact", text: "Share your needs and product specifications, and our team will get in touch." },
    tr: { title: "Talep ve iletişim", text: "İhtiyaçlarınızı ve ürün spesifikasyonlarınızı paylaşın, ekibimiz sizinle iletişime geçsin." },
  },
  "workflow|العينة والتقييم الفني": {
    en: { title: "Sample & technical review", text: "We send a product sample and review the specifications and quality criteria together." },
    tr: { title: "Numune ve teknik değerlendirme", text: "Ürün numunesi gönderir, spesifikasyonları ve kalite kriterlerini birlikte değerlendiririz." },
  },
  "workflow|الاتفاق والعقد": {
    en: { title: "Agreement & contract", text: "We agree on the sales contract, payment and delivery terms together." },
    tr: { title: "Anlaşma ve sözleşme", text: "Satış sözleşmesini, ödeme ve teslim koşullarını karşılıklı olarak belirleriz." },
  },
  "workflow|الإنتاج والتعبئة": {
    en: { title: "Production & packing", text: "The order is prepared to specification and packed as required." },
    tr: { title: "Üretim ve paketleme", text: "Sipariş spesifikasyonlara göre hazırlanır ve istenen şekilde paketlenir." },
  },
  "workflow|الشحن والتسليم": {
    en: { title: "Shipping & delivery", text: "The shipment is loaded with complete documents and tracked until arrival." },
    tr: { title: "Sevkiyat ve teslimat", text: "Sevkiyat eksiksiz belgelerle yüklenir ve varışa kadar takip edilir." },
  },
};

type LegalText = { title: string; updated: string; intro: string; sections: { title: string; body: string[] }[] };
export const LEGAL_I18N: Record<string, Tr<LegalText>> = {
  privacy: {
    en: {
      title: "Privacy Policy",
      updated: "December 2026",
      intro: "We respect the privacy of your data. This policy explains what data we collect through the website and how we use and protect it.",
      sections: [
        { title: "Data we collect", body: ["Your name, email address, phone number, company name and message content when you use the contact form.", "General technical data such as browser type and IP address, for security and statistical purposes."] },
        { title: "How we use data", body: ["To respond to your inquiries and quotation requests.", "To improve the website's content and user experience.", "We do not sell your data or share it with third parties for marketing purposes."] },
        { title: "Cookies", body: ["The website may use cookies that are essential for it to work. You can disable them in your browser settings."] },
        { title: "Data protection", body: ["We apply appropriate technical and organisational measures to protect your data from unauthorised access or loss."] },
        { title: "Your rights", body: ["You may request access to, correction of, or deletion of your data at any time."] },
      ],
    },
    tr: {
      title: "Gizlilik Politikası",
      updated: "Aralık 2026",
      intro: "Verilerinizin gizliliğine saygı duyuyoruz. Bu politika, web sitesi aracılığıyla hangi verileri topladığımızı ve bunları nasıl kullanıp koruduğumuzu açıklar.",
      sections: [
        { title: "Topladığımız veriler", body: ["İletişim formunu kullandığınızda adınız, e-posta adresiniz, telefon numaranız, şirket adınız ve mesaj içeriğiniz.", "Güvenlik ve istatistik amaçlı tarayıcı türü ve IP adresi gibi genel teknik veriler."] },
        { title: "Verileri nasıl kullanıyoruz", body: ["Sorularınızı ve fiyat teklifi taleplerinizi yanıtlamak için.", "Web sitesi içeriğini ve kullanıcı deneyimini geliştirmek için.", "Verilerinizi satmıyor, pazarlama amacıyla üçüncü taraflarla paylaşmıyoruz."] },
        { title: "Çerezler", body: ["Web sitesi, çalışması için gerekli çerezleri kullanabilir. Bunları tarayıcı ayarlarınızdan devre dışı bırakabilirsiniz."] },
        { title: "Verilerin korunması", body: ["Verilerinizi yetkisiz erişime veya kayba karşı korumak için uygun teknik ve idari önlemleri uyguluyoruz."] },
        { title: "Haklarınız", body: ["Verilerinize erişim, düzeltme veya silme talebinde dilediğiniz zaman bulunabilirsiniz."] },
      ],
    },
  },
  terms: {
    en: {
      title: "Terms of Use",
      updated: "December 2026",
      intro: "By using this website you agree to the following terms, so please read them carefully.",
      sections: [
        { title: "Acceptance of terms", body: ["By accessing and using the website, you agree to these terms. If you do not agree, please do not use the website."] },
        { title: "Nature of the content", body: ["Information on the website is for general information purposes; final specifications and prices are set in official offers and contracts."] },
        { title: "Intellectual property", body: ["All text, images and logos on the website are owned by or licensed to the company and may not be copied without written permission."] },
        { title: "Limitation of liability", body: ["We are not liable for any damage arising from the use of, or inability to access, the website."] },
        { title: "Changes to the terms", body: ["We may amend these terms at any time; changes take effect as soon as they are published on this page."] },
      ],
    },
    tr: {
      title: "Kullanım Koşulları",
      updated: "Aralık 2026",
      intro: "Bu web sitesini kullanarak aşağıdaki koşulları kabul etmiş olursunuz; lütfen dikkatlice okuyun.",
      sections: [
        { title: "Koşulların kabulü", body: ["Web sitesine erişerek ve siteyi kullanarak bu koşulları kabul etmiş olursunuz. Kabul etmiyorsanız lütfen siteyi kullanmayın."] },
        { title: "İçeriğin niteliği", body: ["Web sitesindeki bilgiler genel bilgilendirme amaçlıdır; nihai spesifikasyonlar ve fiyatlar resmi teklif ve sözleşmelerde belirlenir."] },
        { title: "Fikri mülkiyet", body: ["Web sitesindeki tüm metin, görsel ve logolar şirkete aittir veya şirkete lisanslanmıştır; yazılı izin olmadan kopyalanamaz."] },
        { title: "Sorumluluğun sınırlandırılması", body: ["Web sitesinin kullanımından veya siteye erişilememesinden doğan zararlardan sorumlu değiliz."] },
        { title: "Koşullarda değişiklik", body: ["Bu koşulları dilediğimiz zaman değiştirebiliriz; değişiklikler bu sayfada yayımlandığı anda yürürlüğe girer."] },
      ],
    },
  },
};

// ---- helpers: build the `i18n` column (list fields serialised as JSON strings) ----
const toI18n = (t: { en: Record<string, unknown>; tr: Record<string, unknown> } | undefined) => {
  if (!t) return "{}";
  const enc = (o: Record<string, unknown>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === "string" ? v : JSON.stringify(v)]));
  return JSON.stringify({ en: enc(t.en), tr: enc(t.tr) });
};

export const i18nFor = {
  category: (slug: string) => toI18n(CATEGORY_I18N[slug]),
  product: (slug: string) => toI18n(PRODUCT_I18N[slug]),
  service: (slug: string) => toI18n(SERVICE_I18N[slug]),
  certificate: (slug: string) => toI18n(CERTIFICATE_I18N[slug]),
  contentItem: (group: string, arTitle: string) => toI18n(CONTENT_I18N[`${group}|${arTitle}`]),
  legalDoc: (slug: string) => toI18n(LEGAL_I18N[slug]),
};
