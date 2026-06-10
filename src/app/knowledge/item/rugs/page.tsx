"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useState } from "react";
import KishibTopbar from "@/components/kishib-index/KishibTopbar";
import KishibFooter from "@/components/kishib-index/KishibFooter";

type Locale = "ar" | "en" | "fr" | "fa" | "es" | "tr" | "hi";

type Card = {
  title: string;
  text: string;
};

type PriceRow = {
  type: string;
  low: string;
  typical: string;
  high: string;
  note: string;
};

type EraRow = {
  era: string;
  period: string;
  priceRange: string;
  impact: string;
  note: string;
  strength: number;
};

type BarRow = {
  label: string;
  value: number;
  range: string;
};

type AuctionRow = {
  title: string;
  price: string;
  house: string;
  note: string;
};

type PageCopy = {
  dir: "rtl" | "ltr";

  heroKicker: string;
  title: string;
  heroText: string;
  priceButton: string;
  backButton: string;

  historyKicker: string;
  historyTitle: string;
  historyParagraphs: string[];

  quickKicker: string;
  quickTitle: string;
  quickNote: string;
  valueFactors: string[];

  typesKicker: string;
  typesTitle: string;
  typesIntro: string;
  types: Card[];

  originsKicker: string;
  originsTitle: string;
  originsIntro: string;
  origins: Card[];

  materialsKicker: string;
  materialsTitle: string;
  materialsIntro: string;
  materials: Card[];

  authenticityKicker: string;
  authenticityTitle: string;
  authenticityIntro: string;
  authenticitySigns: Card[];

  valueKicker: string;
  valueTitle: string;
  valueIntro: string;
  increasesTitle: string;
  decreasesTitle: string;
  increases: string[];
  decreases: string[];

  sizesKicker: string;
  sizesTitle: string;
  sizesIntro: string;
  sizes: Card[];

  careKicker: string;
  careTitle: string;
  careIntro: string;
  careTips: string[];

  auctionKicker: string;
  auctionTitle: string;
  auctionIntro: string;
  auctionRows: AuctionRow[];

  eraKicker: string;
  eraTitle: string;
  eraIntro: string;
  eraNote: string;
  eraRows: EraRow[];

  pricesKicker: string;
  pricesTitle: string;
  pricesIntro: string;
  conditionLabel: string;
  lowLabel: string;
  typicalLabel: string;
  highLabel: string;
  priceRows: PriceRow[];

  indicatorKicker: string;
  indicatorTitle: string;
  indicatorText: string;
  bars: BarRow[];

  disclaimer: string;
};

const arCopy: PageCopy = {
  dir: "rtl",

  heroKicker: "KISHIB KNOWLEDGE",
  title: "السجاد والمنسوجات",
  heroText:
    "السجاد من أوسع وأصعب أقسام التحف، لأن السعر لا يعتمد على الجمال فقط. المنشأ، العقد، الخامة، العمر، المقاس، الحالة، اللون، الندرة، والتوثيق كلها تغيّر قيمة القطعة بشكل كبير.",
  priceButton: "شاهد مؤشر الأسعار",
  backButton: "العودة للموسوعة",

  historyKicker: "ORIGIN & HISTORY",
  historyTitle: "لماذا السجاد من أهم قطع التحف؟",
  historyParagraphs: [
    "السجاد اليدوي لم يكن مجرد غطاء أرضية، بل كان جزءاً من الحياة اليومية، الضيافة، القصور، المساجد، الخيام، والبيوت الثرية. في مناطق مثل إيران، تركيا، القوقاز، الهند، آسيا الوسطى، والمغرب، تحوّل السجاد إلى فن يحمل هوية المكان والناس.",
    "كل منطقة طورت أسلوبها الخاص: عقد مختلفة، ألوان طبيعية، رموز هندسية أو نباتية، ومقاسات تناسب الاستخدام. لذلك لا يمكن تقييم السجادة من الصورة العامة فقط؛ يجب قراءة النسيج، العقد، الخلفية، الأطراف، اللون، والضرر.",
    "السجاد القديم الموثق قد يصل إلى أسعار عالية جداً في المزادات، خصوصاً إذا كان من فترة مهمة، بحالة جيدة، وبألوان محفوظة. لكن ليس كل سجاد قديم ثمين؛ الضرر، القص، الغسل السيئ، والترميم الضعيف قد يخفض القيمة كثيراً.",
  ],

  quickKicker: "QUICK READING",
  quickTitle: "كيف تقرأ السجادة بسرعة؟",
  quickNote:
    "صوّر الواجهة، الخلفية، الأطراف، الشراشيب، الزوايا، أماكن التلف، ولقطة قريبة للعقد. بدون هذه الصور لا يمكن قراءة السجاد بشكل جدي.",
  valueFactors: [
    "المنشأ: إيراني، تركي، هندي، قوقازي، مغربي",
    "الخامة: حرير، صوف، قطن، مزيج",
    "عدد العقد وكثافة النسيج",
    "العمر والحقبة التاريخية",
    "الألوان الطبيعية أو الصناعية",
    "الحالة: تآكل، قص، ترميم، بقع، غسل قوي",
  ],

  typesKicker: "TYPES",
  typesTitle: "أنواع السجاد والمنسوجات",
  typesIntro:
    "قبل التسعير يجب تحديد نوع القطعة: هل هي سجادة أرضية، سجادة تعليق، كليم، بساط قبلي، أو نسيج زخرفي؟ كل نوع له سوق مختلف.",
  types: [
    {
      title: "سجاد أرضيات",
      text: "الأكثر انتشاراً. السعر يعتمد على المقاس، الخامة، العقد، الحالة، والمنشأ.",
    },
    {
      title: "سجاد تعليق",
      text: "يُستخدم كقطعة زخرفية أو فنية. قد ترتفع قيمته إذا كان حريراً أو بتصميم نادر.",
    },
    {
      title: "كليم",
      text: "نسيج مسطح بدون وبر. قيمته تعتمد على العمر، الألوان، المنطقة، والحالة.",
    },
    {
      title: "بساط قبلي",
      text: "غالباً يحمل رموزاً محلية وألواناً قوية. الندرة والأصالة تهم أكثر من المثالية.",
    },
    {
      title: "منسوجات صغيرة",
      text: "مثل المخدات، الحقائب، الأغطية، وقطع الجدار. قيمتها ترتفع إذا كانت قديمة ومكتملة.",
    },
    {
      title: "سجاد حرير فاخر",
      text: "أعلى حساسية في التسعير. الحرير، كثافة العقد، والمنشأ قد يرفع السعر كثيراً.",
    },
  ],

  originsKicker: "ORIGINS",
  originsTitle: "أشهر المناشئ والأساليب",
  originsIntro:
    "المنشأ من أهم مفاتيح القيمة. لكن لا يكفي أن يقال “إيراني” أو “تركي”؛ يجب تحديد المنطقة أو الأسلوب إذا أمكن.",
  origins: [
    {
      title: "إيراني / فارسي",
      text: "يشمل كاشان، تبريز، قم، كرمان، أصفهان، نائين، ومناطق أخرى. بعض القطع الحريرية أو القديمة قد تكون عالية جداً.",
    },
    {
      title: "كاشان",
      text: "معروف بالتصاميم المركزية، الورود، والألوان المتوازنة. القطع القديمة أو الحريرية مطلوبة.",
    },
    {
      title: "تبريز",
      text: "من أشهر مراكز السجاد الإيراني. تظهر فيه دقة عالية وتصاميم كلاسيكية أو تصويرية.",
    },
    {
      title: "تركي / عثماني",
      text: "يشمل أساليب مثل Hereke وUşak وغيرها. بعض قطع الحرير التركية عالية القيمة.",
    },
    {
      title: "هندي / مغولي",
      text: "السجاد الهندي والمغولي القديم قد يكون نادراً جداً، خصوصاً القطع الملكية أو الكبيرة.",
    },
    {
      title: "قوقازي وقبلي",
      text: "غالباً هندسي وقوي بصرياً. الأصالة والألوان والحالة ترفع قيمته.",
    },
  ],

  materialsKicker: "MATERIALS",
  materialsTitle: "الخيوط والمواد وتأثيرها",
  materialsIntro:
    "الخامة لا تحدد السعر وحدها، لكنها نقطة البداية. الصوف الجيد يختلف عن الصوف التجاري، والحرير الطبيعي يختلف عن اللمعة الصناعية.",
  materials: [
    {
      title: "صوف على قطن",
      text: "شائع جداً في السجاد اليدوي. الجودة تعتمد على نعومة الصوف وكثافة العقد وثبات الألوان.",
    },
    {
      title: "صوف على صوف",
      text: "يظهر في السجاد القبلي والرحّل. قد يكون أقل انتظاماً لكنه يحمل أصالة عالية.",
    },
    {
      title: "حرير على حرير",
      text: "فاخر وحساس. قيمته قد تكون عالية جداً إذا كان من منشأ معروف وبحالة ممتازة.",
    },
    {
      title: "حرير وصوف",
      text: "يستخدم الحرير للتفاصيل أو اللمعان. يرفع القيمة إذا كان أصلياً ومنفذاً بدقة.",
    },
    {
      title: "قطن",
      text: "غالباً يستخدم كأساس أو سدى ولحمة. ليس دليلاً وحده على القيمة لكنه مهم للفحص.",
    },
    {
      title: "ألوان طبيعية",
      text: "الأصباغ النباتية والمعدنية القديمة قد ترفع القيمة إذا كانت ثابتة ومنسجمة.",
    },
  ],

  authenticityKicker: "AUTHENTICITY",
  authenticityTitle: "كيف نعرف السجاد اليدوي والقديم؟",
  authenticityIntro:
    "كثير من السجاد الحديث يقلد الطراز القديم. الفحص الحقيقي يبدأ من الخلف، العقد، الأطراف، الشراشيب، اللون، والرائحة، وليس من الواجهة فقط.",
  authenticitySigns: [
    {
      title: "الخلفية",
      text: "في السجاد اليدوي تظهر العقد والتصميم من الخلف بوضوح، مع اختلافات بسيطة لا تشبه الطباعة الآلية.",
    },
    {
      title: "الشراشيب",
      text: "في القطع اليدوية تكون الشراشيب غالباً امتداداً من السدى، لا قطعة ملصقة أو مخاطة لاحقاً.",
    },
    {
      title: "العقد",
      text: "كثافة العقد وانتظامها تساعد في القراءة. الكثافة العالية ليست كل شيء إذا كانت الخامة أو الحالة ضعيفة.",
    },
    {
      title: "الأطراف",
      text: "التآكل في الأطراف قد يخفض السعر. الترميم الجيد مقبول، أما القص أو الخياطة الرديئة فتضر القيمة.",
    },
    {
      title: "الألوان",
      text: "الألوان الطبيعية غالباً أعمق وأكثر هدوءاً، لكن الحكم يحتاج مقارنة وخبرة لأن الألوان الصناعية قديمة أيضاً.",
    },
    {
      title: "الرائحة والملمس",
      text: "الرطوبة، العفن، أو الرائحة القوية قد تعني تخزيناً سيئاً وقد تخفض القيمة كثيراً.",
    },
  ],

  valueKicker: "VALUE FACTORS",
  valueTitle: "ما الذي يرفع أو يخفض سعر السجاد؟",
  valueIntro:
    "السجاد حساس جداً في التسعير. فرق بسيط في المنشأ أو الخامة أو الحالة قد ينقل القطعة من مئات الدولارات إلى آلاف أو أكثر.",
  increasesTitle: "يرفع السعر",
  decreasesTitle: "يخفض السعر",
  increases: [
    "منشأ معروف مثل كاشان، تبريز، قم، كرمان، هركه",
    "حرير طبيعي أو صوف عالي الجودة",
    "عقد كثيفة وتنفيذ دقيق",
    "ألوان محفوظة وغير باهتة",
    "حالة ممتازة بدون قص أو تلف كبير",
    "مصدر موثق أو مزاد أو شهادة معتبرة",
  ],
  decreases: [
    "تآكل شديد في الوسط أو الأطراف",
    "قص من الحجم الأصلي",
    "ترميم ضعيف أو واضح",
    "غسل قوي أفسد اللون أو الليونة",
    "رطوبة أو عفن أو رائحة تخزين",
    "شراشيب مضافة أو أطراف مخاطة بشكل رديء",
  ],

  sizesKicker: "SIZES & USE",
  sizesTitle: "الأحجام والاستخدام",
  sizesIntro:
    "المقاس يؤثر على السوق، لكنه لا يكفي وحده. سجادة صغيرة حرير نادرة قد تكون أغلى من سجادة كبيرة تجارية.",
  sizes: [
    {
      title: "قطع صغيرة",
      text: "مثل الدعاسات أو القطع الجدارية. قد تكون ثمينة إذا كانت حريراً أو من منشأ مهم.",
    },
    {
      title: "متوسطة",
      text: "الأكثر سهولة في البيع والمقارنة. مناسبة للبيوت وتظهر كثيراً في السوق.",
    },
    {
      title: "كبيرة",
      text: "قد تكون عالية القيمة إذا كانت قديمة وسليمة، لكنها أصعب في النقل والبيع.",
    },
    {
      title: "عدّاء / Runner",
      text: "يستخدم للممرات. قيمته تعتمد على الطول، الاستقامة، والحالة.",
    },
    {
      title: "تعليق جداري",
      text: "يركز على المشهد أو الزخرفة. القطع التصويرية أو الحريرية قد تكون مطلوبة.",
    },
    {
      title: "أزواج أو مجموعات",
      text: "المجموعات المتناسقة قد ترفع القيمة إذا كانت مكتملة وبحالة جيدة.",
    },
  ],

  careKicker: "CARE",
  careTitle: "كيف نحافظ على السجاد؟",
  careIntro:
    "العناية الخاطئة قد تخرب السجاد أكثر من الاستخدام. الغسل العشوائي أو الشمس أو التخزين الرطب قد يخفض السعر فوراً.",
  careTips: [
    "لا تغسل السجاد القديم بماء قوي أو منظفات تجارية بدون مختص.",
    "لا تعرضه للشمس المباشرة لفترات طويلة حتى لا تبهت الألوان.",
    "لف السجاد ولا تطويه إذا كان قديماً أو حريراً.",
    "استخدم قماشاً قطنياً للتغليف ولا تستخدم نايلون محكم مع الرطوبة.",
    "افحص العفن والحشرات دورياً، خصوصاً في التخزين الطويل.",
    "لا تقص الأطراف أو الشراشيب قبل استشارة مختص.",
  ],

  auctionKicker: "AUCTION RECORDS",
  auctionTitle: "أمثلة مزادات مهمة للسجاد",
  auctionIntro:
    "مزادات السجاد تثبت أن القطع النادرة والموثقة قد تصل إلى أرقام ضخمة. لكن هذه النتائج تخص قطعاً استثنائية، ولا تنطبق على كل سجادة قديمة.",
  auctionRows: [
    {
      title: "Clark Sickle-Leaf Carpet",
      price: "$33.765M",
      house: "Sotheby’s New York, 2013",
      note: "سجادة فارسية من القرن السابع عشر، وتعد من أشهر أرقام السجاد في المزادات.",
    },
    {
      title: "Kerman Vase Carpet",
      price: "$9M+",
      house: "مزادات دولية",
      note: "سجاد كرمان القديم بتقنية وتصميم نادر يمكن أن يصل إلى ملايين الدولارات.",
    },
    {
      title: "مغولي / هندي قديم",
      price: "$100K – $5M+",
      house: "مزادات عالمية",
      note: "القطع الملكية أو النادرة جداً قد تحقق أرقاماً عالية حسب التوثيق والحالة.",
    },
    {
      title: "سجاد إيراني حرير موثق",
      price: "$5K – $250K+",
      house: "مزادات ومتاجر فاخرة",
      note: "المنشأ، الحرير، العقد، والتوقيع أو الشهادة قد ترفع السعر بشكل كبير.",
    },
  ],

  eraKicker: "ERA VALUE INDEX",
  eraTitle: "مؤشر تأثير الحقبة على سعر السجاد",
  eraIntro:
    "الحقبة الزمنية مهمة، لكنها لا ترفع السعر وحدها. السجادة القديمة المتآكلة أو المقصوصة قد تكون أقل قيمة من سجادة أحدث لكنها حرير موثق ومن منشأ مهم.",
  eraNote:
    "هذا المؤشر يوضح تأثير الزمن على السعر، وليس سعراً نهائياً. المنشأ، الخامة، الحالة، والتوثيق تبقى عوامل حاسمة.",
  eraRows: [
    {
      era: "حديثة يدوية",
      period: "بعد 2000",
      priceRange: "$100 – $5,000",
      impact: "تأثير محدود",
      note: "ترتفع فقط إذا كانت حريراً، من ورشة قوية، أو بجودة عالية جداً.",
      strength: 30,
    },
    {
      era: "فنتج حديث",
      period: "1970 – 1999",
      priceRange: "$200 – $15,000",
      impact: "تأثير متوسط",
      note: "تزيد القيمة مع المنشأ الواضح والحالة الجيدة والألوان المحفوظة.",
      strength: 48,
    },
    {
      era: "منتصف القرن",
      period: "1940 – 1969",
      priceRange: "$500 – $50,000",
      impact: "تأثير جيد",
      note: "مرغوبة إذا كانت من كاشان، تبريز، قم، هركه، أو قطعة قبلية نادرة.",
      strength: 64,
    },
    {
      era: "بدايات القرن العشرين",
      period: "1900 – 1939",
      priceRange: "$1,000 – $250,000",
      impact: "تأثير قوي",
      note: "ترتفع مع الأصالة، المقاس، الألوان الطبيعية، والحالة الممتازة.",
      strength: 78,
    },
    {
      era: "القرن التاسع عشر أو أقدم",
      period: "قبل 1900",
      priceRange: "$5,000 – $1,000,000+",
      impact: "تأثير عالٍ جداً",
      note: "القطع النادرة والموثقة قد تصل إلى أرقام مزادات ضخمة.",
      strength: 92,
    },
  ],

  pricesKicker: "PRICE INDEX",
  pricesTitle: "مؤشر سوق السجاد والمنسوجات",
  pricesIntro:
    "هذه الأرقام ليست تقييماً نهائياً، بل نطاقات سوقية واسعة. السجاد العادي قد يبقى بمئات الدولارات، بينما القطع النادرة والموثقة قد تصل إلى عشرات الآلاف أو الملايين في المزادات.",
  conditionLabel: "يتغير حسب الفحص والحالة والتوثيق",
  lowLabel: "منخفض",
  typicalLabel: "معتاد",
  highLabel: "عالي",
  priceRows: [
    {
      type: "كليم أو بساط قبلي",
      low: "$80–300",
      typical: "$300–2,500",
      high: "$2,500–25,000+",
      note: "يرتفع مع العمر، الألوان الطبيعية، الندرة، والحالة الجيدة.",
    },
    {
      type: "سجاد صوف إيراني / تركي",
      low: "$300–1,500",
      typical: "$1,500–15,000",
      high: "$15,000–150,000+",
      note: "المنشأ مثل كاشان، تبريز، كرمان، هركه، والحالة عوامل حاسمة.",
    },
    {
      type: "سجاد حرير فاخر",
      low: "$1,000–5,000",
      typical: "$5,000–50,000",
      high: "$50,000–500,000+",
      note: "الحرير، كثافة العقد، التوقيع، والمنشأ قد ترفع السعر جداً.",
    },
    {
      type: "سجاد أثري موثق",
      low: "$5,000–25,000",
      typical: "$25,000–250,000",
      high: "$250,000–5,000,000+",
      note: "القطع النادرة من فترات مهمة أو بمصدر موثق تدخل سوق المزادات الكبرى.",
    },
    {
      type: "سجاد متحفي استثنائي",
      low: "$100,000–500,000",
      typical: "$500,000–5,000,000",
      high: "$5,000,000–30,000,000+",
      note: "هذا نطاق استثنائي يخص القطع التاريخية النادرة جداً وليس السوق اليومي.",
    },
  ],

  indicatorKicker: "MOVING MARKET INDICATOR",
  indicatorTitle: "مؤشر متحرك لسوق السجاد",
  indicatorText:
    "المؤشر يوضح قوة الطلب التقريبية حسب نوع السجاد. الحركة هنا للتصوير البصري وليست قراءة مباشرة من سوق حي.",
  bars: [
    { label: "حرير موثق", value: 88, range: "$5K–50K" },
    { label: "كاشان / تبريز", value: 82, range: "$1.5K–15K" },
    { label: "كليم قبلي", value: 58, range: "$300–2.5K" },
    { label: "أثري موثق", value: 94, range: "$25K–250K+" },
  ],

  disclaimer:
    "تنبيه: أسعار السجاد تختلف جداً حسب السوق المحلي، المنشأ، الخامة، المقاس، الحالة، المصدر، ودرجة التوثيق. لا تعتبر هذه الصفحة شهادة أصالة أو سعر بيع نهائي.",
};

const enCopy: PageCopy = {
  ...arCopy,
  dir: "ltr",
  title: "Rugs & Textiles",
  heroText:
    "Rugs are among the widest and most complex antique categories. Value depends on origin, knots, material, age, size, condition, color, rarity, and provenance.",
  priceButton: "View price index",
  backButton: "Back to encyclopedia",
  historyTitle: "Why are rugs important antique objects?",
  historyParagraphs: [
    "Handmade rugs were never just floor coverings. They were part of homes, palaces, tents, mosques, hospitality, and identity across Iran, Turkey, the Caucasus, India, Central Asia, and North Africa.",
    "Each region developed its own weaving language: knots, colors, symbols, patterns, and formats. This makes rug valuation impossible from a front photo alone.",
    "Documented antique rugs can reach very high auction prices, but age alone is not enough. Wear, cuts, bad washing, and poor restoration can strongly reduce value.",
  ],
  quickTitle: "How do you read a rug quickly?",
  quickNote:
    "Photograph the front, back, edges, fringes, corners, damaged areas, and a close view of knots.",
  valueFactors: [
    "Origin: Persian, Turkish, Indian, Caucasian, Moroccan",
    "Material: silk, wool, cotton, mixed fibers",
    "Knot density and weaving quality",
    "Age and historical period",
    "Natural or synthetic dyes",
    "Condition: wear, cuts, repairs, stains, harsh washing",
  ],
  typesTitle: "Types of rugs and textiles",
  typesIntro:
    "Before pricing, identify the object: floor rug, wall hanging, kilim, tribal rug, or decorative textile.",
  originsTitle: "Major origins and styles",
  originsIntro:
    "Origin is one of the strongest value keys. But a vague label like Persian or Turkish is not enough; region and workshop matter.",
  materialsTitle: "Fibers and materials",
  materialsIntro:
    "Material is the starting point. Good wool differs from commercial wool, and natural silk differs from artificial shine.",
  authenticityTitle: "How do we identify handmade and antique rugs?",
  authenticityIntro:
    "Many modern rugs imitate antique style. Real inspection starts from the back, knots, edges, fringes, dyes, and wear.",
  valueTitle: "What raises or lowers rug value?",
  valueIntro:
    "Rug pricing is sensitive. A small difference in origin, fiber, or condition can move a rug from hundreds to thousands or more.",
  increasesTitle: "Raises value",
  decreasesTitle: "Lowers value",
  sizesTitle: "Sizes and use",
  sizesIntro:
    "Size affects the market, but does not decide value alone. A small rare silk rug can be worth more than a large commercial rug.",
  careTitle: "How to preserve rugs",
  careIntro:
    "Wrong cleaning can damage a rug more than use. Strong washing, sunlight, and damp storage can reduce value quickly.",
  auctionTitle: "Important rug auction examples",
  auctionIntro:
    "Rug auctions prove that rare documented pieces can reach major prices, but these results apply only to exceptional pieces.",
  eraTitle: "Era impact on rug value",
  eraIntro:
    "Era matters, but does not raise value by itself. An old worn or cut rug may be worth less than a newer documented silk piece.",
  eraNote:
    "This index shows time influence, not final value. Origin, material, condition, and documentation remain decisive.",
  pricesTitle: "Rug and textile market index",
  pricesIntro:
    "These figures are broad market ranges, not final valuations. Ordinary rugs may remain in the hundreds, while rare documented pieces can reach tens of thousands or millions at auction.",
  conditionLabel: "Changes by inspection, condition, and documentation",
  lowLabel: "Low",
  typicalLabel: "Typical",
  highLabel: "High",
  indicatorTitle: "Moving rug market indicator",
  indicatorText:
    "The indicator visualizes approximate demand by rug type. This is not live market data.",
  disclaimer:
    "Note: rug prices vary by local market, origin, material, size, condition, provenance, and documentation. This page is not a certificate of authenticity or a final sale price.",
};

const copyByLocale: Record<Locale, PageCopy> = {
  ar: arCopy,
  en: enCopy,
  fr: enCopy,
  fa: arCopy,
  es: enCopy,
  tr: enCopy,
  hi: enCopy,
};

export default function RugsKnowledgePage() {
  const [locale, setLocale] = useState<Locale>("ar");
  const copy = copyByLocale[locale] ?? copyByLocale.ar;
  const isRtl = copy.dir === "rtl";

  return (
    <>
      <KishibTopbar locale={locale} onLocaleChange={setLocale} />

      <main dir={copy.dir} className="min-h-screen bg-white text-black">
        <section className="relative min-h-[520px] overflow-hidden bg-black text-white sm:min-h-[620px]">
          <img
            src="/kishib/items/rugs.jpg"
            alt={copy.title}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/52" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
          <div
            className={[
              "absolute inset-0",
              isRtl
                ? "bg-gradient-to-l from-black/84 via-black/44 to-transparent"
                : "bg-gradient-to-r from-black/84 via-black/44 to-transparent",
            ].join(" ")}
          />

          <div className="relative z-10 mx-auto flex min-h-[520px] max-w-7xl items-center px-5 py-20 sm:min-h-[620px] sm:px-8 lg:px-10">
            <div
              className={[
                "max-w-3xl",
                isRtl ? "mr-0 ml-auto text-right" : "ml-0 mr-auto text-left",
              ].join(" ")}
            >
              <p className="mb-4 text-[11px] font-bold tracking-[0.28em] text-white/45">
                {copy.heroKicker}
              </p>

              <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
                {copy.title}
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-8 text-white/68 sm:text-base">
                {copy.heroText}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#prices"
                  className="rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-white/85"
                >
                  {copy.priceButton}
                </Link>

                <Link
                  href="/"
                  className="rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-sm font-bold text-white backdrop-blur-xl transition hover:bg-white hover:text-black"
                >
                  {copy.backButton}
                </Link>
              </div>
            </div>
          </div>
        </section>

        <IntroSection copy={copy} isRtl={isRtl} />

        <DarkCardsSection
          kicker={copy.typesKicker}
          title={copy.typesTitle}
          intro={copy.typesIntro}
          cards={copy.types}
          isRtl={isRtl}
        />

        <LightCardsSection
          kicker={copy.originsKicker}
          title={copy.originsTitle}
          intro={copy.originsIntro}
          cards={copy.origins}
          isRtl={isRtl}
        />

        <DarkCardsSection
          kicker={copy.materialsKicker}
          title={copy.materialsTitle}
          intro={copy.materialsIntro}
          cards={copy.materials}
          isRtl={isRtl}
        />

        <LightCardsSection
          kicker={copy.authenticityKicker}
          title={copy.authenticityTitle}
          intro={copy.authenticityIntro}
          cards={copy.authenticitySigns}
          isRtl={isRtl}
        />

        <ValueSection copy={copy} isRtl={isRtl} />

        <LightCardsSection
          kicker={copy.sizesKicker}
          title={copy.sizesTitle}
          intro={copy.sizesIntro}
          cards={copy.sizes}
          isRtl={isRtl}
        />

        <CareSection copy={copy} isRtl={isRtl} />

        <AuctionSection copy={copy} isRtl={isRtl} />

        <EraSection copy={copy} isRtl={isRtl} />

        <PriceSection copy={copy} isRtl={isRtl} />

        <KishibFooter locale={locale} />
      </main>

      <style>{`
        @keyframes rugMarketFill {
          0% { width: 8%; opacity: 0.35; }
          65% { width: var(--target); opacity: 1; }
          100% { width: var(--target); opacity: 1; }
        }

        .kishib-rug-bar,
        .kishib-rug-era-bar {
          width: 8%;
          animation: rugMarketFill 1.55s ease-out forwards;
          animation-delay: var(--delay);
        }
      `}</style>
    </>
  );
}

function IntroSection({ copy, isRtl }: { copy: PageCopy; isRtl: boolean }) {
  return (
    <section className="px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <div
        className={[
          "mx-auto flex max-w-7xl flex-col gap-10 lg:items-start",
          isRtl ? "lg:flex-row-reverse" : "lg:flex-row",
        ].join(" ")}
      >
        <article className={["w-full lg:w-[58%]", isRtl ? "text-right" : "text-left"].join(" ")}>
          <p className="mb-2 text-[11px] font-bold tracking-[0.22em] text-black/35">
            {copy.historyKicker}
          </p>

          <h2 className="max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
            {copy.historyTitle}
          </h2>

          <div className="mt-6 max-w-3xl space-y-5 text-sm leading-8 text-black/62 sm:text-base sm:leading-9">
            {copy.historyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>

        <aside
          className={[
            "w-full rounded-[2rem] border border-black/10 bg-[#f5f5f5] p-6 lg:sticky lg:top-24 lg:w-[42%]",
            isRtl ? "text-right" : "text-left",
          ].join(" ")}
        >
          <p className="text-[11px] font-bold tracking-[0.2em] text-black/38">
            {copy.quickKicker}
          </p>

          <h2 className="mt-3 text-2xl font-black leading-tight">
            {copy.quickTitle}
          </h2>

          <div className="mt-6 grid gap-3">
            {copy.valueFactors.map((factor, index) => (
              <div
                key={factor}
                className={[
                  "flex items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3",
                  isRtl ? "flex-row" : "flex-row-reverse",
                ].join(" ")}
              >
                <span className="text-sm font-bold text-black/70">
                  {factor}
                </span>

                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-black text-[10px] font-black text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs leading-6 text-black/48">
            {copy.quickNote}
          </p>
        </aside>
      </div>
    </section>
  );
}

function DarkCardsSection({
  kicker,
  title,
  intro,
  cards,
  isRtl,
}: {
  kicker: string;
  title: string;
  intro: string;
  cards: Card[];
  isRtl: boolean;
}) {
  return (
    <section className="bg-black px-5 py-14 text-white sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div className={isRtl ? "text-right" : "text-left"}>
            <p className="mb-2 text-[11px] font-bold tracking-[0.22em] text-white/38">
              {kicker}
            </p>
            <h2 className="text-3xl font-black leading-tight sm:text-5xl">
              {title}
            </h2>
          </div>

          <p
            className={[
              "max-w-2xl text-sm leading-8 text-white/55 sm:text-base",
              isRtl ? "text-right" : "text-left",
            ].join(" ")}
          >
            {intro}
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className={[
                "rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5",
                isRtl ? "text-right" : "text-left",
              ].join(" ")}
            >
              <h3 className="text-lg font-black">{card.title}</h3>
              <p className="mt-3 text-xs leading-6 text-white/50">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LightCardsSection({
  kicker,
  title,
  intro,
  cards,
  isRtl,
}: {
  kicker: string;
  title: string;
  intro: string;
  cards: Card[];
  isRtl: boolean;
}) {
  return (
    <section className="bg-white px-5 py-14 text-black sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className={isRtl ? "text-right" : "text-left"}>
          <p className="mb-2 text-[11px] font-bold tracking-[0.22em] text-black/35">
            {kicker}
          </p>
          <h2 className="text-3xl font-black leading-tight sm:text-5xl">
            {title}
          </h2>
          <p className="mt-5 max-w-3xl text-sm leading-8 text-black/58 sm:text-base">
            {intro}
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className={[
                "rounded-[1.5rem] border border-black/10 bg-[#f5f5f5] p-5",
                isRtl ? "text-right" : "text-left",
              ].join(" ")}
            >
              <h3 className="text-lg font-black">{card.title}</h3>
              <p className="mt-3 text-xs leading-6 text-black/55">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ValueSection({ copy, isRtl }: { copy: PageCopy; isRtl: boolean }) {
  return (
    <section className="px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className={isRtl ? "text-right" : "text-left"}>
          <p className="mb-2 text-[11px] font-bold tracking-[0.22em] text-black/35">
            {copy.valueKicker}
          </p>

          <h2 className="text-3xl font-black leading-tight sm:text-5xl">
            {copy.valueTitle}
          </h2>

          <p className="mt-5 max-w-3xl text-sm leading-8 text-black/58 sm:text-base">
            {copy.valueIntro}
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <ValueList title={copy.increasesTitle} items={copy.increases} />
          <ValueList title={copy.decreasesTitle} items={copy.decreases} />
        </div>
      </div>
    </section>
  );
}

function ValueList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-[1.7rem] border border-black/10 bg-[#f5f5f5] p-6">
      <h3 className="text-xl font-black">{title}</h3>

      <div className="mt-5 grid gap-3">
        {items.map((item, index) => (
          <div
            key={item}
            className="flex items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3"
          >
            <span className="text-sm font-bold text-black/62">{item}</span>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-black text-[10px] font-black text-white">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CareSection({ copy, isRtl }: { copy: PageCopy; isRtl: boolean }) {
  return (
    <section className="bg-black px-5 py-14 text-white sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className={isRtl ? "text-right" : "text-left"}>
          <p className="mb-2 text-[11px] font-bold tracking-[0.22em] text-white/35">
            {copy.careKicker}
          </p>

          <h2 className="text-3xl font-black leading-tight sm:text-5xl">
            {copy.careTitle}
          </h2>

          <p className="mt-5 max-w-3xl text-sm leading-8 text-white/55 sm:text-base">
            {copy.careIntro}
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {copy.careTips.map((tip, index) => (
            <div
              key={tip}
              className={[
                "rounded-[1.3rem] border border-white/10 bg-white/[0.045] p-5",
                isRtl ? "text-right" : "text-left",
              ].join(" ")}
            >
              <span className="text-xs font-black text-white/35">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-3 text-sm leading-7 text-white/65">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuctionSection({ copy, isRtl }: { copy: PageCopy; isRtl: boolean }) {
  return (
    <section className="bg-white px-5 py-14 text-black sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className={isRtl ? "text-right" : "text-left"}>
          <p className="mb-2 text-[11px] font-bold tracking-[0.22em] text-black/35">
            {copy.auctionKicker}
          </p>

          <h2 className="text-3xl font-black leading-tight sm:text-5xl">
            {copy.auctionTitle}
          </h2>

          <p className="mt-5 max-w-3xl text-sm leading-8 text-black/58 sm:text-base">
            {copy.auctionIntro}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[1.8rem] border border-black/10 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.06)]">
          {copy.auctionRows.map((row, index) => (
            <div
              key={row.title}
              className={[
                "grid gap-4 border-black/8 px-4 py-5 sm:px-6 lg:grid-cols-[1fr_0.65fr_0.85fr_1.2fr] lg:items-center",
                index !== copy.auctionRows.length - 1 ? "border-b" : "",
              ].join(" ")}
            >
              <div className={isRtl ? "text-right" : "text-left"}>
                <p className="text-sm font-black sm:text-base">{row.title}</p>
              </div>

              <p className="text-lg font-black text-black">{row.price}</p>

              <p className="text-xs font-bold text-black/45">{row.house}</p>

              <p
                className={[
                  "text-[11px] leading-5 text-black/45 sm:text-xs",
                  isRtl ? "text-right" : "text-left",
                ].join(" ")}
              >
                {row.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EraSection({ copy, isRtl }: { copy: PageCopy; isRtl: boolean }) {
  return (
    <section className="bg-white px-5 py-14 text-black sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div className={isRtl ? "text-right" : "text-left"}>
            <p className="mb-2 text-[11px] font-bold tracking-[0.22em] text-black/35">
              {copy.eraKicker}
            </p>

            <h2 className="text-3xl font-black leading-tight sm:text-5xl">
              {copy.eraTitle}
            </h2>
          </div>

          <p
            className={[
              "max-w-2xl text-sm leading-8 text-black/58 sm:text-base",
              isRtl ? "text-right" : "text-left",
            ].join(" ")}
          >
            {copy.eraIntro}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[1.8rem] border border-black/10 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.06)]">
          {copy.eraRows.map((row, index) => (
            <div
              key={row.era}
              className={[
                "grid gap-5 border-black/8 px-4 py-5 sm:px-6 lg:grid-cols-[1fr_0.75fr_0.7fr_0.8fr_1.25fr] lg:items-center",
                index !== copy.eraRows.length - 1 ? "border-b" : "",
              ].join(" ")}
            >
              <div className={isRtl ? "text-right" : "text-left"}>
                <p className="text-sm font-black text-black sm:text-base">
                  {row.era}
                </p>
                <p className="mt-1 text-[11px] text-black/42">
                  {row.period}
                </p>
              </div>

              <div className={isRtl ? "text-right" : "text-left"}>
                <p className="text-[10px] font-bold text-black/35">
                  {isRtl ? "سعر تقريبي" : "Estimated range"}
                </p>
                <p className="mt-1 text-sm font-black text-black sm:text-base">
                  {row.priceRange}
                </p>
              </div>

              <div className={isRtl ? "text-right" : "text-left"}>
                <span className="inline-flex rounded-full border border-black/10 bg-[#f3f3f3] px-3 py-1 text-[10px] font-bold text-black/55">
                  {row.impact}
                </span>
              </div>

              <div>
                <div className="h-3 overflow-hidden rounded-full bg-black/8">
                  <div
                    className="kishib-rug-era-bar h-full rounded-full bg-black"
                    style={
                      {
                        "--target": `${row.strength}%`,
                        "--delay": `${index * 0.18}s`,
                      } as CSSProperties
                    }
                  />
                </div>
              </div>

              <p
                className={[
                  "text-[11px] leading-5 text-black/45 sm:text-xs",
                  isRtl ? "text-right" : "text-left",
                ].join(" ")}
              >
                {row.note}
              </p>
            </div>
          ))}
        </div>

        <p
          className={[
            "mt-6 max-w-3xl text-xs leading-6 text-black/45",
            isRtl ? "text-right" : "text-left",
          ].join(" ")}
        >
          {copy.eraNote}
        </p>
      </div>
    </section>
  );
}

function PriceSection({ copy, isRtl }: { copy: PageCopy; isRtl: boolean }) {
  return (
    <section id="prices" className="px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div className={isRtl ? "text-right" : "text-left"}>
            <p className="mb-2 text-[11px] font-bold tracking-[0.22em] text-black/35">
              {copy.pricesKicker}
            </p>

            <h2 className="text-3xl font-black leading-tight sm:text-5xl">
              {copy.pricesTitle}
            </h2>
          </div>

          <p
            className={[
              "max-w-2xl text-sm leading-8 text-black/58 sm:text-base",
              isRtl ? "text-right" : "text-left",
            ].join(" ")}
          >
            {copy.pricesIntro}
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[1.8rem] border border-black/10 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.06)]">
          {copy.priceRows.map((row, index) => (
            <div
              key={row.type}
              className={[
                "grid gap-4 border-black/8 px-4 py-5 sm:px-6 lg:grid-cols-[1.1fr_1.2fr_0.7fr_0.7fr_0.7fr] lg:items-center",
                index !== copy.priceRows.length - 1 ? "border-b" : "",
              ].join(" ")}
            >
              <div className={isRtl ? "text-right" : "text-left"}>
                <p className="text-sm font-black sm:text-base">{row.type}</p>
                <p className="mt-1 text-[11px] leading-5 text-black/45">
                  {row.note}
                </p>
              </div>

              <div
                className={[
                  "text-[11px] leading-5 text-black/38",
                  isRtl ? "text-right" : "text-left",
                ].join(" ")}
              >
                {copy.conditionLabel}
              </div>

              {[
                [copy.lowLabel, row.low],
                [copy.typicalLabel, row.typical],
                [copy.highLabel, row.high],
              ].map(([label, value]) => (
                <div
                  key={`${row.type}-${label}`}
                  className={isRtl ? "text-right" : "text-left"}
                >
                  <p className="text-[10px] font-bold text-black/35">
                    {label}
                  </p>
                  <p className="mt-1 text-base font-black">{value}</p>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[2rem] bg-black p-6 text-white sm:p-8">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className={isRtl ? "text-right" : "text-left"}>
              <p className="text-[11px] font-bold tracking-[0.22em] text-white/35">
                {copy.indicatorKicker}
              </p>

              <h3 className="mt-3 text-2xl font-black sm:text-4xl">
                {copy.indicatorTitle}
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/52">
                {copy.indicatorText}
              </p>
            </div>

            <div className="grid gap-5">
              {copy.bars.map((bar, index) => (
                <div key={bar.label}>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-bold text-white/70">
                      {bar.range}
                    </span>
                    <span className="font-black text-white">{bar.label}</span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="kishib-rug-bar h-full rounded-full bg-white"
                      style={
                        {
                          "--target": `${bar.value}%`,
                          "--delay": `${index * 0.25}s`,
                        } as CSSProperties
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p
          className={[
            "mt-6 text-xs leading-6 text-black/45",
            isRtl ? "text-right" : "text-left",
          ].join(" ")}
        >
          {copy.disclaimer}
        </p>
      </div>
    </section>
  );
}