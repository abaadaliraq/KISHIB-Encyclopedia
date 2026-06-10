import Link from "next/link";

type Locale = "ar" | "en" | "fr" | "fa" | "es" | "tr" | "hi";

type PriceCopy = {
  dir: "rtl" | "ltr";
  eyebrow: string;
  title: string;
  description: string;
  button: string;
  disclaimer: string;
  conditionLabel: string;
  lowLabel: string;
  typicalLabel: string;
  highLabel: string;
  items: {
    item: string;
    material: string;
    low: string;
    typical: string;
    high: string;
    confidence: string;
  }[];
};

const copyByLocale: Record<Locale, PriceCopy> = {
  ar: {
    dir: "rtl",
    eyebrow: "مؤشر الأسعار",
    title: "نطاقات سعرية مشروطة حسب الحالة والفحص",
    description:
      "هذه الأرقام لا تمثل سعراً نهائياً، لكنها تعطي قراءة سوقية أولية. نفس القطعة قد تنتقل من النطاق المنخفض إلى العالي حسب العمر، المادة، الختم، الضرر، الترميم، الندرة، والمصدر.",
    button: "استعرض مؤشر الأسعار",
    disclaimer:
      "الأرقام تقريبية وليست تقييماً رسمياً. السعر النهائي يحتاج فحص القطعة، صور واضحة، المقاسات، الوزن، الختم، والحالة الفعلية.",
    conditionLabel: "ما الذي يغيّر السعر؟",
    lowLabel: "منخفض",
    typicalLabel: "معتاد",
    highLabel: "عالي",
    items: [
      {
        item: "صينية نحاس شرقية",
        material: "العمر، سماكة النحاس، الحفر اليدوي، التلميع، والحالة تغيّر السعر.",
        low: "$40–120",
        typical: "$120–350",
        high: "$350+",
        confidence: "متوسط",
      },
      {
        item: "سجادة يدوية",
        material: "السعر يعتمد على المنشأ، عدد العقد، الخامة، المقاس، والضرر.",
        low: "$150–500",
        typical: "$500–2,000",
        high: "$2,000+",
        confidence: "متغير",
      },
      {
        item: "فازة كريستال",
        material: "الختم، المصنع، الصفاء، القطع اليدوي، والكسر عوامل مؤثرة.",
        low: "$60–150",
        typical: "$150–600",
        high: "$600+",
        confidence: "متوسط",
      },
      {
        item: "خاتم فضة بحجر",
        material: "يعتمد على عيار الفضة، نوع الحجر، الوزن، والحالة.",
        low: "$50–120",
        typical: "$120–500",
        high: "$500+",
        confidence: "منخفض بدون فحص",
      },
    ],
  },

  en: {
    dir: "ltr",
    eyebrow: "Price index",
    title: "Conditional price ranges by condition and inspection",
    description:
      "These figures are not final prices. They offer an initial market reading. The same object can move from low to high depending on age, material, marks, damage, restoration, rarity, and provenance.",
    button: "Explore price index",
    disclaimer:
      "Figures are approximate, not an official valuation. Final value requires inspection, clear photos, dimensions, weight, marks, and actual condition.",
    conditionLabel: "What changes the price?",
    lowLabel: "Low",
    typicalLabel: "Typical",
    highLabel: "High",
    items: [
      {
        item: "Eastern copper tray",
        material: "Age, copper thickness, hand engraving, polishing, and condition affect value.",
        low: "$40–120",
        typical: "$120–350",
        high: "$350+",
        confidence: "Medium",
      },
      {
        item: "Handmade rug",
        material: "Value depends on origin, knot count, material, size, and damage.",
        low: "$150–500",
        typical: "$500–2,000",
        high: "$2,000+",
        confidence: "Variable",
      },
      {
        item: "Crystal vase",
        material: "Maker, clarity, hand cutting, marks, and cracks affect the range.",
        low: "$60–150",
        typical: "$150–600",
        high: "$600+",
        confidence: "Medium",
      },
      {
        item: "Silver ring with stone",
        material: "Depends on silver purity, stone type, weight, and condition.",
        low: "$50–120",
        typical: "$120–500",
        high: "$500+",
        confidence: "Low without inspection",
      },
    ],
  },

  fr: {
    dir: "ltr",
    eyebrow: "Indice des prix",
    title: "Fourchettes conditionnelles selon l’état et l’examen",
    description:
      "Ces chiffres ne sont pas des prix définitifs. Ils donnent une première lecture du marché. Une même pièce peut passer d’une fourchette basse à haute selon l’âge, le matériau, les marques, les dommages, la restauration, la rareté et la provenance.",
    button: "Explorer l’indice des prix",
    disclaimer:
      "Les chiffres sont approximatifs, pas une évaluation officielle. La vraie valeur exige examen, photos claires, dimensions, poids, marques et état réel.",
    conditionLabel: "Ce qui change le prix",
    lowLabel: "Bas",
    typicalLabel: "Habituel",
    highLabel: "Élevé",
    items: [
      {
        item: "Plateau oriental en cuivre",
        material: "Âge, épaisseur, gravure manuelle, polissage et état influencent la valeur.",
        low: "$40–120",
        typical: "$120–350",
        high: "$350+",
        confidence: "Moyen",
      },
      {
        item: "Tapis fait main",
        material: "Dépend de l’origine, du nombre de nœuds, de la matière, de la taille et des dommages.",
        low: "$150–500",
        typical: "$500–2,000",
        high: "$2,000+",
        confidence: "Variable",
      },
      {
        item: "Vase en cristal",
        material: "Fabricant, clarté, taille, marques et fissures changent la fourchette.",
        low: "$60–150",
        typical: "$150–600",
        high: "$600+",
        confidence: "Moyen",
      },
      {
        item: "Bague en argent avec pierre",
        material: "Dépend du titre de l’argent, du type de pierre, du poids et de l’état.",
        low: "$50–120",
        typical: "$120–500",
        high: "$500+",
        confidence: "Faible sans examen",
      },
    ],
  },

  fa: {
    dir: "rtl",
    eyebrow: "شاخص قیمت",
    title: "بازه‌های قیمت مشروط به وضعیت و بررسی",
    description:
      "این ارقام قیمت نهایی نیستند، بلکه خوانشی اولیه از بازار ارائه می‌دهند. یک شیء می‌تواند با توجه به قدمت، ماده، نشان، آسیب، مرمت، کمیابی و منبع، از بازه پایین به بازه بالا منتقل شود.",
    button: "مشاهده شاخص قیمت",
    disclaimer:
      "ارقام تقریبی هستند و ارزیابی رسمی محسوب نمی‌شوند. ارزش نهایی به بررسی، عکس واضح، اندازه، وزن، نشان و وضعیت واقعی نیاز دارد.",
    conditionLabel: "چه چیزی قیمت را تغییر می‌دهد؟",
    lowLabel: "پایین",
    typicalLabel: "معمول",
    highLabel: "بالا",
    items: [
      {
        item: "سینی مسی شرقی",
        material: "قدمت، ضخامت مس، حکاکی دستی، پرداخت و وضعیت روی ارزش اثر می‌گذارند.",
        low: "$40–120",
        typical: "$120–350",
        high: "$350+",
        confidence: "متوسط",
      },
      {
        item: "فرش دستباف",
        material: "ارزش به منشأ، تعداد گره، جنس، اندازه و آسیب بستگی دارد.",
        low: "$150–500",
        typical: "$500–2,000",
        high: "$2,000+",
        confidence: "متغیر",
      },
      {
        item: "گلدان کریستال",
        material: "سازنده، شفافیت، تراش دستی، نشان و شکستگی بازه را تغییر می‌دهد.",
        low: "$60–150",
        typical: "$150–600",
        high: "$600+",
        confidence: "متوسط",
      },
      {
        item: "انگشتر نقره با سنگ",
        material: "وابسته به عیار نقره، نوع سنگ، وزن و وضعیت است.",
        low: "$50–120",
        typical: "$120–500",
        high: "$500+",
        confidence: "پایین بدون بررسی",
      },
    ],
  },

  es: {
    dir: "ltr",
    eyebrow: "Índice de precios",
    title: "Rangos condicionados por estado e inspección",
    description:
      "Estas cifras no son precios finales. Ofrecen una lectura inicial del mercado. La misma pieza puede pasar de bajo a alto según edad, material, marcas, daños, restauración, rareza y procedencia.",
    button: "Explorar índice de precios",
    disclaimer:
      "Las cifras son aproximadas, no una valoración oficial. El valor final requiere inspección, fotos claras, medidas, peso, marcas y estado real.",
    conditionLabel: "Qué cambia el precio",
    lowLabel: "Bajo",
    typicalLabel: "Habitual",
    highLabel: "Alto",
    items: [
      {
        item: "Bandeja oriental de cobre",
        material: "Edad, grosor, grabado manual, pulido y estado afectan el valor.",
        low: "$40–120",
        typical: "$120–350",
        high: "$350+",
        confidence: "Medio",
      },
      {
        item: "Alfombra hecha a mano",
        material: "Depende de origen, nudos, material, tamaño y daños.",
        low: "$150–500",
        typical: "$500–2,000",
        high: "$2,000+",
        confidence: "Variable",
      },
      {
        item: "Jarrón de cristal",
        material: "Fabricante, claridad, corte manual, marcas y grietas cambian el rango.",
        low: "$60–150",
        typical: "$150–600",
        high: "$600+",
        confidence: "Medio",
      },
      {
        item: "Anillo de plata con piedra",
        material: "Depende de pureza de plata, tipo de piedra, peso y estado.",
        low: "$50–120",
        typical: "$120–500",
        high: "$500+",
        confidence: "Bajo sin inspección",
      },
    ],
  },

  tr: {
    dir: "ltr",
    eyebrow: "Fiyat endeksi",
    title: "Kondisyon ve incelemeye bağlı fiyat aralıkları",
    description:
      "Bu rakamlar kesin fiyat değildir. İlk piyasa okuması sağlar. Aynı parça; yaş, malzeme, işaret, hasar, restorasyon, nadirlik ve kaynağa göre düşük aralıktan yüksek aralığa çıkabilir.",
    button: "Fiyat endeksini keşfet",
    disclaimer:
      "Rakamlar yaklaşık değerlerdir, resmi değerleme değildir. Son değer; inceleme, net fotoğraf, ölçü, ağırlık, işaret ve gerçek kondisyon gerektirir.",
    conditionLabel: "Fiyatı ne değiştirir?",
    lowLabel: "Düşük",
    typicalLabel: "Normal",
    highLabel: "Yüksek",
    items: [
      {
        item: "Doğu bakır tepsisi",
        material: "Yaş, bakır kalınlığı, el gravürü, parlatma ve kondisyon değeri etkiler.",
        low: "$40–120",
        typical: "$120–350",
        high: "$350+",
        confidence: "Orta",
      },
      {
        item: "El dokuma halı",
        material: "Köken, düğüm sayısı, malzeme, ölçü ve hasara bağlıdır.",
        low: "$150–500",
        typical: "$500–2,000",
        high: "$2,000+",
        confidence: "Değişken",
      },
      {
        item: "Kristal vazo",
        material: "Üretici, berraklık, el kesimi, işaretler ve çatlaklar aralığı değiştirir.",
        low: "$60–150",
        typical: "$150–600",
        high: "$600+",
        confidence: "Orta",
      },
      {
        item: "Taşlı gümüş yüzük",
        material: "Gümüş ayarı, taş türü, ağırlık ve kondisyona bağlıdır.",
        low: "$50–120",
        typical: "$120–500",
        high: "$500+",
        confidence: "İnceleme olmadan düşük",
      },
    ],
  },

  hi: {
    dir: "ltr",
    eyebrow: "मूल्य सूचक",
    title: "स्थिति और जाँच पर आधारित मूल्य सीमाएँ",
    description:
      "ये आंकड़े अंतिम मूल्य नहीं हैं। ये बाज़ार की प्रारंभिक पढ़ाई देते हैं। वही वस्तु आयु, सामग्री, चिह्न, क्षति, मरम्मत, दुर्लभता और स्रोत के आधार पर कम से उच्च सीमा तक जा सकती है।",
    button: "मूल्य सूचक देखें",
    disclaimer:
      "आंकड़े अनुमानित हैं, आधिकारिक मूल्यांकन नहीं। अंतिम मूल्य के लिए जाँच, स्पष्ट फोटो, माप, वजन, चिह्न और वास्तविक स्थिति चाहिए।",
    conditionLabel: "मूल्य क्या बदलता है?",
    lowLabel: "कम",
    typicalLabel: "सामान्य",
    highLabel: "उच्च",
    items: [
      {
        item: "पूर्वी तांबे की ट्रे",
        material: "आयु, तांबे की मोटाई, हाथ की नक्काशी, पॉलिश और स्थिति मूल्य बदलते हैं।",
        low: "$40–120",
        typical: "$120–350",
        high: "$350+",
        confidence: "मध्यम",
      },
      {
        item: "हाथ से बना कालीन",
        material: "स्रोत, गाँठ संख्या, सामग्री, आकार और क्षति पर निर्भर।",
        low: "$150–500",
        typical: "$500–2,000",
        high: "$2,000+",
        confidence: "बदलता",
      },
      {
        item: "क्रिस्टल फूलदान",
        material: "निर्माता, स्पष्टता, हाथ की कटाई, चिह्न और दरार सीमा बदलते हैं।",
        low: "$60–150",
        typical: "$150–600",
        high: "$600+",
        confidence: "मध्यम",
      },
      {
        item: "पत्थर वाली चाँदी की अंगूठी",
        material: "चाँदी की शुद्धता, पत्थर, वजन और स्थिति पर निर्भर।",
        low: "$50–120",
        typical: "$120–500",
        high: "$500+",
        confidence: "जाँच बिना कम",
      },
    ],
  },
};

type PriceIndexPreviewProps = {
  locale?: Locale;
};

export default function PriceIndexPreview({
  locale = "ar",
}: PriceIndexPreviewProps) {
  const copy = copyByLocale[locale] ?? copyByLocale.ar;
  const isRtl = copy.dir === "rtl";

  return (
    <section
      dir={copy.dir}
      className="bg-white px-4 py-12 text-black sm:px-6 sm:py-16 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div className={isRtl ? "text-right" : "text-left"}>
            <p className="mb-2 text-[11px] font-bold tracking-[0.22em] text-black/38 sm:text-xs">
              {copy.eyebrow}
            </p>

            <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight text-black sm:text-5xl">
              {copy.title}
            </h2>
          </div>

          <div className={isRtl ? "text-right lg:text-left" : "text-left"}>
            <p className="max-w-2xl text-sm leading-7 text-black/58 sm:text-base sm:leading-8">
              {copy.description}
            </p>
          </div>
        </div>

        <div className="mt-9 overflow-hidden rounded-[1.8rem] border border-black/10 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.06)]">
          {copy.items.map((item, index) => (
            <div
              key={item.item}
              className={[
                "grid gap-4 border-black/8 px-4 py-4 transition hover:bg-black/[0.025] sm:px-6 sm:py-5 lg:grid-cols-[1.1fr_0.9fr_1.25fr_0.55fr] lg:items-center",
                index !== copy.items.length - 1 ? "border-b" : "",
              ].join(" ")}
            >
              <div className={isRtl ? "text-right" : "text-left"}>
                <p className="text-sm font-black text-black sm:text-base">
                  {item.item}
                </p>
                <p className="mt-1 text-[11px] leading-5 text-black/45 sm:text-xs">
                  {item.material}
                </p>
              </div>

              <div
                className={[
                  "text-[11px] font-semibold leading-5 text-black/38 lg:text-xs",
                  isRtl ? "text-right" : "text-left",
                ].join(" ")}
              >
                {copy.conditionLabel}
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-[10px] font-bold text-black/35">
                    {copy.lowLabel}
                  </p>
                  <p className="mt-1 text-sm font-black text-black sm:text-base">
                    {item.low}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-black/35">
                    {copy.typicalLabel}
                  </p>
                  <p className="mt-1 text-sm font-black text-black sm:text-base">
                    {item.typical}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-bold text-black/35">
                    {copy.highLabel}
                  </p>
                  <p className="mt-1 text-sm font-black text-black sm:text-base">
                    {item.high}
                  </p>
                </div>
              </div>

              <div className={isRtl ? "text-right" : "text-left"}>
                <span className="inline-flex rounded-full border border-black/10 bg-[#f3f3f3] px-3 py-1 text-[10px] font-bold text-black/55">
                  {item.confidence}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div
          className={[
            "mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
            isRtl ? "text-right" : "text-left",
          ].join(" ")}
        >
          <p className="max-w-xl text-[11px] leading-5 text-black/45 sm:text-xs">
            {copy.disclaimer}
          </p>

          <Link
            href="/price-index"
            className="inline-flex w-fit rounded-full bg-black px-6 py-3 text-sm font-bold text-white transition hover:bg-black/80"
          >
            {copy.button}
          </Link>
        </div>
      </div>
    </section>
  );
}