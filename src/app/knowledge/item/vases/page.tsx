"use client";

import Link from "next/link";
import type { CSSProperties } from "react";
import { useState } from "react";
import KishibTopbar from "@/components/kishib-index/KishibTopbar";
import KishibFooter from "@/components/kishib-index/KishibFooter";

type Locale = "ar" | "en" | "fr" | "fa" | "es" | "tr" | "hi";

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

  materialsKicker: string;
  materialsTitle: string;
  materialsIntro: string;
  materials: { title: string; text: string }[];

  authenticityKicker: string;
  authenticityTitle: string;
  authenticityIntro: string;
  authenticitySigns: { title: string; text: string }[];

  marksKicker: string;
  marksTitle: string;
  marksIntro: string;
  marks: { title: string; text: string }[];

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
  sizes: { title: string; text: string }[];

  careKicker: string;
  careTitle: string;
  careIntro: string;
  careTips: string[];


    eraKicker: string;
  eraTitle: string;
  eraIntro: string;
  eraNote: string;


  eraRows: {
  era: string;
  period: string;
  priceRange: string;
  impact: string;
  note: string;
  strength: number;
}[];

  pricesKicker: string;
  pricesTitle: string;
  pricesIntro: string;
  conditionLabel: string;
  lowLabel: string;
  typicalLabel: string;
  highLabel: string;
  priceRows: {
    type: string;
    low: string;
    typical: string;
    high: string;
    note: string;
  }[];

  indicatorKicker: string;
  indicatorTitle: string;
  indicatorText: string;
  bars: { label: string; value: number; range: string }[];

  disclaimer: string;
};

const copyByLocale: Record<Locale, PageCopy> = {
  ar: {
    dir: "rtl",
    heroKicker: "KISHIB KNOWLEDGE",
    title: "الفازات والمزهريات",
    heroText:
      "الفازات من أكثر قطع التحف خداعاً؛ لأن شكلها الجميل لا يعني دائماً أنها قديمة أو ثمينة. قيمتها تعتمد على المادة، المصنع، الختم، طريقة الصناعة، الحالة، الندرة، والحجم.",
    priceButton: "شاهد مؤشر الأسعار",
    backButton: "العودة للموسوعة",

    historyKicker: "ORIGIN & HISTORY",
    historyTitle: "متى ظهرت الفازات وما أصلها؟",
    historyParagraphs: [
      "الفازات ظهرت منذ الحضارات القديمة بوظائف عملية وزخرفية. استُخدمت لحفظ السوائل، الزهور، العطور، الرماد، أو كقطع طقسية وزخرفية في القصور والمعابد والبيوت.",
      "في الصين وبلاد فارس والعالم الإسلامي وأوروبا، تطورت الفازات إلى قطع فنية تحمل رسوماً، رموزاً، ألواناً، وتواقيع ورش أو مصانع. لذلك لا يمكن قراءة الفازة من شكلها فقط.",
      "الأصل الحقيقي للفازة يحتاج فحص الطين أو الزجاج أو الكريستال، طريقة التزجيج، قاعدة القطعة، الختم، آثار العمر، ونمط الزخرفة. كثير من القطع الحديثة تقلد الطراز القديم بدقة عالية.",
    ],

    quickKicker: "QUICK READING",
    quickTitle: "كيف نقرأ الفازة بسرعة؟",
    quickNote:
      "لا تحكم على الفازة من الواجهة فقط. صوّر القاعدة، الختم، الحافة، الداخل، أماكن الكسر أو الترميم، والملمس تحت الضوء.",
    valueFactors: [
      "المادة: خزف، بورسلان، كريستال، زجاج، معدن",
      "الختم أو التوقيع أو ملصق المصنع",
      "القدم الحقيقي وليس الطابع القديم فقط",
      "الرسم اليدوي أو الزخرفة المطبوعة",
      "الحالة: كسر، شعر، ترميم، خدوش",
      "الندرة والحجم والمصدر",
    ],

    materialsKicker: "MATERIALS",
    materialsTitle: "من أي مواد تُصنع الفازات؟",
    materialsIntro:
      "المادة تغيّر قيمة الفازة بشكل كبير. الفازة الخزفية الشعبية ليست مثل فازة بورسلان مختومة، وفازة الزجاج العادي ليست مثل كريستال موقع أو قطعة مورانو قديمة.",
    materials: [
      {
        title: "الخزف",
        text: "شائع في الفازات الشرقية والشعبية. قيمته ترتفع مع الرسم اليدوي، العمر، الختم، وندرة الزخرفة.",
      },
      {
        title: "البورسلان",
        text: "مرتبط بمصانع أوروبية وصينية ويابانية. الختم والحالة وجودة الرسم عوامل مهمة جداً.",
      },
      {
        title: "الكريستال",
        text: "تزيد قيمته إذا كان من مصنع معروف، مقطوع يدوياً، ثقيل، صافي، أو يحمل توقيعاً محفوراً.",
      },
      {
        title: "الزجاج الفني",
        text: "يشمل الزجاج الملون والمنفوخ يدوياً. القطع الإيطالية مثل مورانو قد تكون مطلوبة إذا موثقة.",
      },
      {
        title: "المعدن أو المطعّم",
        text: "بعض الفازات تكون نحاساً، برونزاً، فضة، أو مطعمة بالمينا. الوزن والختم وطريقة التصنيع مهمة.",
      },
    ],

    authenticityKicker: "AUTHENTICITY",
    authenticityTitle: "كيف نعرف الفازة قديمة أم حديثة؟",
    authenticityIntro:
      "الفازة القديمة لا تُعرف من اللون الداكن أو الغبار فقط. بعض القطع الحديثة تُصنع بطابع قديم. الفحص الحقيقي يبدأ من القاعدة، الختم، مادة الجسم، ونمط التآكل.",
    authenticitySigns: [
      {
        title: "قاعدة الفازة",
        text: "القاعدة تكشف الكثير: آثار احتكاك طبيعية، قدم استعمال، نوع الطين، طريقة الحرق، ووجود ختم أو رقم.",
      },
      {
        title: "الختم والرقم",
        text: "الختم المطبوع أو المحفور أو الملصق قد يدل على مصنع أو فترة، لكنه يحتاج مقارنة لأن الأختام تُقلد.",
      },
      {
        title: "الرسم والزخرفة",
        text: "الرسم اليدوي تظهر فيه فروقات خفيفة بين الخطوط. الطباعة غالباً تكون متكررة أو منقطة عند التكبير.",
      },
      {
        title: "التزجيج والسطح",
        text: "التشققات الدقيقة الطبيعية، اختلاف اللمعان، وعمق اللون قد تساعد، لكنها ليست دليلاً وحدها.",
      },
      {
        title: "الوزن والصوت",
        text: "الكريستال غالباً أثقل وله رنين أوضح. الخزف والبورسلان يختلفان في الصوت والكثافة.",
      },
      {
        title: "آثار الترميم",
        text: "الفازة المرممة قد تبدو سليمة من الخارج، لكن ضوء قوي أو UV يكشف مناطق الإصلاح واللصق.",
      },
    ],

    marksKicker: "MARKS & SIGNATURES",
    marksTitle: "أشهر الأختام والعلامات في الفازات",
    marksIntro:
      "الختم لا يكفي وحده للحكم، لكنه نقطة بداية مهمة. بعض العلامات الشهيرة مرتبطة بمصانع خزف أو بورسلان أو كريستال وزجاج فني.",
    marks: [
      {
        title: "Meissen",
        text: "من أشهر علامات البورسلان الأوروبي، وغالباً تُعرف بالسيوف المتقاطعة. توجد تقليدات كثيرة لها.",
      },
      {
        title: "Sèvres",
        text: "بورسلان فرنسي شهير. العلامات والفترات متعددة وتحتاج مقارنة دقيقة مع المراجع.",
      },
      {
        title: "Wedgwood",
        text: "اسم إنكليزي مهم في الخزف والبورسلان. قد يظهر مطبوعاً أو محفوراً حسب الفترة والقطعة.",
      },
      {
        title: "Royal Doulton / Royal Worcester",
        text: "مصانع إنكليزية معروفة، وتظهر أختامها غالباً أسفل القطعة مع أرقام أو رموز.",
      },
      {
        title: "Baccarat / Lalique",
        text: "أسماء مهمة في الكريستال والزجاج الفني. التوقيع قد يكون محفوراً أو مطبوعاً أو ملصقاً.",
      },
      {
        title: "Murano",
        text: "ليس ختماً واحداً بل منطقة زجاج إيطالية. وجود ملصق أو أسلوب مورانو لا يكفي دون تحقق.",
      },
    ],

    valueKicker: "VALUE FACTORS",
    valueTitle: "ما الذي يرفع أو يخفض سعر الفازة؟",
    valueIntro:
      "سعر الفازة يتغير بسرعة حسب تفاصيل صغيرة. فازة موقعة وبحالة ممتازة قد تكون أعلى بكثير من فازة جميلة بلا ختم أو بها شعر داخلي.",
    increasesTitle: "يرفع السعر",
    decreasesTitle: "يخفض السعر",
    increases: [
      "ختم أو توقيع موثق من مصنع معروف",
      "رسم يدوي أو قطع كريستال يدوي",
      "حالة ممتازة بدون كسر أو شعر",
      "حجم كبير أو شكل نادر",
      "مصدر موثق أو فاتورة أو مرجع مزاد",
      "ندرة اللون أو التقنية أو الفترة",
    ],
    decreases: [
      "كسر في الحافة أو القاعدة",
      "شعر داخلي أو تشقق في الجسم",
      "ترميم واضح أو لصق غير احترافي",
      "ختم مقلد أو غير واضح",
      "تنظيف قوي أزال اللون أو التذهيب",
      "قطعة حديثة مقلدة لطراز قديم",
    ],

    sizesKicker: "SIZES",
    sizesTitle: "أحجام الفازات وتأثيرها",
    sizesIntro:
      "الحجم لا يعني دائماً قيمة أعلى. الحجم الكبير يرفع السعر فقط إذا كانت المادة والجودة والحالة والندرة موجودة.",
    sizes: [
      {
        title: "صغيرة",
        text: "غالباً للزينة أو الطاولات. قيمتها ترتفع إذا كانت موقعة أو من مصنع معروف.",
      },
      {
        title: "متوسطة",
        text: "الأكثر تداولاً في السوق. مناسبة للمقارنة السعرية لأنها شائعة نسبياً.",
      },
      {
        title: "كبيرة",
        text: "قد تكون أغلى بسبب الندرة وصعوبة الصناعة والنقل، لكنها أكثر عرضة للكسر والترميم.",
      },
      {
        title: "زوج فازات",
        text: "وجود زوج كامل متطابق يرفع القيمة، خصوصاً إذا كانت القطعتان بحالة جيدة.",
      },
    ],

    careKicker: "CARE",
    careTitle: "كيف نحافظ على الفازات من الكسر؟",
    careIntro:
      "الفازات حساسة جداً، خصوصاً الخزف والبورسلان والكريستال. سوء التنظيف أو النقل قد يخفض قيمتها أكثر من العمر نفسه.",
    careTips: [
      "لا ترفع الفازة من العنق فقط، ارفعها من الجسم والقاعدة معاً.",
      "لا تستخدم ماء حار جداً أو مواد تنظيف قوية.",
      "ضع قاعدة قماشية أو مطاطية تحت الفازة لتقليل الاهتزاز.",
      "لا تعرضها لشمس مباشرة إذا فيها لون أو تذهيب.",
      "عند النقل، لفّ العنق والقاعدة بشكل منفصل.",
      "لا تصلح الكسر بغراء منزلي إذا كانت القطعة قيّمة.",
    ],



        eraKicker: "ERA VALUE INDEX",
    eraTitle: "مؤشر تأثير الحقبة على سعر الفازة",
    eraIntro:
      "الحقبة الزمنية لا ترفع السعر وحدها، لكنها تغيّر قراءة السوق عندما تكون منسجمة مع المادة، الختم، طريقة الصناعة، والحالة. الفازة القديمة بلا توثيق أو بحالة سيئة قد تكون أقل قيمة من فازة أحدث لكنها موقعة ونادرة.",
    eraNote:
      "هذا المؤشر يوضح قوة تأثير الحقبة على السعر، وليس سعراً نهائياً. الفحص والختم والحالة تبقى عوامل حاسمة.",
    eraRows: [
  {
    era: "حديثة بطابع كلاسيكي",
    period: "بعد 2000",
    priceRange: "$30 – $500",
    impact: "تأثير محدود",
    note: "غالباً تكون للديكور، إلا إذا كانت محدودة الإصدار أو من مصمم معروف.",
    strength: 28,
  },
  {
    era: "فنتج حديث",
    period: "1970 – 1999",
    priceRange: "$80 – $2,000",
    impact: "تأثير متوسط",
    note: "ترتفع إذا كانت من مصنع معروف أو زجاج فني أو تصميم مطلوب.",
    strength: 46,
  },
  {
    era: "منتصف القرن",
    period: "1940 – 1969",
    priceRange: "$200 – $8,000",
    impact: "تأثير جيد",
    note: "مرغوبة إذا كان التصميم واضحاً، والمادة جيدة، والحالة سليمة.",
    strength: 62,
  },
  {
    era: "بدايات القرن العشرين",
    period: "1900 – 1939",
    priceRange: "$500 – $35,000",
    impact: "تأثير قوي",
    note: "ترتفع مع الختم، الرسم اليدوي، الندرة، وعدم وجود ترميم واضح.",
    strength: 78,
  },
  {
    era: "القرن التاسع عشر أو أقدم",
    period: "قبل 1900",
    priceRange: "$1,000 – $250,000+",
    impact: "تأثير عالٍ جداً",
    note: "قد تصل لمبالغ عالية جداً في المزادات إذا كانت موثقة ونادرة ومن مصنع مهم.",
    strength: 92,
  },
],


    pricesKicker: "PRICE INDEX",
    pricesTitle: "مؤشر سوق الفازات",
    pricesIntro:
  "هذه الأرقام ليست تقييماً نهائياً، بل نطاقات سوقية واسعة. بعض الفازات العادية تبقى بعشرات الدولارات، بينما القطع الموثقة من مصانع أو فترات مهمة قد تصل في المزادات إلى عشرات أو مئات آلاف الدولارات.",
    conditionLabel: "يتغير حسب الفحص والحالة والتوثيق",
    lowLabel: "منخفض",
    typicalLabel: "معتاد",
    highLabel: "عالي",
   priceRows: [
  {
    type: "فازة خزف شرقية أو شعبية",
    low: "$40–150",
    typical: "$150–800",
    high: "$800–5,000+",
    note: "ترتفع مع الرسم اليدوي، القدم، الختم، المصدر، وندرة الزخرفة.",
  },
  {
    type: "فازة بورسلان أوروبية مختومة",
    low: "$300–1,500",
    typical: "$1,500–15,000",
    high: "$15,000–150,000+",
    note: "الفازات من مصانع مهمة مثل Meissen أو Sèvres قد تصل لأرقام عالية جداً.",
  },
  {
    type: "فازة كريستال موقعة",
    low: "$150–700",
    typical: "$700–8,000",
    high: "$8,000–80,000+",
    note: "تتأثر بالمصنع مثل Baccarat أو Lalique، التوقيع، الندرة، والحالة.",
  },
  {
    type: "زجاج فني أو مورانو موثق",
    low: "$100–500",
    typical: "$500–10,000",
    high: "$10,000–100,000+",
    note: "التوثيق، الفنان، الندرة، اللون، والتقنية ترفع السعر بشكل كبير.",
  },
  {
    type: "فازة صينية أو آسيوية قديمة موثقة",
    low: "$500–5,000",
    typical: "$5,000–50,000",
    high: "$50,000–500,000+",
    note: "إذا كانت موثقة ومن فترة مهمة وبحالة ممتازة قد تصل لمبالغ مزاد عالية جداً.",
  },
],
    

    indicatorKicker: "MOVING MARKET INDICATOR",
    indicatorTitle: "مؤشر متحرك لسوق الفازات",
    indicatorText:
      "المؤشر يوضح قوة الطلب التقريبية حسب نوع الفازة. الحركة هنا للتصوير البصري وليست قراءة مباشرة من سوق حي.",
    bars: [
      { label: "بورسلان مختوم", value: 88, range: "$500–2,500" },
      { label: "كريستال موقّع", value: 78, range: "$400–1,800" },
      { label: "خزف شرقي", value: 58, range: "$150–500" },
      { label: "زجاج فني موثق", value: 82, range: "$350–1,500" },
    ],

    disclaimer:
      "تنبيه: أسعار الفازات تختلف جداً حسب السوق المحلي، المصنع، الختم، الحالة، المصدر، ودرجة التوثيق. لا تعتبر هذه الصفحة شهادة أصالة أو سعر بيع نهائي.",
  },

  en: {
    dir: "ltr",
    heroKicker: "KISHIB KNOWLEDGE",
    title: "Vases",
    heroText:
      "Vases can be deceptive: beauty alone does not mean age or value. Material, maker, mark, technique, condition, rarity, and size all matter.",
    priceButton: "View price index",
    backButton: "Back to encyclopedia",

    historyKicker: "ORIGIN & HISTORY",
    historyTitle: "When did vases appear?",
    historyParagraphs: [
      "Vases existed in ancient cultures for practical, ritual, and decorative uses.",
      "Across China, Persia, the Islamic world, and Europe, vases became artistic objects with marks, symbols, colors, and workshop identities.",
      "A vase cannot be judged by style alone. Body material, glaze, base, mark, wear, and decoration must be examined.",
    ],

    quickKicker: "QUICK READING",
    quickTitle: "How do you read a vase quickly?",
    quickNote:
      "Photograph the base, mark, rim, inside, cracks, repairs, and surface under light.",
    valueFactors: [
      "Material: ceramic, porcelain, crystal, glass, metal",
      "Mark, signature, or maker label",
      "True age, not only antique style",
      "Hand painting or printed decoration",
      "Condition: cracks, chips, repairs, scratches",
      "Rarity, size, and provenance",
    ],

    materialsKicker: "MATERIALS",
    materialsTitle: "What materials are vases made from?",
    materialsIntro:
      "Material changes value heavily. Ordinary glass is not signed crystal, and decorative ceramic is not the same as marked porcelain.",
    materials: [
      { title: "Ceramic", text: "Common in eastern and folk vases. Value rises with age, hand painting, and marks." },
      { title: "Porcelain", text: "Often linked to European, Chinese, and Japanese makers. Marks and condition matter greatly." },
      { title: "Crystal", text: "Valuable when signed, clear, heavy, hand-cut, and from a known maker." },
      { title: "Art glass", text: "Includes colored and blown glass. Documented Murano-style pieces may be collectible." },
      { title: "Metal or enamel", text: "May include bronze, silver, brass, or enamel work. Weight and marks matter." },
    ],

    authenticityKicker: "AUTHENTICITY",
    authenticityTitle: "How do we know if a vase is antique or modern?",
    authenticityIntro:
      "Dust and dark color do not prove age. Modern pieces can imitate old styles. Check the base, mark, body, glaze, and wear.",
    authenticitySigns: [
      { title: "Base", text: "The base reveals wear, clay body, firing, marks, and age indicators." },
      { title: "Marks", text: "Printed, impressed, engraved, or label marks can help, but many are copied." },
      { title: "Decoration", text: "Hand painting shows small variations. Printed patterns may repeat or show dots." },
      { title: "Glaze", text: "Fine crazing and glaze depth may help, but are not proof alone." },
      { title: "Weight and sound", text: "Crystal is often heavier and clearer in sound than normal glass." },
      { title: "Repairs", text: "Strong light or UV can reveal hidden repairs." },
    ],

    marksKicker: "MARKS & SIGNATURES",
    marksTitle: "Known marks and signatures",
    marksIntro:
      "A mark is only a starting point. It must be compared with period, material, and construction.",
    marks: [
      { title: "Meissen", text: "Known for crossed swords. Often copied." },
      { title: "Sèvres", text: "French porcelain with multiple period marks." },
      { title: "Wedgwood", text: "Important English ceramic and porcelain name." },
      { title: "Royal Doulton / Royal Worcester", text: "Known English makers with base marks and numbers." },
      { title: "Baccarat / Lalique", text: "Important crystal and art glass names, often signed." },
      { title: "Murano", text: "A glassmaking region, not one single mark. Labels require verification." },
    ],

    valueKicker: "VALUE FACTORS",
    valueTitle: "What raises or lowers vase value?",
    valueIntro:
      "Small details can strongly affect price. A signed vase in excellent condition can be worth far more than an unsigned decorative piece.",
    increasesTitle: "Raises value",
    decreasesTitle: "Lowers value",
    increases: [
      "Verified maker mark or signature",
      "Hand painting or hand-cut crystal",
      "Excellent condition",
      "Large or rare form",
      "Documented provenance",
      "Rare color, technique, or period",
    ],
    decreases: [
      "Rim or base chips",
      "Internal cracks",
      "Visible repair",
      "Unclear or copied mark",
      "Harsh cleaning or lost gilding",
      "Modern imitation",
    ],

    sizesKicker: "SIZES",
    sizesTitle: "Vase sizes and value",
    sizesIntro:
      "Large size does not always mean higher value. Size helps only when quality, rarity, and condition are strong.",
    sizes: [
      { title: "Small", text: "Often decorative. Value rises if signed or from a known maker." },
      { title: "Medium", text: "Common in the market and easier to compare." },
      { title: "Large", text: "Can be valuable but is more exposed to cracks and repairs." },
      { title: "Pair", text: "A complete matching pair often increases value." },
    ],

    careKicker: "CARE",
    careTitle: "How to protect vases from breakage",
    careIntro:
      "Vases are fragile, especially porcelain, ceramic, and crystal. Bad cleaning or transport can damage value.",
    careTips: [
      "Do not lift a vase by the neck only.",
      "Avoid very hot water and harsh cleaners.",
      "Use a soft base to reduce vibration.",
      "Avoid direct sunlight on color or gilding.",
      "Wrap neck and base separately when transporting.",
      "Do not repair valuable pieces with household glue.",
    ],
    eraKicker: "ERA VALUE INDEX",
    eraTitle: "How era affects vase value",
    eraIntro:
      "Era does not increase value by itself, but it changes market reading when it aligns with material, maker mark, technique, and condition. An old vase with poor condition or no evidence may be worth less than a newer signed and rare piece.",
    eraNote:
      "This index shows the strength of era influence, not a final price. Inspection, marks, and condition remain decisive.",
    eraRows: [
  {
    era: "Modern classical style",
    period: "After 2000",
    priceRange: "$30 – $500",
    impact: "Limited impact",
    note: "Usually decorative unless it has a known designer, limited edition, or strong maker.",
    strength: 28,
  },
  {
    era: "Recent vintage",
    period: "1970 – 1999",
    priceRange: "$80 – $2,000",
    impact: "Medium impact",
    note: "Value rises with known maker, art glass, or collectible design.",
    strength: 46,
  },
  {
    era: "Mid-century",
    period: "1940 – 1969",
    priceRange: "$200 – $8,000",
    impact: "Good impact",
    note: "Desirable when design, material, and condition are strong.",
    strength: 62,
  },
  {
    era: "Early 20th century",
    period: "1900 – 1939",
    priceRange: "$500 – $35,000",
    impact: "Strong impact",
    note: "Higher with marks, hand painting, rarity, and clean condition.",
    strength: 78,
  },
  {
    era: "19th century or earlier",
    period: "Before 1900",
    priceRange: "$1,000 – $250,000+",
    impact: "Very high impact",
    note: "Can reach very high auction prices when rare, documented, and from an important maker.",
    strength: 92,
  },
],


    pricesKicker: "PRICE INDEX",
    pricesTitle: "Vase market index",
    pricesIntro:
  "These figures are not final valuations, but broad market ranges. Some ordinary vases remain under a few hundred dollars, while documented pieces from important makers or periods can reach tens or hundreds of thousands at auction.",
    conditionLabel: "Changes by inspection and condition",
    lowLabel: "Low",
    typicalLabel: "Typical",
    highLabel: "High",
   priceRows: [
  {
    type: "Eastern or folk ceramic vase",
    low: "$40–150",
    typical: "$150–800",
    high: "$800–5,000+",
    note: "Higher with hand painting, age, marks, provenance, and rare decoration.",
  },
  {
    type: "Marked European porcelain vase",
    low: "$300–1,500",
    typical: "$1,500–15,000",
    high: "$15,000–150,000+",
    note: "Important makers such as Meissen or Sèvres can reach very high auction prices.",
  },
  {
    type: "Signed crystal vase",
    low: "$150–700",
    typical: "$700–8,000",
    high: "$8,000–80,000+",
    note: "Depends on maker such as Baccarat or Lalique, signature, rarity, and condition.",
  },
  {
    type: "Documented art glass or Murano",
    low: "$100–500",
    typical: "$500–10,000",
    high: "$10,000–100,000+",
    note: "Documentation, artist, rarity, color, and technique can raise the price significantly.",
  },
  {
    type: "Documented antique Chinese or Asian vase",
    low: "$500–5,000",
    typical: "$5,000–50,000",
    high: "$50,000–500,000+",
    note: "Important period, provenance, and excellent condition can produce very high auction results.",
  },
],

    indicatorKicker: "MOVING MARKET INDICATOR",
    indicatorTitle: "Moving vase market indicator",
    indicatorText:
      "This visualizes approximate demand by vase type. It is not live market data.",
    bars: [
      { label: "Marked porcelain", value: 88, range: "$500–2,500" },
      { label: "Signed crystal", value: 78, range: "$400–1,800" },
      { label: "Eastern ceramic", value: 58, range: "$150–500" },
      { label: "Documented art glass", value: 82, range: "$350–1,500" },
    ],

    disclaimer:
      "Note: vase prices vary by local market, maker, mark, condition, source, and documentation. This page is not a certificate of authenticity or a final sale price.",
  },

  fr: {
  dir: "ltr",

  heroKicker: "KISHIB KNOWLEDGE",
  title: "Vases et objets décoratifs",
  heroText:
    "Les vases peuvent être trompeurs : une belle forme ne signifie pas forcément qu’une pièce est ancienne ou précieuse. La valeur dépend du matériau, du fabricant, de la marque, de la technique, de l’état, de la rareté et de la taille.",
  priceButton: "Voir l’indice des prix",
  backButton: "Retour à l’encyclopédie",

  historyKicker: "ORIGIN & HISTORY",
  historyTitle: "Quand les vases sont-ils apparus ?",
  historyParagraphs: [
    "Les vases existent depuis les civilisations anciennes, avec des fonctions pratiques, rituelles et décoratives. Ils ont servi à contenir des liquides, des fleurs, des parfums, des cendres, ou comme objets symboliques dans les palais, temples et maisons.",
    "En Chine, en Perse, dans le monde islamique et en Europe, les vases sont devenus de véritables objets d’art, portant des couleurs, des symboles, des décors, des signatures d’ateliers ou des marques de manufactures.",
    "L’origine réelle d’un vase ne se lit pas uniquement dans son style. Il faut examiner la matière, la glaçure, la base, la marque, les traces d’âge, la technique de décoration et l’état général.",
  ],

  quickKicker: "QUICK READING",
  quickTitle: "Comment lire rapidement un vase ?",
  quickNote:
    "Ne jugez jamais un vase à partir de la face avant seulement. Photographiez la base, la marque, le bord, l’intérieur, les fissures, les restaurations et la surface sous une bonne lumière.",
  valueFactors: [
    "Matériau : céramique, porcelaine, cristal, verre, métal",
    "Marque, signature ou étiquette du fabricant",
    "Ancienneté réelle, pas seulement style ancien",
    "Peinture à la main ou décor imprimé",
    "État : éclats, fissures, restaurations, rayures",
    "Rareté, taille et provenance",
  ],

  materialsKicker: "MATERIALS",
  materialsTitle: "De quelles matières sont faits les vases ?",
  materialsIntro:
    "Le matériau change fortement la valeur d’un vase. Une céramique décorative ordinaire n’a pas la même valeur qu’une porcelaine marquée, et un verre simple n’est pas comparable à un cristal signé ou à un verre artistique documenté.",
  materials: [
    {
      title: "Céramique",
      text: "Très présente dans les vases orientaux et populaires. Sa valeur augmente avec l’âge, la peinture à la main, la marque et la rareté du décor.",
    },
    {
      title: "Porcelaine",
      text: "Souvent liée à des manufactures européennes, chinoises ou japonaises. La marque, la période, la qualité du décor et l’état sont essentiels.",
    },
    {
      title: "Cristal",
      text: "Plus recherché lorsqu’il est signé, lourd, clair, taillé à la main ou issu d’une maison connue.",
    },
    {
      title: "Verre artistique",
      text: "Comprend le verre soufflé, coloré ou travaillé à la main. Les pièces de type Murano peuvent être recherchées si elles sont documentées.",
    },
    {
      title: "Métal ou émail",
      text: "Certains vases sont en bronze, cuivre, argent, laiton ou décorés à l’émail. Le poids, la technique et les marques sont importants.",
    },
  ],

  authenticityKicker: "AUTHENTICITY",
  authenticityTitle: "Comment savoir si un vase est ancien ou moderne ?",
  authenticityIntro:
    "La poussière, la couleur sombre ou l’aspect usé ne prouvent pas l’ancienneté. Beaucoup de pièces modernes imitent les styles anciens. L’examen commence par la base, la marque, le corps, la glaçure et les traces d’usage.",
  authenticitySigns: [
    {
      title: "La base",
      text: "La base révèle souvent l’usure naturelle, le type de pâte, la cuisson, les marques et les traces de manipulation.",
    },
    {
      title: "La marque",
      text: "Une marque imprimée, gravée, estampée ou une étiquette peut aider, mais elle doit être comparée, car les marques sont souvent copiées.",
    },
    {
      title: "Le décor",
      text: "La peinture à la main présente de petites variations. Les décors imprimés peuvent montrer des répétitions ou des points visibles à l’agrandissement.",
    },
    {
      title: "La glaçure",
      text: "Les craquelures fines, la profondeur de couleur et l’usure de surface peuvent aider, mais ne suffisent jamais seules.",
    },
    {
      title: "Le poids et le son",
      text: "Le cristal est souvent plus lourd et produit un son plus clair que le verre ordinaire. La porcelaine et la céramique réagissent différemment.",
    },
    {
      title: "Les restaurations",
      text: "Une lumière forte ou une lampe UV peut révéler des réparations, des collages, des repeints ou des zones restaurées.",
    },
  ],

  marksKicker: "MARKS & SIGNATURES",
  marksTitle: "Marques et signatures célèbres sur les vases",
  marksIntro:
    "Une marque n’est pas une preuve finale, mais elle constitue un point de départ important. Elle doit toujours être comparée avec la matière, la période, la technique et la qualité de fabrication.",
  marks: [
    {
      title: "Meissen",
      text: "L’une des marques les plus célèbres de porcelaine européenne, souvent associée aux épées croisées. Elle est très copiée.",
    },
    {
      title: "Sèvres",
      text: "Manufacture française importante. Les marques varient selon les périodes et nécessitent une comparaison précise.",
    },
    {
      title: "Wedgwood",
      text: "Nom anglais important dans la céramique et la porcelaine. La marque peut être imprimée, moulée ou estampée.",
    },
    {
      title: "Royal Doulton / Royal Worcester",
      text: "Manufactures anglaises connues, souvent identifiées par des marques à la base avec lettres, chiffres ou symboles.",
    },
    {
      title: "Baccarat / Lalique",
      text: "Noms majeurs du cristal et du verre artistique. Les signatures peuvent être gravées, moulées ou parfois accompagnées d’étiquettes.",
    },
    {
      title: "Murano",
      text: "Murano désigne une région verrière italienne, pas une seule marque. Une étiquette ou un style Murano doit être vérifié.",
    },
  ],

  valueKicker: "VALUE FACTORS",
  valueTitle: "Qu’est-ce qui augmente ou réduit la valeur d’un vase ?",
  valueIntro:
    "Le prix d’un vase peut changer fortement à cause de détails très petits. Un vase signé, rare et en excellent état peut valoir beaucoup plus qu’un vase décoratif sans marque ou avec fissure.",
  increasesTitle: "Augmente la valeur",
  decreasesTitle: "Réduit la valeur",
  increases: [
    "Marque ou signature vérifiée d’un fabricant connu",
    "Peinture à la main ou cristal taillé à la main",
    "Excellent état sans éclats ni fissures",
    "Grande taille ou forme rare",
    "Provenance documentée, facture ou référence de vente",
    "Couleur, technique ou période rare",
  ],
  decreases: [
    "Éclat sur le bord ou la base",
    "Fissure interne ou cheveux dans le corps",
    "Restauration visible ou collage faible",
    "Marque floue, suspecte ou copiée",
    "Nettoyage agressif ayant abîmé la dorure ou la couleur",
    "Pièce moderne imitant un style ancien",
  ],

  sizesKicker: "SIZES",
  sizesTitle: "Tailles des vases et impact sur la valeur",
  sizesIntro:
    "La grande taille ne signifie pas toujours une valeur plus élevée. Elle aide seulement lorsque la qualité, la rareté, l’état et la provenance sont également solides.",
  sizes: [
    {
      title: "Petit format",
      text: "Souvent décoratif ou destiné aux tables. La valeur monte s’il est signé ou issu d’une manufacture connue.",
    },
    {
      title: "Format moyen",
      text: "Le plus courant sur le marché, donc plus facile à comparer avec d’autres ventes.",
    },
    {
      title: "Grand format",
      text: "Peut être plus rare et plus cher, mais il est aussi plus exposé aux fissures, restaurations et problèmes de transport.",
    },
    {
      title: "Paire de vases",
      text: "Une paire complète et homogène augmente souvent la valeur, surtout si les deux pièces sont en bon état.",
    },
  ],

  careKicker: "CARE",
  careTitle: "Comment protéger les vases de la casse ?",
  careIntro:
    "Les vases sont très sensibles, surtout la porcelaine, la céramique et le cristal. Un mauvais nettoyage ou un transport incorrect peut réduire fortement leur valeur.",
  careTips: [
    "Ne soulevez jamais un vase uniquement par le col.",
    "Évitez l’eau très chaude et les produits de nettoyage agressifs.",
    "Utilisez une base souple sous le vase pour réduire les vibrations.",
    "Évitez le soleil direct sur les couleurs, dorures ou émaux.",
    "Lors du transport, protégez séparément le col, le corps et la base.",
    "Ne réparez pas une pièce précieuse avec une colle domestique.",
  ],

  eraKicker: "ERA VALUE INDEX",
  eraTitle: "Indice d’impact de l’époque sur le prix du vase",
  eraIntro:
    "L’époque ne suffit pas à elle seule pour augmenter le prix, mais elle change la lecture du marché lorsqu’elle correspond au matériau, à la marque, à la technique et à l’état. Un vase ancien non documenté ou endommagé peut valoir moins qu’une pièce plus récente, signée et rare.",
  eraNote:
    "Cet indice montre l’influence possible de l’époque sur le prix. Ce n’est pas une valeur finale : l’examen, la marque, l’état et la provenance restent décisifs.",
  eraRows: [
    {
      era: "Style classique moderne",
      period: "Après 2000",
      priceRange: "$30 – $500",
      impact: "Impact limité",
      note: "Souvent décoratif, sauf s’il provient d’un créateur connu, d’une édition limitée ou d’une manufacture forte.",
      strength: 28,
    },
    {
      era: "Vintage récent",
      period: "1970 – 1999",
      priceRange: "$80 – $2,000",
      impact: "Impact moyen",
      note: "La valeur augmente avec une manufacture connue, un verre artistique ou un design recherché.",
      strength: 46,
    },
    {
      era: "Milieu du XXe siècle",
      period: "1940 – 1969",
      priceRange: "$200 – $8,000",
      impact: "Bon impact",
      note: "Recherché lorsque le design, la matière et l’état sont solides.",
      strength: 62,
    },
    {
      era: "Début du XXe siècle",
      period: "1900 – 1939",
      priceRange: "$500 – $35,000",
      impact: "Impact fort",
      note: "Plus élevé avec marques, peinture à la main, rareté et bon état.",
      strength: 78,
    },
    {
      era: "XIXe siècle ou plus ancien",
      period: "Avant 1900",
      priceRange: "$1,000 – $250,000+",
      impact: "Impact très élevé",
      note: "Peut atteindre des prix d’enchères très élevés si la pièce est rare, documentée et issue d’une manufacture importante.",
      strength: 92,
    },
  ],

  pricesKicker: "PRICE INDEX",
  pricesTitle: "Indice du marché des vases",
  pricesIntro:
    "Ces chiffres ne sont pas des évaluations finales, mais de larges fourchettes de marché. Certains vases ordinaires restent sous quelques centaines de dollars, tandis que des pièces documentées de manufactures ou périodes importantes peuvent atteindre des dizaines ou centaines de milliers de dollars aux enchères.",
  conditionLabel: "Change selon l’examen, l’état et la provenance",
  lowLabel: "Bas",
  typicalLabel: "Habituel",
  highLabel: "Élevé",
  priceRows: [
    {
      type: "Vase en céramique oriental ou populaire",
      low: "$40–150",
      typical: "$150–800",
      high: "$800–5,000+",
      note: "Monte avec la peinture à la main, l’âge, les marques, la provenance et la rareté du décor.",
    },
    {
      type: "Vase en porcelaine européenne marqué",
      low: "$300–1,500",
      typical: "$1,500–15,000",
      high: "$15,000–150,000+",
      note: "Les manufactures importantes comme Meissen ou Sèvres peuvent atteindre des prix d’enchères très élevés.",
    },
    {
      type: "Vase en cristal signé",
      low: "$150–700",
      typical: "$700–8,000",
      high: "$8,000–80,000+",
      note: "Dépend de la maison comme Baccarat ou Lalique, de la signature, de la rareté et de l’état.",
    },
    {
      type: "Verre artistique ou Murano documenté",
      low: "$100–500",
      typical: "$500–10,000",
      high: "$10,000–100,000+",
      note: "La documentation, l’artiste, la rareté, la couleur et la technique peuvent augmenter fortement le prix.",
    },
    {
      type: "Vase chinois ou asiatique ancien documenté",
      low: "$500–5,000",
      typical: "$5,000–50,000",
      high: "$50,000–500,000+",
      note: "Une période importante, une provenance solide et un excellent état peuvent produire des résultats d’enchères très élevés.",
    },
  ],

  indicatorKicker: "MOVING MARKET INDICATOR",
  indicatorTitle: "Indicateur mobile du marché des vases",
  indicatorText:
    "L’indicateur visualise la force approximative de la demande selon le type de vase. Il s’agit d’un guide visuel, pas de données de marché en direct.",
  bars: [
    { label: "Porcelaine marquée", value: 88, range: "$1,500–15,000" },
    { label: "Cristal signé", value: 78, range: "$700–8,000" },
    { label: "Céramique orientale", value: 58, range: "$150–800" },
    { label: "Verre artistique documenté", value: 82, range: "$500–10,000" },
  ],

  disclaimer:
    "Remarque : les prix des vases varient fortement selon le marché local, la manufacture, la marque, l’état, la provenance et le niveau de documentation. Cette page n’est pas un certificat d’authenticité ni un prix de vente final.",
},
  fa: {} as PageCopy,
  es: {} as PageCopy,
  tr: {} as PageCopy,
  hi: {} as PageCopy,
};

const fallbackCopies: Partial<Record<Locale, Locale>> = {
  fr: "en",
  fa: "ar",
  es: "en",
  tr: "en",
  hi: "en",
};

function getCopy(locale: Locale): PageCopy {
  const current = copyByLocale[locale];
  if (current && current.title) return current;

  const fallbackLocale = fallbackCopies[locale] ?? "en";
  return copyByLocale[fallbackLocale];
}

export default function VasesKnowledgePage() {
  const [locale, setLocale] = useState<Locale>("ar");
  const copy = getCopy(locale);
  const isRtl = copy.dir === "rtl";

  return (
    <>
      <KishibTopbar locale={locale} onLocaleChange={setLocale} />

      <main dir={copy.dir} className="min-h-screen bg-white text-black">
        <section className="relative min-h-[520px] overflow-hidden bg-black text-white sm:min-h-[620px]">
          <img
            src="/kishib/items/vases.jpg"
            alt={copy.title}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50" />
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

        <section className="px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
          <div
            className={[
              "mx-auto flex max-w-7xl flex-col gap-10 lg:items-start",
              isRtl ? "lg:flex-row-reverse" : "lg:flex-row",
            ].join(" ")}
          >
            <article
              className={[
                "w-full lg:w-[58%]",
                isRtl ? "text-right" : "text-left",
              ].join(" ")}
            >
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

        <DarkCardsSection
          kicker={copy.marksKicker}
          title={copy.marksTitle}
          intro={copy.marksIntro}
          cards={copy.marks}
          isRtl={isRtl}
        />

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

        <LightCardsSection
          kicker={copy.sizesKicker}
          title={copy.sizesTitle}
          intro={copy.sizesIntro}
          cards={copy.sizes}
          isRtl={isRtl}
        />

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

                    <div className={isRtl ? "text-right" : "text-left"}>
  <p className="text-[10px] font-bold text-black/35">
    {isRtl ? "سعر تقريبي" : "Estimated range"}
  </p>

  <p className="mt-1 text-sm font-black text-black sm:text-base">
    {row.priceRange}
  </p>
</div>

                    <p className="mt-1 text-[11px] text-black/42">
                      {row.period}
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
                        className="kishib-era-bar h-full rounded-full bg-black"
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
                    <p className="text-sm font-black sm:text-base">
                      {row.type}
                    </p>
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
                        <span className="font-black text-white">
                          {bar.label}
                        </span>
                      </div>

                      <div className="h-3 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="kishib-vase-bar h-full rounded-full bg-white"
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

        <KishibFooter locale={locale} />
      </main>

      <style>{`
        @keyframes vaseMarketFill {
          0% {
            width: 8%;
            opacity: 0.35;
          }
          65% {
            width: var(--target);
            opacity: 1;
          }
          100% {
            width: var(--target);
            opacity: 1;
          }
        }

        .kishib-vase-bar {
          width: 8%;
          animation: vaseMarketFill 1.6s ease-out forwards;
          animation-delay: var(--delay);
        }


                @keyframes eraValueFill {
          0% {
            width: 8%;
            opacity: 0.35;
          }
          65% {
            width: var(--target);
            opacity: 1;
          }
          100% {
            width: var(--target);
            opacity: 1;
          }
        }

        .kishib-era-bar {
          width: 8%;
          animation: eraValueFill 1.45s ease-out forwards;
          animation-delay: var(--delay);
        }
          
      `}</style>
    </>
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
  cards: { title: string; text: string }[];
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
  cards: { title: string; text: string }[];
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