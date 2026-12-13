/**
 * سجل كل النصوص القابلة للتعديل من لوحة الإدارة.
 * القيمة الافتراضية تُستخدم إذا لم يُحفظ شيء في قاعدة البيانات.
 *
 * - الحقول المترجمة لها قيمة افتراضية لكل لغة {ar, en, tr}، وتُحفظ ترجماتها بمفاتيح `key@en` / `key@tr`.
 * - الحقول المشتركة (صور، روابط، هاتف، بريد…) لها قيمة واحدة لكل اللغات.
 */
import { LOCALES, type Locale } from "@/shared/i18n/config";

export type L = Record<Locale, string>;
const l = (ar: string, en: string, tr: string): L => ({ ar, en, tr });

export type TextFieldType = "text" | "textarea" | "image" | "url";
export type TextField = { key: string; label: L; type?: TextFieldType; default: L | string };
export type TextSection = { slug: string; title: L; fields: TextField[] };

/** Shared fields are the same in every language (one stored value). */
export const isSharedField = (f: TextField) => typeof f.default === "string";
export const localeKey = (key: string, locale: Locale) => (locale === "ar" ? key : `${key}@${locale}`);
export const defaultFor = (f: TextField, locale: Locale) => (typeof f.default === "string" ? f.default : f.default[locale]);

const pic = (k: string, w = 1920, h = 800) => `https://picsum.photos/seed/${k}/${w}/${h}`;

// Reused field labels.
const HERO_TITLE = l("الهيرو — العنوان", "Hero — Title", "Hero — Başlık");
const HERO_DESC = l("الهيرو — الوصف", "Hero — Description", "Hero — Açıklama");
const HERO_IMAGE = l("الهيرو — الصورة", "Hero — Image", "Hero — Görsel");

export const TEXT_SECTIONS: TextSection[] = [
  {
    slug: "general", title: l("معلومات الشركة", "Company information", "Şirket bilgileri"),
    fields: [
      { key: "site.name", label: l("اسم الشركة", "Company name", "Şirket adı"), default: l("ثمار قادر", "Thimar Qadir", "Thimar Qadir") },
      { key: "site.nameLatin", label: l("الاسم باللاتينية (الشعار)", "Latin name (logo)", "Latin harfli ad (logo)"), default: "THIMAR QADIR" },
      { key: "site.tagline", label: l("الشعار النصي", "Tagline", "Slogan"), default: l("الزراعة · الغذاء · المستقبل", "Agriculture · Food · Future", "Tarım · Gıda · Gelecek") },
      {
        key: "site.description", label: l("وصف مختصر (الفوتر وSEO)", "Short description (footer & SEO)", "Kısa açıklama (alt bilgi ve SEO)"), type: "textarea",
        default: l(
          "شركة سعودية للتجارة والاستيراد من الرياض، نورّد ونصدّر أجود أنواع البقوليات والحبوب بكميات تجارية، مع النقل والتخزين والشحن الدولي.",
          "A Saudi trade and import company based in Riyadh, supplying and exporting top-quality pulses and grains in commercial quantities, with transport, storage and international shipping.",
          "Riyad merkezli bir Suudi ticaret ve ithalat şirketiyiz; en kaliteli bakliyat ve hububatı ticari miktarlarda tedarik ve ihraç ediyor, nakliye, depolama ve uluslararası sevkiyat sağlıyoruz.",
        ),
      },
      { key: "site.legalName", label: l("الاسم التجاري الرسمي", "Registered trade name", "Resmi ticari unvan"), default: l("شركة ثمار قادر للتجارة والاستيراد", "Thimar Qadir Company for Trade and Import", "Thimar Qadir Ticaret ve İthalat Şirketi") },
      { key: "site.foundedAt", label: l("سنة التأسيس", "Founded", "Kuruluş tarihi"), default: l("مارس ٢٠١٧", "March 2017", "Mart 2017") },
      {
        key: "site.activityScope", label: l("نطاق النشاط", "Scope of activity", "Faaliyet alanı"), type: "textarea",
        default: l(
          "تجارة واستيراد وتصدير البقوليات والحبوب بكميات تجارية، ونقلها وتخزينها، والشحن الدولي.",
          "Trade, import and export of pulses and grains in commercial quantities, plus their transport, storage and international shipping.",
          "Bakliyat ve hububatın ticari miktarlarda ticareti, ithalatı ve ihracatı; nakliyesi, depolanması ve uluslararası sevkiyatı.",
        ),
      },
      { key: "contact.phone", label: l("الهاتف", "Phone", "Telefon"), default: "+966 50 711 5080" },
      { key: "contact.phone2", label: l("هاتف إضافي (اتركه فارغاً لإخفائه)", "Second phone (leave empty to hide)", "İkinci telefon (gizlemek için boş bırakın)"), default: "+966 56 981 3240" },
      { key: "contact.whatsapp", label: l("رقم واتساب (اتركه فارغاً لإخفائه)", "WhatsApp number (leave empty to hide)", "WhatsApp numarası (gizlemek için boş bırakın)"), default: "+966 50 711 5080" },
      { key: "contact.email", label: l("البريد الإلكتروني", "Email", "E-posta"), default: "qader.sa.company@gmail.com" },
      {
        key: "contact.address", label: l("العنوان", "Address", "Adres"), type: "textarea",
        default: l("حي الغنامية، مجمع الجوهرة الحديث، مبنى 2، الرياض، المملكة العربية السعودية", "Al Ghannamiyah District, Al Jawhara Modern Complex, Building 2, Riyadh, Kingdom of Saudi Arabia", "Al Ghannamiyah Mahallesi, Al Jawhara Modern Kompleksi, Bina 2, Riyad, Suudi Arabistan Krallığı"),
      },
      { key: "contact.hours", label: l("ساعات العمل", "Working hours", "Çalışma saatleri"), default: l("الاثنين – الجمعة: 08:30 – 18:00", "Monday – Friday: 08:30 – 18:00", "Pazartesi – Cuma: 08:30 – 18:00") },
      { key: "site.catalogUrl", label: l("رابط الكتالوج (PDF)", "Catalogue link (PDF)", "Katalog bağlantısı (PDF)"), type: "url", default: "#" },
      { key: "social.facebook", label: l("فيسبوك", "Facebook", "Facebook"), type: "url", default: "https://facebook.com" },
      { key: "social.instagram", label: l("إنستغرام", "Instagram", "Instagram"), type: "url", default: "https://instagram.com" },
      { key: "social.linkedin", label: l("لينكدإن", "LinkedIn", "LinkedIn"), type: "url", default: "https://linkedin.com" },
    ],
  },
  {
    slug: "home", title: l("الصفحة الرئيسية", "Home page", "Ana sayfa"),
    fields: [
      { key: "home.hero.label", label: l("الهيرو — العنوان الصغير", "Hero — Eyebrow", "Hero — Üst başlık"), default: l("شريك عالمي لتوريد البقوليات والحبوب", "Your global partner for pulses & grains", "Bakliyat ve hububatta küresel tedarik ortağınız") },
      { key: "home.hero.title", label: l("الهيرو — العنوان الرئيسي", "Hero — Main title", "Hero — Ana başlık"), default: l("نوصل خيرات الأرض إلى موائد العالم", "Bringing the earth's harvest to tables worldwide", "Toprağın bereketini dünya sofralarına taşıyoruz") },
      {
        key: "home.hero.description", label: HERO_DESC, type: "textarea",
        default: l(
          "بخبرة تتجاوز ٢٦ عاماً وشبكة توريد واسعة، نحن شريكك الموثوق في أكثر من ٣٠ دولة للعدس والبقوليات والبرغل والأرز والحبوب والبذور.",
          "With over 26 years of experience and a wide supply network, we are your trusted partner in more than 30 countries for lentils, pulses, bulgur, rice, grains and seeds.",
          "26 yılı aşkın deneyimimiz ve geniş tedarik ağımızla mercimek, bakliyat, bulgur, pirinç, hububat ve tohumda 30'dan fazla ülkede güvenilir ortağınızız.",
        ),
      },
      { key: "home.hero.image", label: HERO_IMAGE, type: "image", default: pic("hero-grains", 1920, 1200) },
      { key: "home.core.label", label: l("المنتجات الأساسية — العنوان الصغير", "Core products — Eyebrow", "Temel ürünler — Üst başlık"), default: l("محفظة المنتجات الأساسية", "Core product portfolio", "Temel ürün portföyü") },
      { key: "home.core.title", label: l("المنتجات الأساسية — العنوان", "Core products — Title", "Temel ürünler — Başlık"), default: l("نزرع. نعالج. نُصدِّر.", "We grow. We process. We export.", "Yetiştiriyoruz. İşliyoruz. İhraç ediyoruz.") },
      {
        key: "home.core.description", label: l("المنتجات الأساسية — الوصف", "Core products — Description", "Temel ürünler — Açıklama"), type: "textarea",
        default: l(
          "في هذه المنتجات نتحكم بكل خطوة: من اختيار البذور حتى الشحن. التكامل الرأسي هو ما يضمن لنا الجودة والسعر المنافس وسرعة التسليم.",
          "For these products we control every step, from seed selection to shipment. Vertical integration is what guarantees quality, competitive pricing and fast delivery.",
          "Bu ürünlerde tohum seçiminden sevkiyata kadar her adımı biz yönetiyoruz. Dikey entegrasyon; kaliteyi, rekabetçi fiyatı ve hızlı teslimatı garanti eder.",
        ),
      },
      { key: "home.cert.title", label: l("الشهادات — العنوان", "Certificates — Title", "Sertifikalar — Başlık"), default: l("شهاداتنا تتحدث عنا", "Our certificates speak for us", "Sertifikalarımız bizi anlatır") },
      {
        key: "home.cert.description", label: l("الشهادات — الوصف", "Certificates — Description", "Sertifikalar — Açıklama"), type: "textarea",
        default: l(
          "يمكنك تنزيل نسخ PDF من شهاداتنا والتحقق من صلاحيتها عبر رابط التحقق الرسمي.",
          "Download PDF copies of our certificates and check their validity through the official verification link.",
          "Sertifikalarımızın PDF kopyalarını indirebilir, geçerliliklerini resmi doğrulama bağlantısından kontrol edebilirsiniz.",
        ),
      },
      { key: "home.process.title", label: l("المراحل — العنوان", "Process — Title", "Süreç — Başlık"), default: l("نزرع ونعالج ونصدّر", "We grow, process and export", "Yetiştiriyor, işliyor, ihraç ediyoruz") },
      {
        key: "home.services.description", label: l("الخدمات — الوصف", "Services — Description", "Hizmetler — Açıklama"), type: "textarea",
        default: l(
          "من التصدير إلى رقابة الجودة، ومن الشحن إلى التوريد المخصص — خدمة متكاملة تحت سقف واحد.",
          "From export to quality control, from shipping to custom sourcing — an end-to-end service under one roof.",
          "İhracattan kalite kontrole, lojistikten özel tedarike kadar — tek çatı altında uçtan uca hizmet.",
        ),
      },
      {
        key: "home.why.description", label: l("لماذا نحن — الوصف", "Why us — Description", "Neden biz — Açıklama"), type: "textarea",
        default: l(
          "بخبرة تمتد لأكثر من ٢٦ عاماً وبنية مؤسسية راسخة، نحن شريكك الموثوق في تصدير البقوليات.",
          "With more than 26 years of experience and a solid corporate structure, we are your trusted partner in pulse exports.",
          "26 yılı aşkın deneyimimiz ve köklü kurumsal yapımızla bakliyat ihracatında güvenilir ortağınızız.",
        ),
      },
      { key: "home.markets.title", label: l("الأسواق — العنوان", "Markets — Title", "Pazarlar — Başlık"), default: l("الوصول إلى الأسواق العالمية", "Reaching global markets", "Küresel pazarlara erişim") },
      {
        key: "home.markets.description", label: l("الأسواق — الوصف", "Markets — Description", "Pazarlar — Açıklama"), type: "textarea",
        default: l(
          "علاقات تصدير نشطة في أكثر من ٣٠ دولة وشبكة لوجستية موثوقة تحمل منتجاتنا إلى موائد العالم.",
          "Active export relationships in more than 30 countries and a reliable logistics network that carries our products to tables around the world.",
          "30'dan fazla ülkede aktif ihracat ilişkileri ve ürünlerimizi dünya sofralarına ulaştıran güvenilir bir lojistik ağı.",
        ),
      },
      { key: "cta.title", label: l("قسم الدعوة — العنوان", "Call to action — Title", "Eylem çağrısı — Başlık"), default: l("شريكك الموثوق في توريد البقوليات عالمياً", "Your trusted partner in global pulse supply", "Küresel bakliyat tedarikinde güvenilir ortağınız") },
      {
        key: "cta.description", label: l("قسم الدعوة — الوصف", "Call to action — Description", "Eylem çağrısı — Açıklama"), type: "textarea",
        default: l(
          "تواصل معنا لبناء تعاون طويل الأمد في العدس والبقوليات والبرغل والأرز والحبوب والبذور.",
          "Get in touch to build a long-term partnership in lentils, pulses, bulgur, rice, grains and seeds.",
          "Mercimek, bakliyat, bulgur, pirinç, hububat ve tohumda uzun vadeli bir iş birliği için bize ulaşın.",
        ),
      },
      { key: "cta.image", label: l("قسم الدعوة — الصورة", "Call to action — Image", "Eylem çağrısı — Görsel"), type: "image", default: pic("cta-field", 1920, 900) },
    ],
  },
  {
    slug: "about", title: l("من نحن", "About us", "Hakkımızda"),
    fields: [
      { key: "about.hero.title", label: HERO_TITLE, default: l("من نحن", "About Us", "Hakkımızda") },
      {
        key: "about.hero.description", label: HERO_DESC, type: "textarea",
        default: l(
          "خبرة تتجاوز ٢٦ عاماً، شبكة مشترين عالمية، وتوريد يمكن الاعتماد عليه.",
          "Over 26 years of experience, a global buyer network and supply you can rely on.",
          "26 yılı aşkın deneyim, küresel alıcı ağı ve güvenebileceğiniz tedarik.",
        ),
      },
      { key: "about.hero.image", label: HERO_IMAGE, type: "image", default: pic("about-hero", 1920, 700) },
      {
        key: "about.intro.title", label: l("المقدمة — العنوان", "Intro — Title", "Giriş — Başlık"),
        default: l("هدفنا أن نصبح اسماً رائداً عالمياً في تجارة البقوليات", "Our goal is to become a leading global name in the pulse trade", "Hedefimiz bakliyat ticaretinde dünyanın önde gelen markalarından biri olmak"),
      },
      {
        key: "about.intro.p1", label: l("المقدمة — الفقرة الأولى", "Intro — First paragraph", "Giriş — Birinci paragraf"), type: "textarea",
        default: l(
          "فريق متحمس يعمل بهدف واحد. بخبرة تتجاوز ٢٦ عاماً، نركّز على تصدير جميع أنواع البقوليات والحبوب، لنكون شريك توريد يُعتمد عليه للمشترين حول العالم.",
          "A passionate team working towards one goal. With more than 26 years of experience, we focus on exporting all kinds of pulses and grains, serving as a dependable supply partner for buyers around the world.",
          "Tek bir hedef için çalışan tutkulu bir ekip. 26 yılı aşkın deneyimimizle her tür bakliyat ve hububatın ihracatına odaklanıyor, dünyanın dört bir yanındaki alıcılar için güvenilir bir tedarik ortağı oluyoruz.",
        ),
      },
      {
        key: "about.intro.p2", label: l("المقدمة — الفقرة الثانية", "Intro — Second paragraph", "Giriş — İkinci paragraf"), type: "textarea",
        default: l(
          "نقدم خدمة متكاملة للاستيراد والتصدير من مصادر متعددة، وتضمن منظومتنا في اللوجستيات والتوثيق ورقابة الجودة سلاسة كل مرحلة من مراحل سلسلة التوريد.",
          "We offer an integrated import and export service from multiple origins, and our logistics, documentation and quality control systems keep every stage of the supply chain running smoothly.",
          "Birçok menşeden entegre ithalat ve ihracat hizmeti sunuyoruz; lojistik, dokümantasyon ve kalite kontrol sistemlerimiz tedarik zincirinin her aşamasının sorunsuz ilerlemesini sağlar.",
        ),
      },
      { key: "about.intro.image", label: l("المقدمة — الصورة", "Intro — Image", "Giriş — Görsel"), type: "image", default: pic("about-field", 900, 1100) },
      {
        key: "about.history.description", label: l("التاريخ — الوصف", "History — Description", "Tarihçe — Açıklama"), type: "textarea",
        default: l(
          "بدأنا بتجارة محلية صغيرة، واليوم نصدّر ١٩ صنفاً إلى أكثر من ٣٠ دولة بفضل شبكة توريد بنيناها خطوة بخطوة.",
          "We started as a small local trader; today we export 19 products to more than 30 countries thanks to a supply network built step by step.",
          "Küçük bir yerel ticaretle başladık; bugün adım adım kurduğumuz tedarik ağı sayesinde 19 ürünü 30'dan fazla ülkeye ihraç ediyoruz.",
        ),
      },
      {
        key: "about.mission", label: l("رسالتنا", "Our mission", "Misyonumuz"), type: "textarea",
        default: l(
          "توريد منتجات زراعية آمنة وعالية الجودة بأسعار عادلة، مع بناء شراكات طويلة الأمد مبنية على الشفافية والالتزام.",
          "To supply safe, high-quality agricultural products at fair prices while building long-term partnerships founded on transparency and commitment.",
          "Güvenli ve yüksek kaliteli tarım ürünlerini adil fiyatlarla tedarik etmek; şeffaflık ve bağlılık üzerine kurulu uzun vadeli ortaklıklar oluşturmak.",
        ),
      },
      {
        key: "about.vision", label: l("رؤيتنا", "Our vision", "Vizyonumuz"), type: "textarea",
        default: l(
          "أن نكون من أبرز الأسماء عالمياً في تجارة البقوليات والحبوب، وأن نكون الخيار الأول للمشترين الباحثين عن الموثوقية.",
          "To be one of the most prominent global names in the pulse and grain trade, and the first choice for buyers who value reliability.",
          "Bakliyat ve hububat ticaretinde dünyanın öne çıkan isimlerinden biri olmak ve güvenilirlik arayan alıcıların ilk tercihi olmak.",
        ),
      },
    ],
  },
  {
    slug: "products", title: l("صفحة المنتجات", "Products page", "Ürünler sayfası"),
    fields: [
      { key: "products.hero.title", label: HERO_TITLE, default: l("محفظة منتجاتنا", "Our Product Portfolio", "Ürün Portföyümüz") },
      {
        key: "products.hero.description", label: HERO_DESC, type: "textarea",
        default: l(
          "من البقوليات والحبوب إلى البهارات والأعشاب والصموغ الطبيعية — نفس المحفظة الموجودة في كتالوجنا الإلكتروني.",
          "From pulses and grains to spices, herbs and natural resins — the same portfolio you will find in our e-catalogue.",
          "Bakliyat ve hububattan baharat, kurutulmuş ot ve doğal reçinelere — e-kataloğumuzdaki portföyün aynısı.",
        ),
      },
      { key: "products.hero.image", label: HERO_IMAGE, type: "image", default: pic("products-hero", 1920, 700) },
    ],
  },
  {
    slug: "organic", title: l("المنتجات العضوية", "Organic products", "Organik ürünler"),
    fields: [
      { key: "organic.hero.title", label: HERO_TITLE, default: l("منتجاتنا العضوية", "Our Organic Products", "Organik Ürünlerimiz") },
      {
        key: "organic.hero.description", label: HERO_DESC, type: "textarea",
        default: l(
          "بقوليات وحبوب منتجة وفق ممارسات الزراعة العضوية المعتمدة والمتوافقة مع المعايير الدولية.",
          "Pulses and grains produced under certified organic farming practices that meet international standards.",
          "Uluslararası standartlara uygun, sertifikalı organik tarım uygulamalarıyla üretilen bakliyat ve hububat.",
        ),
      },
      { key: "organic.hero.image", label: HERO_IMAGE, type: "image", default: pic("organic-hero", 1920, 700) },
      { key: "organic.philosophy.title", label: l("الفلسفة — العنوان", "Philosophy — Title", "Felsefe — Başlık"), default: l("نحترم التربة لتثق بما على مائدتك", "We respect the soil so you can trust what's on your table", "Sofranıza güvenebilmeniz için toprağa saygı duyuyoruz") },
      {
        key: "organic.philosophy.text", label: l("الفلسفة — النص", "Philosophy — Text", "Felsefe — Metin"), type: "textarea",
        default: l(
          "الزراعة العضوية عندنا ليست شهادة على الجدار فقط، بل التزام تجاه التربة والمزارع والمستهلك. نعتمد على الدورات الطبيعية دون أسمدة كيميائية أو مبيدات صناعية، لنقدم للمشترين حول العالم مصدراً عضوياً يمكن الاعتماد عليه.",
          "For us, organic farming is not just a certificate on the wall but a commitment to the soil, the farmer and the consumer. We rely on natural cycles without chemical fertilisers or synthetic pesticides, giving buyers worldwide an organic source they can depend on.",
          "Bizim için organik tarım duvardaki bir sertifikadan ibaret değil; toprağa, çiftçiye ve tüketiciye karşı bir taahhüttür. Kimyasal gübre ve sentetik pestisit kullanmadan doğal döngülere dayanıyor, dünyanın dört bir yanındaki alıcılara güvenilir bir organik kaynak sunuyoruz.",
        ),
      },
      { key: "organic.philosophy.image", label: l("الفلسفة — الصورة", "Philosophy — Image", "Felsefe — Görsel"), type: "image", default: pic("organic-field", 1000, 750) },
      {
        key: "organic.cert.text", label: l("الشهادة — النص", "Certificate — Text", "Sertifika — Metin"), type: "textarea",
        default: l(
          "تخضع جميع منتجاتنا العضوية للتدقيق والاعتماد وفق لائحة الإنتاج العضوي الأوروبية (EU) 2018/848 من قِبل جهة اعتماد مستقلة، ويمكن التحقق من الشهادة إلكترونياً عبر نظام EU TRACES NT.",
          "All our organic products are audited and certified under EU Organic Regulation (EU) 2018/848 by an independent certification body, and the certificate can be verified online through EU TRACES NT.",
          "Tüm organik ürünlerimiz, bağımsız bir sertifikasyon kuruluşu tarafından (AB) 2018/848 sayılı AB Organik Üretim Yönetmeliği kapsamında denetlenir ve sertifikalandırılır; sertifika EU TRACES NT üzerinden çevrim içi doğrulanabilir.",
        ),
      },
    ],
  },
  {
    slug: "services", title: l("صفحة الخدمات", "Services page", "Hizmetler sayfası"),
    fields: [
      { key: "services.hero.title", label: HERO_TITLE, default: l("خدماتنا", "Our Services", "Hizmetlerimiz") },
      {
        key: "services.hero.description", label: HERO_DESC, type: "textarea",
        default: l("معك في كل خطوة، من الحقل حتى الموائد حول العالم.", "With you every step of the way, from the field to tables around the world.", "Tarladan dünya sofralarına kadar her adımda yanınızdayız."),
      },
      { key: "services.hero.image", label: HERO_IMAGE, type: "image", default: pic("services-hero", 1920, 700) },
      { key: "services.intro.title", label: l("المقدمة — العنوان", "Intro — Title", "Giriş — Başlık"), default: l("حلول توريد متكاملة من البداية للنهاية", "End-to-end supply solutions", "Baştan sona entegre tedarik çözümleri") },
      {
        key: "services.intro.description", label: l("المقدمة — الوصف", "Intro — Description", "Giriş — Açıklama"), type: "textarea",
        default: l(
          "من مستندات التصدير إلى رقابة الجودة، ومن الشحن إلى التوريد المخصص — فريق تصدير متمرس وعمليات جودة معتمدة في خدمتك.",
          "From export documents to quality control, from shipping to custom sourcing — an experienced export team and certified quality processes at your service.",
          "İhracat belgelerinden kalite kontrole, lojistikten özel tedarike kadar — deneyimli ihracat ekibimiz ve sertifikalı kalite süreçlerimiz hizmetinizde.",
        ),
      },
    ],
  },
  {
    slug: "certificates", title: l("صفحة الشهادات", "Certificates page", "Sertifikalar sayfası"),
    fields: [
      { key: "certs.hero.title", label: HERO_TITLE, default: l("شهاداتنا", "Our Certificates", "Sertifikalarımız") },
      {
        key: "certs.hero.description", label: HERO_DESC, type: "textarea",
        default: l(
          "التزامنا بالجودة وسلامة الغذاء موثّق بشهادات تخضع لتدقيق جهات اعتماد مستقلة.",
          "Our commitment to quality and food safety is documented by certificates audited by independent certification bodies.",
          "Kaliteye ve gıda güvenliğine olan bağlılığımız, bağımsız sertifikasyon kuruluşlarınca denetlenen sertifikalarla belgelenmiştir.",
        ),
      },
      { key: "certs.hero.image", label: HERO_IMAGE, type: "image", default: pic("certs-hero", 1920, 700) },
      {
        key: "certs.intro.description", label: l("المقدمة — النص", "Intro — Text", "Giriş — Metin"), type: "textarea",
        default: l(
          "في تجارة الغذاء تُبنى الثقة على الوثائق لا على الوعود. لذلك نفتح سلسلة الإنتاج والمعالجة والتخزين والتصدير بالكامل أمام تدقيق جهات معتمدة دولياً، ويمكنك تحميل جميع الشهادات أدناه والتحقق منها.",
          "In the food trade, trust is built on documents, not promises. That is why we open our entire production, processing, storage and export chain to audits by internationally accredited bodies — you can download and verify every certificate below.",
          "Gıda ticaretinde güven vaatlerle değil belgelerle kurulur. Bu yüzden üretim, işleme, depolama ve ihracat zincirimizin tamamını uluslararası akredite kuruluşların denetimine açıyoruz; tüm sertifikaları aşağıdan indirip doğrulayabilirsiniz.",
        ),
      },
    ],
  },
  {
    slug: "contact", title: l("صفحة التواصل", "Contact page", "İletişim sayfası"),
    fields: [
      { key: "contact.hero.title", label: HERO_TITLE, default: l("تواصل معنا", "Contact Us", "Bize Ulaşın") },
      {
        key: "contact.hero.description", label: HERO_DESC, type: "textarea",
        default: l(
          "تواصل مع فريقنا للاستفسار عن المنتجات أو المواصفات الفنية أو فرص الشراكة.",
          "Contact our team about products, technical specifications or partnership opportunities.",
          "Ürünler, teknik özellikler veya iş birliği fırsatları hakkında ekibimizle iletişime geçin.",
        ),
      },
      { key: "contact.hero.image", label: HERO_IMAGE, type: "image", default: pic("contact-hero", 1920, 700) },
      {
        key: "contact.success", label: l("رسالة نجاح الإرسال", "Success message", "Gönderim başarı mesajı"),
        default: l(
          "تم استلام رسالتك، سنتواصل معك خلال يوم عمل واحد.",
          "Your message has been received. We will get back to you within one business day.",
          "Mesajınız alındı. Bir iş günü içinde size dönüş yapacağız.",
        ),
      },
    ],
  },
];

export const TEXT_FIELDS: TextField[] = TEXT_SECTIONS.flatMap((s) => s.fields);

/** Default values per language (shared fields repeat the same value). */
export const TEXT_DEFAULTS = Object.fromEntries(
  LOCALES.map((loc) => [loc, Object.fromEntries(TEXT_FIELDS.map((f) => [f.key, defaultFor(f, loc)]))]),
) as Record<Locale, Record<string, string>>;

/** مجموعات القوائم (ContentItem) وتسمية حقولها في لوحة الإدارة */
export type ContentGroup = {
  slug: string;
  title: L;
  usedIn: L;
  fields: { title: L; text?: L; extra?: L; icon?: boolean };
};

const TITLE = l("العنوان", "Title", "Başlık");
const TEXT = l("النص", "Text", "Metin");

export const CONTENT_GROUPS: ContentGroup[] = [
  { slug: "stats", title: l("الإحصائيات", "Statistics", "İstatistikler"), usedIn: l("الرئيسية · من نحن", "Home · About", "Ana sayfa · Hakkımızda"), fields: { title: l("الرقم (مثال: 26+)", "Number (e.g. 26+)", "Sayı (ör. 26+)"), text: l("الوصف", "Description", "Açıklama") } },
  { slug: "process", title: l("مراحل العمل", "Process steps", "Süreç adımları"), usedIn: l("الرئيسية · من نحن", "Home · About", "Ana sayfa · Hakkımızda"), fields: { title: TITLE, text: TEXT } },
  { slug: "reasons", title: l("لماذا نحن", "Why us", "Neden biz"), usedIn: l("الرئيسية", "Home", "Ana sayfa"), fields: { title: TITLE, text: TEXT, icon: true } },
  { slug: "regions", title: l("الأسواق والمناطق", "Markets & regions", "Pazarlar ve bölgeler"), usedIn: l("الرئيسية", "Home", "Ana sayfa"), fields: { title: l("المنطقة", "Region", "Bölge"), extra: l("عدد الدول", "Number of countries", "Ülke sayısı"), text: l("الدول (مفصولة بفاصلة)", "Countries (comma-separated)", "Ülkeler (virgülle ayrılmış)") } },
  { slug: "values", title: l("قيمنا", "Our values", "Değerlerimiz"), usedIn: l("من نحن", "About", "Hakkımızda"), fields: { title: TITLE, text: TEXT } },
  { slug: "history", title: l("تاريخنا", "Our history", "Tarihçemiz"), usedIn: l("من نحن", "About", "Hakkımızda"), fields: { title: l("السنة", "Year", "Yıl"), text: l("الحدث", "Event", "Olay") } },
  { slug: "incoterms", title: l("شروط التسليم", "Delivery terms", "Teslim şekilleri"), usedIn: l("الخدمات", "Services", "Hizmetler"), fields: { title: l("الرمز (FOB...)", "Code (FOB...)", "Kod (FOB...)"), extra: l("الاسم الكامل", "Full name", "Tam adı"), text: l("الشرح", "Explanation", "Açıklama") } },
  { slug: "workflow", title: l("خطوات العمل مع العميل", "Customer workflow", "Müşteriyle çalışma adımları"), usedIn: l("الخدمات", "Services", "Hizmetler"), fields: { title: TITLE, text: TEXT } },
  { slug: "quality", title: l("نظام ضمان الجودة", "Quality assurance system", "Kalite güvence sistemi"), usedIn: l("الشهادات", "Certificates", "Sertifikalar"), fields: { title: TITLE, text: TEXT } },
  { slug: "organicProcess", title: l("العملية العضوية", "Organic process", "Organik süreç"), usedIn: l("المنتجات العضوية", "Organic products", "Organik ürünler"), fields: { title: TITLE, text: TEXT } },
  { slug: "organicReasons", title: l("مزايا العضوي", "Organic advantages", "Organik avantajlar"), usedIn: l("المنتجات العضوية", "Organic products", "Organik ürünler"), fields: { title: TITLE, text: TEXT } },
];

export const getContentGroup = (slug: string) => CONTENT_GROUPS.find((g) => g.slug === slug);
