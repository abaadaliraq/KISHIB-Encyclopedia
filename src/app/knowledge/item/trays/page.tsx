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
  materials: {
    title: string;
    text: string;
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
  bars: {
    label: string;
    value: number;
    range: string;
  }[];

  disclaimer: string;
};

const copyByLocale: Record<Locale, PageCopy> = {
  ar: {
    dir: "rtl",
    heroKicker: "KISHIB KNOWLEDGE",
    title: "الصواني والأواني",
    heroText:
      "الصواني ليست مجرد أدوات تقديم. في كثير من الثقافات كانت جزءاً من الضيافة، الطقوس، الزينة المنزلية، والهدايا الرسمية. قيمتها لا تعتمد على الشكل فقط، بل على المادة، العمر، الحفر، الحالة، والندرة.",
    priceButton: "شاهد مؤشر الأسعار",
    backButton: "العودة للموسوعة",

    historyKicker: "ORIGIN & HISTORY",
    historyTitle: "متى ظهرت الصواني وما أصلها؟",
    historyParagraphs: [
      "الصواني ظهرت بوظائف متعددة منذ العصور القديمة، لكنها أخذت حضوراً واضحاً في البيوت والأسواق الشرقية مع تطور الضيافة وصناعة المعادن. في مناطق مثل العراق، بلاد الشام، فارس، الأناضول، والهند، أصبحت الصينية قطعة عملية وزخرفية في نفس الوقت.",
      "الصواني المعدنية، خصوصاً النحاس والفضة، ارتبطت بالمجالس والضيافة والقهوة والشاي. أما الصواني الخزفية أو البورسلان فغالباً دخلت ضمن التأثيرات التجارية والفنية القادمة من الصين وأوروبا وورش الشرق الأوسط.",
      "لا يمكن تحديد أصل الصينية من الزخرفة فقط. بعض الزخارف العثمانية والفارسية والشامية متداخلة، لذلك يحتاج الحكم إلى فحص المادة، طريقة الصناعة، الختم، نمط الحفر، والباتينا.",
    ],

    quickKicker: "QUICK READING",
    quickTitle: "كيف تميز الصينية المهمة؟",
    quickNote:
      "لا تعتمد على الصورة وحدها. الصواني خصوصاً تحتاج صور للحواف، الظهر، السماكة، الختم، وآثار الاستخدام.",
    valueFactors: [
      "العمر والفترة التاريخية",
      "المادة والوزن والسماكة",
      "الحفر اليدوي أو الزخرفة",
      "وجود ختم أو توقيع",
      "الحالة والترميم والتنظيف",
      "المصدر أو التوثيق أو مرجع البيع",
    ],

    materialsKicker: "MATERIALS",
    materialsTitle: "من أي مواد تُصنع الصواني؟",
    materialsIntro:
      "المادة هي أول مفتاح للسعر. نفس الشكل قد يكون عادياً إذا كان معدنياً حديثاً، وقد يصبح مهماً إذا كان فضة مختومة أو نحاساً قديماً بحفر يدوي وتوثيق جيد.",
    materials: [
      {
        title: "النحاس",
        text: "الأكثر شيوعاً في الصواني الشرقية. يظهر غالباً مع الحفر اليدوي أو الطرق أو الزخارف النباتية والهندسية.",
      },
      {
        title: "الفضة",
        text: "أعلى قيمة عند وجود ختم أو عيار واضح. السعر يتأثر بالوزن، العيار، الصانع، والحالة.",
      },
      {
        title: "البرونز والنحاس الأصفر",
        text: "يظهر في بعض القطع الزخرفية أو الطقسية. يحتاج فحص اللون، الوزن، ونمط التأكسد.",
      },
      {
        title: "الخزف والبورسلان",
        text: "قيمة القطعة تعتمد على المصنع، الرسم اليدوي، الختم، بلد المنشأ، وحالة الحواف.",
      },
      {
        title: "الزجاج والكريستال",
        text: "أقل شيوعاً كصواني تراثية، لكن بعض القطع الفاخرة أو الأوروبية قد تكون مطلوبة.",
      },
    ],

    pricesKicker: "PRICE INDEX",
    pricesTitle: "مؤشر سوق الصواني",
    pricesIntro:
      "هذه الأرقام ليست تقييماً نهائياً، بل قراءة سوقية تقريبية. السعر الحقيقي يتغير حسب العمر، المادة، الختم، الضرر، الترميم، المقاس، الوزن، والمصدر.",
    conditionLabel: "يتغير حسب الفحص والحالة والتوثيق",
    lowLabel: "منخفض",
    typicalLabel: "معتاد",
    highLabel: "عالي",
    priceRows: [
      {
        type: "صينية نحاس شرقية عادية",
        low: "$40–120",
        typical: "$120–350",
        high: "$350+",
        note: "ترتفع مع الحفر اليدوي، الحجم الكبير، والباتينا الطبيعية.",
      },
      {
        type: "صينية نحاس عثمانية أو فارسية الطابع",
        low: "$150–400",
        typical: "$400–1,200",
        high: "$1,200+",
        note: "تعتمد على العمر، جودة النقش، الندرة، والتوثيق.",
      },
      {
        type: "صينية فضة أو مطعّمة بالفضة",
        low: "$200–700",
        typical: "$700–2,500",
        high: "$2,500+",
        note: "الوزن، العيار، الختم، والصانع عوامل حاسمة.",
      },
      {
        type: "صينية بورسلان أو خزف مزخرف",
        low: "$60–200",
        typical: "$200–800",
        high: "$800+",
        note: "الختم، المصنع، الرسم اليدوي، والكسر تغيّر السعر.",
      },
    ],

    indicatorKicker: "MOVING MARKET INDICATOR",
    indicatorTitle: "مؤشر متحرك لسوق الصواني",
    indicatorText:
      "المؤشر يوضح قوة الطلب التقريبية حسب نوع الصينية. الحركة هنا للتصوير البصري وليست قراءة مباشرة من سوق حي.",
    bars: [
      { label: "نحاس شرقي", value: 68, range: "$120–350" },
      { label: "فضة مختومة", value: 86, range: "$700–2,500" },
      { label: "بورسلان مزخرف", value: 52, range: "$200–800" },
      { label: "قطع نادرة موثقة", value: 94, range: "$1,200+" },
    ],

    disclaimer:
      "تنبيه: أسعار الصواني تختلف جداً حسب السوق المحلي، العرض والطلب، المصدر، ودرجة التوثيق. لا تعتبر هذه الصفحة شهادة أصالة أو سعر بيع نهائي.",
  },

  en: {
    dir: "ltr",
    heroKicker: "KISHIB KNOWLEDGE",
    title: "Trays & Vessels",
    heroText:
      "Trays are not just serving objects. Across many cultures, they became part of hospitality, rituals, home decoration, and formal gifts. Their value depends on material, age, engraving, condition, and rarity.",
    priceButton: "View price index",
    backButton: "Back to encyclopedia",

    historyKicker: "ORIGIN & HISTORY",
    historyTitle: "When did trays appear, and where did they come from?",
    historyParagraphs: [
      "Trays appeared in many forms since ancient times, but became especially visible in homes and eastern markets as hospitality culture and metalwork developed.",
      "Metal trays, especially copper and silver, were connected with gatherings, coffee, tea, and formal serving. Ceramic and porcelain trays often reflect trade and artistic influence from China, Europe, and regional workshops.",
      "Origin cannot be judged from decoration alone. Ottoman, Persian, Levantine, and regional styles often overlap, so material, construction, marks, engraving style, and patina must be examined.",
    ],

    quickKicker: "QUICK READING",
    quickTitle: "How do you identify an important tray?",
    quickNote:
      "Do not rely on one photo. Trays need clear images of edges, back side, thickness, marks, and signs of use.",
    valueFactors: [
      "Age and historical period",
      "Material, weight, and thickness",
      "Hand engraving or decoration",
      "Marks or signatures",
      "Condition, repair, and cleaning",
      "Source, provenance, or sale reference",
    ],

    materialsKicker: "MATERIALS",
    materialsTitle: "What materials are trays made from?",
    materialsIntro:
      "Material is the first key to value. The same shape may be ordinary if modern, but important if it is marked silver or old copper with hand engraving and good provenance.",
    materials: [
      {
        title: "Copper",
        text: "Common in eastern trays, often with hand engraving, hammering, or geometric and floral decoration.",
      },
      {
        title: "Silver",
        text: "Higher value when marks or purity are clear. Weight, maker, purity, and condition matter.",
      },
      {
        title: "Bronze & brass",
        text: "Used in decorative or ceremonial pieces. Color, weight, and oxidation pattern need inspection.",
      },
      {
        title: "Ceramic & porcelain",
        text: "Value depends on maker, hand painting, marks, country of origin, and edge condition.",
      },
      {
        title: "Glass & crystal",
        text: "Less common as heritage trays, but some luxury or European examples may be collectible.",
      },
    ],

    pricesKicker: "PRICE INDEX",
    pricesTitle: "Tray market index",
    pricesIntro:
      "These figures are not final valuations. They are indicative market readings. Actual value changes by age, material, marks, damage, restoration, size, weight, and provenance.",
    conditionLabel: "Changes by inspection and condition",
    lowLabel: "Low",
    typicalLabel: "Typical",
    highLabel: "High",
    priceRows: [
      {
        type: "Standard eastern copper tray",
        low: "$40–120",
        typical: "$120–350",
        high: "$350+",
        note: "Higher with hand engraving, large size, and natural patina.",
      },
      {
        type: "Ottoman or Persian-style copper tray",
        low: "$150–400",
        typical: "$400–1,200",
        high: "$1,200+",
        note: "Depends on age, engraving quality, rarity, and documentation.",
      },
      {
        type: "Silver or silver-inlaid tray",
        low: "$200–700",
        typical: "$700–2,500",
        high: "$2,500+",
        note: "Weight, purity, marks, and maker are critical.",
      },
      {
        type: "Decorated porcelain or ceramic tray",
        low: "$60–200",
        typical: "$200–800",
        high: "$800+",
        note: "Maker marks, hand painting, and cracks change value.",
      },
    ],

    indicatorKicker: "MOVING MARKET INDICATOR",
    indicatorTitle: "Moving tray market indicator",
    indicatorText:
      "The indicator visualizes approximate demand strength by tray type. This is a visual guide, not live market data.",
    bars: [
      { label: "Eastern copper", value: 68, range: "$120–350" },
      { label: "Marked silver", value: 86, range: "$700–2,500" },
      { label: "Decorated porcelain", value: 52, range: "$200–800" },
      { label: "Rare documented pieces", value: 94, range: "$1,200+" },
    ],

    disclaimer:
      "Note: tray prices vary by local market, supply and demand, source, and documentation. This page is not a certificate of authenticity or a final selling price.",
  },

  fr: {
    dir: "ltr",
    heroKicker: "KISHIB KNOWLEDGE",
    title: "Plateaux et récipients",
    heroText:
      "Les plateaux ne sont pas de simples objets de service. Dans plusieurs cultures, ils sont liés à l’hospitalité, aux rituels, à la décoration et aux cadeaux officiels.",
    priceButton: "Voir l’indice des prix",
    backButton: "Retour à l’encyclopédie",

    historyKicker: "ORIGIN & HISTORY",
    historyTitle: "Quand les plateaux sont-ils apparus ?",
    historyParagraphs: [
      "Les plateaux existent depuis l’Antiquité sous différentes formes, mais leur rôle est devenu plus visible avec le développement de l’hospitalité et du travail du métal.",
      "Les plateaux en cuivre et en argent sont liés aux salons, au café, au thé et au service formel. Les pièces en porcelaine reflètent souvent des influences commerciales et artistiques.",
      "L’origine ne se détermine pas par le décor seul. Il faut examiner la matière, la fabrication, les marques, le style de gravure et la patine.",
    ],

    quickKicker: "QUICK READING",
    quickTitle: "Comment reconnaître un plateau important ?",
    quickNote:
      "Une seule image ne suffit pas. Il faut voir les bords, le dos, l’épaisseur, les marques et les traces d’usage.",
    valueFactors: [
      "Âge et période",
      "Matière, poids et épaisseur",
      "Gravure ou décor manuel",
      "Marques ou signatures",
      "État, réparation et nettoyage",
      "Source ou référence de vente",
    ],

    materialsKicker: "MATERIALS",
    materialsTitle: "De quelles matières sont faits les plateaux ?",
    materialsIntro:
      "La matière est la première clé de valeur. Un plateau peut être ordinaire ou important selon le métal, les marques et la qualité du travail.",
    materials: [
      { title: "Cuivre", text: "Très courant dans les plateaux orientaux, souvent gravé ou martelé." },
      { title: "Argent", text: "Plus précieux avec poinçon, titre clair, poids et bon état." },
      { title: "Bronze et laiton", text: "Présent dans des pièces décoratives ou cérémonielles." },
      { title: "Céramique et porcelaine", text: "Valeur liée au fabricant, au décor, aux marques et à l’état." },
      { title: "Verre et cristal", text: "Moins courant, mais certaines pièces luxueuses peuvent être recherchées." },
    ],

    pricesKicker: "PRICE INDEX",
    pricesTitle: "Indice du marché des plateaux",
    pricesIntro:
      "Ces chiffres sont indicatifs. La valeur réelle varie selon l’âge, la matière, les marques, l’état, la taille, le poids et la provenance.",
    conditionLabel: "Change selon examen et état",
    lowLabel: "Bas",
    typicalLabel: "Habituel",
    highLabel: "Élevé",
    priceRows: [
      { type: "Plateau oriental en cuivre", low: "$40–120", typical: "$120–350", high: "$350+", note: "Monte avec gravure manuelle, grande taille et patine naturelle." },
      { type: "Plateau cuivre style ottoman ou persan", low: "$150–400", typical: "$400–1,200", high: "$1,200+", note: "Dépend de l’âge, de la gravure, de la rareté et des preuves." },
      { type: "Plateau en argent ou incrusté", low: "$200–700", typical: "$700–2,500", high: "$2,500+", note: "Poids, titre, poinçon et fabricant sont essentiels." },
      { type: "Plateau porcelaine décoré", low: "$60–200", typical: "$200–800", high: "$800+", note: "Marque, peinture manuelle et fissures changent la valeur." },
    ],

    indicatorKicker: "MOVING MARKET INDICATOR",
    indicatorTitle: "Indicateur mobile du marché",
    indicatorText:
      "Indicateur visuel de la demande approximative par type de plateau, non basé sur un marché en direct.",
    bars: [
      { label: "Cuivre oriental", value: 68, range: "$120–350" },
      { label: "Argent poinçonné", value: 86, range: "$700–2,500" },
      { label: "Porcelaine décorée", value: 52, range: "$200–800" },
      { label: "Pièces rares documentées", value: 94, range: "$1,200+" },
    ],

    disclaimer:
      "Les prix varient selon le marché local, la source et la documentation. Cette page n’est pas un certificat d’authenticité.",
  },

  fa: {
    dir: "rtl",
    heroKicker: "KISHIB KNOWLEDGE",
    title: "سینی‌ها و ظروف",
    heroText:
      "سینی‌ها فقط ابزار پذیرایی نیستند. در بسیاری از فرهنگ‌ها بخشی از مهمان‌نوازی، آیین‌ها، تزئین خانه و هدیه‌های رسمی بوده‌اند.",
    priceButton: "مشاهده شاخص قیمت",
    backButton: "بازگشت به دانشنامه",

    historyKicker: "ORIGIN & HISTORY",
    historyTitle: "سینی‌ها از چه زمانی پدیدار شدند؟",
    historyParagraphs: [
      "سینی‌ها از دوران کهن با کارکردهای مختلف وجود داشته‌اند، اما با رشد فرهنگ پذیرایی و صنعت فلزکاری حضور روشن‌تری پیدا کردند.",
      "سینی‌های فلزی، به‌ویژه مس و نقره، با مجلس، قهوه، چای و پذیرایی رسمی پیوند داشته‌اند.",
      "خاستگاه سینی تنها از تزئینات مشخص نمی‌شود. ماده، ساخت، مهر، سبک حکاکی و پتینه باید بررسی شود.",
    ],

    quickKicker: "QUICK READING",
    quickTitle: "چگونه سینی مهم را تشخیص دهیم؟",
    quickNote:
      "به یک عکس تکی اعتماد نکنید. لبه‌ها، پشت، ضخامت، مهر و آثار استفاده باید دیده شود.",
    valueFactors: [
      "قدمت و دوره تاریخی",
      "ماده، وزن و ضخامت",
      "حکاکی یا تزئین دستی",
      "مهر یا امضا",
      "وضعیت، مرمت و تمیزکاری",
      "منبع یا مرجع فروش",
    ],

    materialsKicker: "MATERIALS",
    materialsTitle: "سینی‌ها از چه موادی ساخته می‌شوند؟",
    materialsIntro:
      "ماده نخستین کلید ارزش است. یک شکل مشابه می‌تواند معمولی یا ارزشمند باشد.",
    materials: [
      { title: "مس", text: "رایج در سینی‌های شرقی، اغلب با حکاکی یا چکش‌کاری." },
      { title: "نقره", text: "با مهر و عیار مشخص ارزش بالاتری دارد." },
      { title: "برنز و برنج", text: "در برخی قطعات تزئینی یا آیینی دیده می‌شود." },
      { title: "سرامیک و چینی", text: "ارزش به سازنده، نقاشی، مهر و وضعیت بستگی دارد." },
      { title: "شیشه و کریستال", text: "کمتر رایج، اما بعضی نمونه‌های لوکس ارزشمندند." },
    ],

    pricesKicker: "PRICE INDEX",
    pricesTitle: "شاخص بازار سینی‌ها",
    pricesIntro:
      "این ارقام ارزش‌گذاری نهایی نیستند. قیمت واقعی به قدمت، ماده، مهر، آسیب، مرمت، اندازه، وزن و منبع بستگی دارد.",
    conditionLabel: "وابسته به بررسی و وضعیت",
    lowLabel: "پایین",
    typicalLabel: "معمول",
    highLabel: "بالا",
    priceRows: [
      { type: "سینی مسی شرقی معمولی", low: "$40–120", typical: "$120–350", high: "$350+", note: "با حکاکی دستی، اندازه بزرگ و پتینه طبیعی افزایش می‌یابد." },
      { type: "سینی مسی سبک عثمانی یا ایرانی", low: "$150–400", typical: "$400–1,200", high: "$1,200+", note: "به قدمت، کیفیت حکاکی، کمیابی و مستندات وابسته است." },
      { type: "سینی نقره یا نقره‌کوب", low: "$200–700", typical: "$700–2,500", high: "$2,500+", note: "وزن، عیار، مهر و سازنده عوامل اصلی‌اند." },
      { type: "سینی چینی یا سرامیکی تزئینی", low: "$60–200", typical: "$200–800", high: "$800+", note: "مهر، سازنده، نقاشی دستی و شکستگی ارزش را تغییر می‌دهند." },
    ],

    indicatorKicker: "MOVING MARKET INDICATOR",
    indicatorTitle: "شاخص متحرک بازار سینی‌ها",
    indicatorText:
      "این شاخص قدرت تقریبی تقاضا را نشان می‌دهد و داده زنده بازار نیست.",
    bars: [
      { label: "مس شرقی", value: 68, range: "$120–350" },
      { label: "نقره مهرخورده", value: 86, range: "$700–2,500" },
      { label: "چینی تزئینی", value: 52, range: "$200–800" },
      { label: "قطعات کمیاب مستند", value: 94, range: "$1,200+" },
    ],

    disclaimer:
      "قیمت‌ها با بازار محلی، منبع و مستندات تغییر می‌کنند. این صفحه گواهی اصالت یا قیمت فروش قطعی نیست.",
  },

  es: {
    dir: "ltr",
    heroKicker: "KISHIB KNOWLEDGE",
    title: "Bandejas y recipientes",
    heroText:
      "Las bandejas no son solo objetos de servicio. En muchas culturas formaron parte de la hospitalidad, los rituales, la decoración y los regalos formales.",
    priceButton: "Ver índice de precios",
    backButton: "Volver a la enciclopedia",

    historyKicker: "ORIGIN & HISTORY",
    historyTitle: "¿Cuándo aparecieron las bandejas?",
    historyParagraphs: [
      "Las bandejas aparecieron desde épocas antiguas en distintas funciones, pero tuvieron gran presencia con el desarrollo de la hospitalidad y la metalurgia.",
      "Las bandejas de cobre y plata se vinculan con reuniones, café, té y servicio formal.",
      "El origen no se define solo por la decoración. Hay que revisar material, fabricación, marcas, grabado y pátina.",
    ],

    quickKicker: "QUICK READING",
    quickTitle: "¿Cómo reconocer una bandeja importante?",
    quickNote:
      "No basta una foto. Se necesitan imágenes de bordes, reverso, grosor, marcas y uso.",
    valueFactors: [
      "Edad y período",
      "Material, peso y grosor",
      "Grabado o decoración manual",
      "Marcas o firmas",
      "Estado, reparación y limpieza",
      "Fuente o referencia de venta",
    ],

    materialsKicker: "MATERIALS",
    materialsTitle: "¿De qué materiales se hacen?",
    materialsIntro:
      "El material es la primera clave del valor. La misma forma puede ser común o valiosa según metal, marcas y calidad.",
    materials: [
      { title: "Cobre", text: "Común en bandejas orientales, con grabado o martillado." },
      { title: "Plata", text: "Mayor valor si tiene marca, pureza clara, peso y buen estado." },
      { title: "Bronce y latón", text: "Aparece en piezas decorativas o ceremoniales." },
      { title: "Cerámica y porcelana", text: "Depende del fabricante, pintura, marcas y estado." },
      { title: "Vidrio y cristal", text: "Menos común, pero algunas piezas finas son coleccionables." },
    ],

    pricesKicker: "PRICE INDEX",
    pricesTitle: "Índice de mercado de bandejas",
    pricesIntro:
      "Estos valores no son tasación final. Cambian según edad, material, marcas, daño, restauración, tamaño, peso y procedencia.",
    conditionLabel: "Cambia por inspección y estado",
    lowLabel: "Bajo",
    typicalLabel: "Habitual",
    highLabel: "Alto",
    priceRows: [
      { type: "Bandeja oriental de cobre", low: "$40–120", typical: "$120–350", high: "$350+", note: "Sube con grabado manual, tamaño y pátina natural." },
      { type: "Bandeja estilo otomano o persa", low: "$150–400", typical: "$400–1,200", high: "$1,200+", note: "Depende de edad, grabado, rareza y documentación." },
      { type: "Bandeja de plata o incrustada", low: "$200–700", typical: "$700–2,500", high: "$2,500+", note: "Peso, pureza, marca y fabricante son claves." },
      { type: "Bandeja de porcelana decorada", low: "$60–200", typical: "$200–800", high: "$800+", note: "Marca, pintura manual y grietas cambian el valor." },
    ],

    indicatorKicker: "MOVING MARKET INDICATOR",
    indicatorTitle: "Indicador móvil del mercado",
    indicatorText:
      "Visualiza la demanda aproximada por tipo de bandeja. No es dato de mercado en vivo.",
    bars: [
      { label: "Cobre oriental", value: 68, range: "$120–350" },
      { label: "Plata marcada", value: 86, range: "$700–2,500" },
      { label: "Porcelana decorada", value: 52, range: "$200–800" },
      { label: "Piezas raras documentadas", value: 94, range: "$1,200+" },
    ],

    disclaimer:
      "Los precios varían por mercado local, fuente y documentación. Esta página no es certificado de autenticidad.",
  },

  tr: {
    dir: "ltr",
    heroKicker: "KISHIB KNOWLEDGE",
    title: "Tepsiler ve kaplar",
    heroText:
      "Tepsiler yalnızca servis objeleri değildir. Birçok kültürde misafirperverlik, ritüel, ev dekorasyonu ve resmi hediyelerin parçası olmuştur.",
    priceButton: "Fiyat endeksini gör",
    backButton: "Ansiklopediye dön",

    historyKicker: "ORIGIN & HISTORY",
    historyTitle: "Tepsiler ne zaman ortaya çıktı?",
    historyParagraphs: [
      "Tepsiler antik dönemlerden beri farklı işlevlerle görülür; ancak misafirperverlik ve metal işçiliği geliştikçe daha belirgin hale gelmiştir.",
      "Bakır ve gümüş tepsiler kahve, çay, toplantılar ve resmi servisle bağlantılıdır.",
      "Köken yalnızca süsleme ile anlaşılmaz. Malzeme, üretim, işaretler, gravür ve patina incelenmelidir.",
    ],

    quickKicker: "QUICK READING",
    quickTitle: "Önemli bir tepsi nasıl anlaşılır?",
    quickNote:
      "Tek fotoğraf yeterli değildir. Kenar, arka yüz, kalınlık, işaretler ve kullanım izleri görülmelidir.",
    valueFactors: [
      "Yaş ve dönem",
      "Malzeme, ağırlık ve kalınlık",
      "El gravürü veya süsleme",
      "Damga veya imza",
      "Kondisyon, onarım ve temizlik",
      "Kaynak veya satış referansı",
    ],

    materialsKicker: "MATERIALS",
    materialsTitle: "Tepsiler hangi malzemelerden yapılır?",
    materialsIntro:
      "Malzeme değerin ilk anahtarıdır. Aynı form, malzeme ve işçilikle sıradan ya da önemli olabilir.",
    materials: [
      { title: "Bakır", text: "Doğu tepsilerinde yaygın; gravür veya dövme ile görülür." },
      { title: "Gümüş", text: "Damga, ayar, ağırlık ve kondisyonla daha değerli olur." },
      { title: "Bronz ve pirinç", text: "Dekoratif veya törensel parçalarda görülür." },
      { title: "Seramik ve porselen", text: "Üretici, el boyama, işaret ve kondisyon önemlidir." },
      { title: "Cam ve kristal", text: "Daha az yaygın; bazı lüks örnekler koleksiyonluktur." },
    ],

    pricesKicker: "PRICE INDEX",
    pricesTitle: "Tepsi piyasa endeksi",
    pricesIntro:
      "Bu rakamlar kesin değerleme değildir. Yaş, malzeme, işaret, hasar, restorasyon, ölçü, ağırlık ve kaynağa göre değişir.",
    conditionLabel: "İnceleme ve kondisyona göre değişir",
    lowLabel: "Düşük",
    typicalLabel: "Normal",
    highLabel: "Yüksek",
    priceRows: [
      { type: "Standart doğu bakır tepsisi", low: "$40–120", typical: "$120–350", high: "$350+", note: "El gravürü, büyük ölçü ve doğal patina ile yükselir." },
      { type: "Osmanlı veya Fars tarzı bakır tepsi", low: "$150–400", typical: "$400–1,200", high: "$1,200+", note: "Yaş, gravür kalitesi, nadirlik ve belgeye bağlıdır." },
      { type: "Gümüş veya gümüş kakma tepsi", low: "$200–700", typical: "$700–2,500", high: "$2,500+", note: "Ağırlık, ayar, damga ve üretici kritiktir." },
      { type: "Dekorlu porselen tepsi", low: "$60–200", typical: "$200–800", high: "$800+", note: "Marka, el boyama ve çatlaklar değeri değiştirir." },
    ],

    indicatorKicker: "MOVING MARKET INDICATOR",
    indicatorTitle: "Hareketli piyasa göstergesi",
    indicatorText:
      "Tepsi türüne göre yaklaşık talebi görselleştirir. Canlı piyasa verisi değildir.",
    bars: [
      { label: "Doğu bakır", value: 68, range: "$120–350" },
      { label: "Damgalı gümüş", value: 86, range: "$700–2,500" },
      { label: "Dekorlu porselen", value: 52, range: "$200–800" },
      { label: "Belgeli nadir parçalar", value: 94, range: "$1,200+" },
    ],

    disclaimer:
      "Fiyatlar yerel piyasa, kaynak ve belgeye göre değişir. Bu sayfa özgünlük sertifikası değildir.",
  },

  hi: {
    dir: "ltr",
    heroKicker: "KISHIB KNOWLEDGE",
    title: "ट्रे और बर्तन",
    heroText:
      "ट्रे केवल परोसने की वस्तु नहीं हैं। कई संस्कृतियों में वे आतिथ्य, रस्मों, सजावट और औपचारिक उपहारों का हिस्सा रही हैं।",
    priceButton: "मूल्य सूचक देखें",
    backButton: "ज्ञानकोश पर लौटें",

    historyKicker: "ORIGIN & HISTORY",
    historyTitle: "ट्रे कब दिखाई दीं?",
    historyParagraphs: [
      "ट्रे प्राचीन समय से अलग-अलग कार्यों में उपयोग होती रही हैं, लेकिन आतिथ्य और धातु-कला के विकास के साथ उनकी उपस्थिति बढ़ी।",
      "तांबे और चाँदी की ट्रे सभा, कॉफी, चाय और औपचारिक सेवा से जुड़ी रही हैं।",
      "मूल केवल सजावट से नहीं समझा जाता। सामग्री, निर्माण, चिह्न, नक्काशी और पाटिना देखना ज़रूरी है।",
    ],

    quickKicker: "QUICK READING",
    quickTitle: "महत्वपूर्ण ट्रे कैसे पहचानें?",
    quickNote:
      "सिर्फ एक फोटो पर भरोसा न करें। किनारे, पीछे का भाग, मोटाई, चिह्न और उपयोग के निशान देखें।",
    valueFactors: [
      "आयु और काल",
      "सामग्री, वजन और मोटाई",
      "हाथ की नक्काशी या सजावट",
      "मुहर या हस्ताक्षर",
      "स्थिति, मरम्मत और सफाई",
      "स्रोत या बिक्री संदर्भ",
    ],

    materialsKicker: "MATERIALS",
    materialsTitle: "ट्रे किन सामग्रियों से बनती हैं?",
    materialsIntro:
      "सामग्री मूल्य की पहली कुंजी है। समान आकार सामग्री और कारीगरी के अनुसार सामान्य या महत्वपूर्ण हो सकता है।",
    materials: [
      { title: "तांबा", text: "पूर्वी ट्रे में आम, अक्सर हाथ की नक्काशी या हथौड़े के काम के साथ।" },
      { title: "चाँदी", text: "मुहर, शुद्धता, वजन और स्थिति से अधिक मूल्यवान।" },
      { title: "कांसा और पीतल", text: "सजावटी या रस्मी वस्तुओं में दिखता है।" },
      { title: "सिरेमिक और चीनी मिट्टी", text: "निर्माता, पेंटिंग, निशान और स्थिति पर निर्भर।" },
      { title: "काँच और क्रिस्टल", text: "कम आम, लेकिन कुछ उत्कृष्ट नमूने संग्रहणीय हैं।" },
    ],

    pricesKicker: "PRICE INDEX",
    pricesTitle: "ट्रे बाज़ार सूचक",
    pricesIntro:
      "ये अंतिम मूल्यांकन नहीं हैं। वास्तविक मूल्य आयु, सामग्री, निशान, क्षति, मरम्मत, आकार, वजन और स्रोत से बदलता है।",
    conditionLabel: "जाँच और स्थिति पर निर्भर",
    lowLabel: "कम",
    typicalLabel: "सामान्य",
    highLabel: "उच्च",
    priceRows: [
      { type: "पूर्वी तांबे की ट्रे", low: "$40–120", typical: "$120–350", high: "$350+", note: "हाथ की नक्काशी, बड़ा आकार और प्राकृतिक पाटिना से बढ़ता है।" },
      { type: "ओटोमन या फ़ारसी शैली ट्रे", low: "$150–400", typical: "$400–1,200", high: "$1,200+", note: "आयु, नक्काशी, दुर्लभता और दस्तावेज़ पर निर्भर।" },
      { type: "चाँदी या चाँदी जड़ी ट्रे", low: "$200–700", typical: "$700–2,500", high: "$2,500+", note: "वजन, शुद्धता, मुहर और निर्माता अहम हैं।" },
      { type: "सजावटी पोर्सिलेन ट्रे", low: "$60–200", typical: "$200–800", high: "$800+", note: "निर्माता, हाथ की पेंटिंग और दरारें मूल्य बदलती हैं।" },
    ],

    indicatorKicker: "MOVING MARKET INDICATOR",
    indicatorTitle: "चलता हुआ बाज़ार संकेतक",
    indicatorText:
      "यह ट्रे प्रकार के अनुसार अनुमानित मांग दिखाता है। यह लाइव बाज़ार डेटा नहीं है।",
    bars: [
      { label: "पूर्वी तांबा", value: 68, range: "$120–350" },
      { label: "मुहरदार चाँदी", value: 86, range: "$700–2,500" },
      { label: "सजावटी पोर्सिलेन", value: 52, range: "$200–800" },
      { label: "दुर्लभ दस्तावेज़ित वस्तुएँ", value: 94, range: "$1,200+" },
    ],

    disclaimer:
      "मूल्य स्थानीय बाज़ार, स्रोत और दस्तावेज़ पर बदलते हैं। यह पृष्ठ प्रमाणपत्र नहीं है।",
  },
};

export default function TraysKnowledgePage() {
  const [locale, setLocale] = useState<Locale>("ar");
  const copy = copyByLocale[locale] ?? copyByLocale.ar;
  const isRtl = copy.dir === "rtl";

  return (
    <>
      <KishibTopbar locale={locale} onLocaleChange={setLocale} />

      <main dir={copy.dir} className="min-h-screen bg-white text-black">
        <section className="relative min-h-[520px] overflow-hidden bg-black text-white sm:min-h-[620px]">
          <img
            src="/kishib/items/trays.jpg"
            alt={copy.title}
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/48" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
          <div
            className={[
              "absolute inset-0",
              isRtl
                ? "bg-gradient-to-l from-black/82 via-black/44 to-transparent"
                : "bg-gradient-to-r from-black/82 via-black/44 to-transparent",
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

              <div
                className={[
                  "mt-8 flex flex-wrap gap-3",
                  isRtl ? "justify-start" : "justify-start",
                ].join(" ")}
              >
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

        <section className="bg-black px-5 py-14 text-white sm:px-8 lg:px-10 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
              <div className={isRtl ? "text-right" : "text-left"}>
                <p className="mb-2 text-[11px] font-bold tracking-[0.22em] text-white/38">
                  {copy.materialsKicker}
                </p>

                <h2 className="text-3xl font-black leading-tight sm:text-5xl">
                  {copy.materialsTitle}
                </h2>
              </div>

              <p
                className={[
                  "max-w-2xl text-sm leading-8 text-white/55 sm:text-base",
                  isRtl ? "text-right" : "text-left",
                ].join(" ")}
              >
                {copy.materialsIntro}
              </p>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {copy.materials.map((material) => (
                <div
                  key={material.title}
                  className={[
                    "rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5",
                    isRtl ? "text-right" : "text-left",
                  ].join(" ")}
                >
                  <h3 className="text-lg font-black">{material.title}</h3>

                  <p className="mt-3 text-xs leading-6 text-white/50">
                    {material.text}
                  </p>
                </div>
              ))}
            </div>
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
                          className="kishib-tray-bar h-full rounded-full bg-white"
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
        @keyframes trayMarketFill {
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

        .kishib-tray-bar {
          width: 8%;
          animation: trayMarketFill 1.6s ease-out forwards;
          animation-delay: var(--delay);
        }
      `}</style>
    </>
  );
}