// Thimar Qadir's own products (photos in /public/products), with three new categories.
// Adds only what is missing (matched by slug); never overwrites edits made in the admin panel.
import type { PrismaClient } from "@prisma/client";

type T = { name: string; summary: string; highlight: string; specs: [string, string][] };
type Item = { slug: string; cat: string; image: string; ar: T; en: T; tr: T; packaging?: [string, string, string] };

const MOQ = ["كميات تجارية · الحد الأدنى حسب المنتج والوجهة", "Commercial quantities · minimum depends on product and destination", "Ticari miktarlar · asgari miktar ürüne ve varış yerine göre değişir"] as const;
const PACK = ["أكياس PP أو خيش من ٢٥ إلى ٥٠ كغ · تعبئة حسب طلب المشتري", "25–50 kg PP or jute bags · packing to the buyer's request", "25–50 kg PP veya jüt çuval · alıcı talebine göre paketleme"] as const;

const CATEGORIES: [slug: string, ar: string, en: string, tr: string][] = [
  ["spices", "البهارات والتوابل", "Spices", "Baharatlar"],
  ["herbs", "الأعشاب المجففة", "Dried herbs", "Kurutulmuş otlar"],
  ["resins", "الصموغ الطبيعية", "Natural gums & resins", "Doğal reçineler"],
];

const form = (ar: string, en: string, tr: string) => ({ ar: ["الشكل", ar], en: ["Form", en], tr: ["Form", tr] }) as const;
const use = (ar: string, en: string, tr: string) => ({ ar: ["الاستخدام", ar], en: ["Uses", en], tr: ["Kullanım", tr] }) as const;
type Spec3 = { ar: readonly [string, string]; en: readonly [string, string]; tr: readonly [string, string] };

function item(slug: string, cat: string, image: string, names: [string, string, string], summaries: [string, string, string], highlights: [string, string, string], specs: Spec3[], packaging?: [string, string, string]): Item {
  const t = (i: 0 | 1 | 2, l: "ar" | "en" | "tr"): T => ({ name: names[i], summary: summaries[i], highlight: highlights[i], specs: specs.map((s) => [...s[l]] as [string, string]) });
  return { slug, cat, image, ar: t(0, "ar"), en: t(1, "en"), tr: t(2, "tr"), packaging };
}

const P = (s: string) => `/products/${s}.webp`;

const ITEMS: Item[] = [
  // Spices
  item("turmeric", "spices", P("turmeric"), ["كركم (أصابع)", "Turmeric fingers", "Zerdeçal (parmak)"],
    ["أصابع كركم مجففة بلون أصفر برتقالي، للطحن وصناعة البهارات والألوان الطبيعية.", "Dried turmeric fingers with a deep yellow-orange colour, for grinding, spice blends and natural colouring.", "Koyu sarı-turuncu renkli kurutulmuş zerdeçal parmakları; öğütme, baharat karışımları ve doğal renklendirme için."],
    ["أصابع كاملة مجففة", "Whole dried fingers", "Bütün kurutulmuş parmaklar"],
    [form("أصابع مجففة كاملة", "Whole dried fingers", "Bütün kurutulmuş parmak"), use("الطحن · البهارات · الألوان الطبيعية", "Grinding · spice blends · natural colouring", "Öğütme · baharat · doğal renklendirici")]),
  item("dried-ginger", "spices", P("dried-ginger"), ["زنجبيل مجفف", "Dried ginger", "Kurutulmuş zencefil"],
    ["جذور زنجبيل مجففة كاملة، للطحن والمشروبات وخلطات البهارات.", "Whole dried ginger roots for grinding, beverages and spice blends.", "Öğütme, içecekler ve baharat karışımları için bütün kurutulmuş zencefil kökleri."],
    ["جذور كاملة مجففة", "Whole dried roots", "Bütün kurutulmuş kökler"],
    [form("جذور مجففة كاملة", "Whole dried roots", "Bütün kurutulmuş kök"), use("الطحن · المشروبات · البهارات", "Grinding · beverages · spices", "Öğütme · içecekler · baharat")]),
  item("fresh-ginger", "spices", P("fresh-ginger"), ["زنجبيل طازج", "Fresh ginger", "Taze zencefil"],
    ["جذور زنجبيل طازجة بنكهة حارة ورائحة قوية، تُشحن حسب الموسم.", "Fresh ginger roots with a pungent flavour and strong aroma, shipped in season.", "Keskin aromalı taze zencefil kökleri; sezonunda sevk edilir."],
    ["طازج حسب الموسم", "Fresh, in season", "Sezonunda taze"],
    [form("جذور طازجة", "Fresh roots", "Taze kök")]),
  item("korarima", "spices", P("korarima"), ["هيل حبشي (كوراريما)", "Korarima (Ethiopian cardamom)", "Korarima (Etiyopya kakulesi)"],
    ["قرون الهيل الحبشي المجففة، توابل عطرية تُستخدم في القهوة وخلطات البهارات والأطباق التقليدية.", "Dried korarima pods, an aromatic spice used in coffee, spice blends and traditional dishes.", "Kurutulmuş korarima kapsülleri; kahvede, baharat karışımlarında ve geleneksel yemeklerde kullanılan aromatik bir baharat."],
    ["قرون كاملة مجففة", "Whole dried pods", "Bütün kurutulmuş kapsüller"],
    [form("قرون مجففة كاملة", "Whole dried pods", "Bütün kurutulmuş kapsül"), use("القهوة · البهارات · الطبخ", "Coffee · spice blends · cooking", "Kahve · baharat · yemek")]),
  item("dried-red-chili", "spices", P("dried-red-chili"), ["فلفل أحمر مجفف", "Dried red chili", "Kurutulmuş kırmızı biber"],
    ["فلفل أحمر حار مجفف كامل بلون أحمر قوي، للطحن وصناعة الصلصات الحارة والبهارات.", "Whole dried hot red chilies with a strong red colour, for grinding, hot sauces and spice blends.", "Canlı kırmızı renkli bütün kurutulmuş acı biber; öğütme, acı sos ve baharat karışımları için."],
    ["لون أحمر قوي", "Deep red colour", "Canlı kırmızı renk"],
    [form("ثمار مجففة كاملة", "Whole dried pods", "Bütün kurutulmuş biber"), use("الطحن · الصلصات · البهارات", "Grinding · sauces · spice blends", "Öğütme · sos · baharat")]),
  item("long-pepper", "spices", P("long-pepper"), ["دار فلفل (الفلفل الطويل)", "Long pepper", "Uzun biber (Tarçın biberi)"],
    ["سنابل الفلفل الطويل المجففة، توابل حارة عطرية تُستخدم في البهارات والطب الشعبي.", "Dried long pepper spikes, a hot and aromatic spice used in spice blends and traditional remedies.", "Kurutulmuş uzun biber başakları; baharat karışımlarında ve geleneksel tedavide kullanılan acı ve aromatik bir baharat."],
    ["سنابل كاملة مجففة", "Whole dried spikes", "Bütün kurutulmuş başaklar"],
    [form("سنابل مجففة كاملة", "Whole dried spikes", "Bütün kurutulmuş başak")]),
  item("black-pepper", "spices", "", ["فلفل أسود", "Black pepper", "Karabiber"],
    ["حبوب فلفل أسود كاملة، للطحن والتتبيل وخلطات البهارات.", "Whole black peppercorns for grinding, seasoning and spice blends.", "Öğütme, tatlandırma ve baharat karışımları için bütün karabiber taneleri."],
    ["حبوب كاملة", "Whole peppercorns", "Bütün taneler"],
    [form("حبوب كاملة", "Whole peppercorns", "Bütün tane")]),
  // Dried herbs
  item("dried-thyme", "herbs", P("dried-thyme"), ["زعتر مجفف", "Dried thyme", "Kurutulmuş kekik"],
    ["أوراق زعتر مجففة طبيعياً بلون أخضر ورائحة عطرية قوية، للخلطات والمطابخ والصناعات الغذائية.", "Naturally dried thyme leaves with a green colour and strong aroma, for blends, kitchens and food manufacturing.", "Yeşil renkli ve güçlü aromalı, doğal yollarla kurutulmuş kekik yaprakları; karışımlar, mutfaklar ve gıda sanayi için."],
    ["أوراق بلون أخضر طبيعي", "Naturally green leaves", "Doğal yeşil yapraklar"],
    [form("أوراق مجففة", "Dried leaves", "Kurutulmuş yaprak"), use("الخلطات · التتبيل · الشاي العشبي", "Blends · seasoning · herbal tea", "Karışımlar · tatlandırma · bitki çayı")]),
  item("rosemary", "herbs", P("rosemary"), ["إكليل الجبل (روزماري)", "Rosemary", "Biberiye"],
    ["أوراق إكليل الجبل المجففة بإبر خضراء متجانسة ورائحة نفّاذة.", "Dried rosemary needles, evenly green with a sharp aroma.", "Homojen yeşil renkte, keskin aromalı kurutulmuş biberiye yaprakları."],
    ["أوراق إبرية نظيفة", "Clean whole needles", "Temiz bütün yapraklar"],
    [form("أوراق مجففة", "Dried leaves", "Kurutulmuş yaprak"), use("التتبيل · الشاي العشبي · الزيوت العطرية", "Seasoning · herbal tea · essential oils", "Tatlandırma · bitki çayı · uçucu yağ")]),
  // Seeds
  item("fenugreek", "seeds", P("fenugreek"), ["حلبة", "Fenugreek seeds", "Çemen otu tohumu"],
    ["حبوب حلبة بلون ذهبي، تُستخدم في المشروبات والخبز وخلطات البهارات.", "Golden fenugreek seeds used in beverages, baking and spice blends.", "İçeceklerde, unlu mamullerde ve baharat karışımlarında kullanılan altın renkli çemen otu tohumu."],
    ["حبوب كاملة بلون ذهبي", "Whole golden seeds", "Bütün altın renkli taneler"],
    [form("بذور كاملة", "Whole seeds", "Bütün tohum")]),
  item("mustard-seeds", "seeds", P("mustard-seeds"), ["بذور الخردل", "Mustard seeds", "Hardal tohumu"],
    ["بذور خردل بنية صغيرة ومتجانسة، تُستخدم كاملة أو مطحونة في التوابل والصلصات.", "Small, even brown mustard seeds used whole or ground in spices and sauces.", "Baharat ve soslarda bütün ya da öğütülmüş olarak kullanılan küçük, homojen kahverengi hardal tohumu."],
    ["حبة صغيرة متجانسة", "Small, even seeds", "Küçük ve homojen tane"],
    [form("بذور كاملة", "Whole seeds", "Bütün tohum"), { ar: ["اللون", "بني"], en: ["Colour", "Brown"], tr: ["Renk", "Kahverengi"] }]),
  item("ajwain", "seeds", P("ajwain"), ["النانخة (الأجوين)", "Ajwain (carom seeds)", "Ajwain tohumu"],
    ["بذور النانخة العطرية بنكهة قريبة من الزعتر، تُستخدم في الخبز والبهارات والطب الشعبي.", "Aromatic ajwain seeds with a thyme-like flavour, used in baking, spice blends and traditional remedies.", "Kekiği andıran aromalı ajwain tohumu; unlu mamullerde, baharat karışımlarında ve geleneksel tedavide kullanılır."],
    ["نكهة عطرية قوية", "Strong aroma", "Güçlü aroma"],
    [form("بذور كاملة", "Whole seeds", "Bütün tohum")]),
  // Pulses
  item("black-beans", "pulses", P("black-beans"), ["فاصولياء سوداء", "Black beans", "Siyah fasulye"],
    ["فاصولياء سوداء لامعة بحبات متجانسة، مناسبة للطهي والتعليب.", "Glossy black beans with even grains, suited to cooking and canning.", "Pişirme ve konserve için uygun, homojen taneli parlak siyah fasulye."],
    ["حبات لامعة متجانسة", "Glossy, even grains", "Parlak ve homojen taneler"],
    [form("حبوب جافة كاملة", "Whole dry beans", "Bütün kuru tane")]),
  item("speckled-kidney-beans", "pulses", P("speckled-kidney-beans"), ["فاصولياء رقشاء (الرجوي)", "Light speckled kidney beans", "Açık benekli barbunya"],
    ["فاصولياء رقشاء فاتحة بحبات كبيرة وخطوط حمراء مميزة.", "Large light speckled kidney beans with distinctive red streaks.", "Kendine özgü kırmızı çizgili, iri taneli açık benekli barbunya."],
    ["المنشأ: الصين", "Origin: China", "Menşe: Çin"],
    [{ ar: ["المنشأ", "الصين"], en: ["Origin", "China"], tr: ["Menşe", "Çin"] }, { ar: ["التعبئة", "أكياس ٥٠ كغ"], en: ["Packing", "50 kg bags"], tr: ["Ambalaj", "50 kg çuval"] }],
    ["أكياس ٥٠ كغ", "50 kg bags", "50 kg çuval"]),
  // Natural gums & resins
  item("myrrh", "resins", P("myrrh"), ["صمغ المرّ", "Myrrh resin", "Mür reçinesi"],
    ["قطع صمغ المرّ الطبيعي بلون كهرماني محمر، تُستخدم في البخور والعطور والطب الشعبي.", "Natural myrrh resin pieces in a reddish-amber colour, used in incense, perfumery and traditional remedies.", "Kırmızımsı kehribar renkli doğal mür reçinesi parçaları; tütsü, parfümeri ve geleneksel tedavide kullanılır."],
    ["قطع طبيعية كهرمانية", "Natural amber pieces", "Doğal kehribar parçalar"],
    [form("قطع صمغ طبيعية", "Natural resin pieces", "Doğal reçine parçaları"), use("البخور · العطور · الطب الشعبي", "Incense · perfumery · traditional remedies", "Tütsü · parfümeri · geleneksel tedavi")]),
];

const enc = (t: T, moq: string, packaging: string) => ({ ...t, specs: JSON.stringify(t.specs), moq, packaging });

export default async function run(db: PrismaClient) {
  const maxCatOrder = (await db.category.aggregate({ _max: { order: true } }))._max.order ?? 0;
  for (const [i, [slug, ar, en, tr]] of CATEGORIES.entries()) {
    if (await db.category.findUnique({ where: { slug } })) continue;
    await db.category.create({ data: { slug, name: ar, order: maxCatOrder + 1 + i, i18n: JSON.stringify({ en: { name: en }, tr: { name: tr } }) } });
  }
  const cats = Object.fromEntries((await db.category.findMany()).map((c) => [c.slug, c.id]));

  let order = ((await db.product.aggregate({ _max: { order: true } }))._max.order ?? 0) + 1;
  for (const p of ITEMS) {
    if (!cats[p.cat] || (await db.product.findUnique({ where: { slug: p.slug } }))) continue;
    const pack = p.packaging ?? PACK;
    await db.product.create({ data: {
      slug: p.slug, name: p.ar.name, categoryId: cats[p.cat], summary: p.ar.summary, highlight: p.ar.highlight,
      specs: JSON.stringify(p.ar.specs), moq: MOQ[0], packaging: pack[0], image: p.image, order: order++,
      i18n: JSON.stringify({ en: enc(p.en, MOQ[1], pack[1]), tr: enc(p.tr, MOQ[2], pack[2]) }),
    } });
  }

  // The seeded white beans get the real photo, unless an admin already set their own image.
  await db.product.updateMany({ where: { slug: "white-beans", image: { startsWith: "https://picsum.photos/" } }, data: { image: P("white-beans") } });
}
