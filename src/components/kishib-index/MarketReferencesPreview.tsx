import Link from "next/link";

type Locale = "ar" | "en" | "fr" | "fa" | "es" | "tr" | "hi";

type MarketCopy = {
  dir: "rtl" | "ltr";
  eyebrow: string;
  title: string;
  description: string;
  button: string;
  note: string;
  cards: {
    title: string;
    text: string;
    tag: string;
  }[];
};

const copyByLocale: Record<Locale, MarketCopy> = {
  ar: {
    dir: "rtl",
    eyebrow: "مراجع السوق",
    title: "السعر لا يُقرأ من القطعة وحدها",
    description:
      "قراءة السوق تحتاج مقارنة القطعة مع أمثلة مشابهة، أسعار منشورة، مصادر موثقة، وحالة كل مرجع. لذلك لا يعتمد KISHIB Index على رقم واحد، بل على مجموعة أدلة تساعد على بناء تقدير أكثر واقعية.",
    button: "شاهد مراجع السوق",
    note: "قوة المرجع تختلف حسب المصدر، التوثيق، وضوح الصور، وتفاصيل القطعة.",
    cards: [
      {
        title: "قطع مشابهة",
        text: "مقارنة الشكل، المادة، الحجم، الزخرفة، والحالة مع قطع قريبة.",
        tag: "Similarity",
      },
      {
        title: "أسعار منشورة",
        text: "قراءة نطاقات أسعار من مراجع سوقية عند توفرها، وليس اعتماد رقم واحد.",
        tag: "Market",
      },
      {
        title: "مصدر القطعة",
        text: "بيت تحفيات، مزاد، متجر، أرشيف، أو مصدر خاص يغيّر قوة المرجع.",
        tag: "Source",
      },
      {
        title: "درجة الثقة",
        text: "المرجع الموثق بصور وتفاصيل أقوى من صورة بلا مصدر أو وصف.",
        tag: "Trust",
      },
    ],
  },

  en: {
    dir: "ltr",
    eyebrow: "Market references",
    title: "Price is not read from the object alone",
    description:
      "Market reading needs comparison with similar examples, published prices, verified sources, and the condition of each reference. KISHIB Index does not rely on one number, but on evidence that helps build a more realistic estimate.",
    button: "View market references",
    note: "Reference strength depends on source, documentation, image clarity, and object details.",
    cards: [
      {
        title: "Similar objects",
        text: "Compare form, material, size, decoration, and condition with related pieces.",
        tag: "Similarity",
      },
      {
        title: "Published prices",
        text: "Read market ranges when references are available, not a single fixed number.",
        tag: "Market",
      },
      {
        title: "Object source",
        text: "Antique house, auction, shop, archive, or private source changes trust.",
        tag: "Source",
      },
      {
        title: "Confidence level",
        text: "A documented reference is stronger than an image without source or details.",
        tag: "Trust",
      },
    ],
  },

  fr: {
    dir: "ltr",
    eyebrow: "Références du marché",
    title: "Le prix ne se lit pas depuis l’objet seul",
    description:
      "La lecture du marché demande des comparaisons avec des pièces similaires, des prix publiés, des sources vérifiées et l’état de chaque référence. KISHIB Index ne dépend pas d’un seul chiffre, mais d’indices plus réalistes.",
    button: "Voir les références",
    note: "La force d’une référence dépend de la source, des preuves, des images et des détails.",
    cards: [
      {
        title: "Objets similaires",
        text: "Comparer forme, matériau, taille, décor et état avec des pièces proches.",
        tag: "Similarity",
      },
      {
        title: "Prix publiés",
        text: "Lire des fourchettes de marché lorsque des références existent.",
        tag: "Market",
      },
      {
        title: "Source de l’objet",
        text: "Maison d’antiquités, vente, boutique, archive ou source privée.",
        tag: "Source",
      },
      {
        title: "Niveau de confiance",
        text: "Une référence documentée est plus forte qu’une image sans source.",
        tag: "Trust",
      },
    ],
  },

  fa: {
    dir: "rtl",
    eyebrow: "مراجع بازار",
    title: "قیمت فقط از خود شیء خوانده نمی‌شود",
    description:
      "خوانش بازار نیازمند مقایسه با نمونه‌های مشابه، قیمت‌های منتشرشده، منابع معتبر و وضعیت هر مرجع است. KISHIB Index به یک عدد تکی تکیه نمی‌کند، بلکه از مجموعه‌ای از شواهد برای برآورد واقع‌بینانه‌تر استفاده می‌کند.",
    button: "مشاهده مراجع بازار",
    note: "قدرت هر مرجع به منبع، مستندات، وضوح تصاویر و جزئیات شیء بستگی دارد.",
    cards: [
      {
        title: "اشیای مشابه",
        text: "مقایسه شکل، ماده، اندازه، تزئینات و وضعیت با نمونه‌های نزدیک.",
        tag: "Similarity",
      },
      {
        title: "قیمت‌های منتشرشده",
        text: "خواندن بازه‌های بازار هنگام وجود مراجع، نه تکیه بر یک عدد ثابت.",
        tag: "Market",
      },
      {
        title: "منبع شیء",
        text: "خانه عتیقه، مزایده، فروشگاه، آرشیو یا منبع خصوصی روی اعتماد اثر دارد.",
        tag: "Source",
      },
      {
        title: "درجه اعتماد",
        text: "مرجع مستند با تصویر و جزئیات از تصویر بی‌منبع قوی‌تر است.",
        tag: "Trust",
      },
    ],
  },

  es: {
    dir: "ltr",
    eyebrow: "Referencias de mercado",
    title: "El precio no se lee solo desde la pieza",
    description:
      "Leer el mercado requiere comparar con ejemplos similares, precios publicados, fuentes verificadas y el estado de cada referencia. KISHIB Index no depende de un solo número, sino de evidencias para una estimación más realista.",
    button: "Ver referencias",
    note: "La fuerza de una referencia depende de fuente, documentación, claridad de imagen y detalles.",
    cards: [
      {
        title: "Piezas similares",
        text: "Comparar forma, material, tamaño, decoración y estado con piezas cercanas.",
        tag: "Similarity",
      },
      {
        title: "Precios publicados",
        text: "Leer rangos de mercado cuando existan referencias, no un número fijo.",
        tag: "Market",
      },
      {
        title: "Fuente de la pieza",
        text: "Casa de antigüedades, subasta, tienda, archivo o fuente privada.",
        tag: "Source",
      },
      {
        title: "Nivel de confianza",
        text: "Una referencia documentada es más fuerte que una imagen sin fuente.",
        tag: "Trust",
      },
    ],
  },

  tr: {
    dir: "ltr",
    eyebrow: "Piyasa referansları",
    title: "Fiyat yalnızca parçadan okunmaz",
    description:
      "Piyasa okuması; benzer örnekler, yayınlanmış fiyatlar, doğrulanmış kaynaklar ve her referansın kondisyonuyla yapılır. KISHIB Index tek bir sayıya değil, daha gerçekçi tahmin için kanıtlara dayanır.",
    button: "Referansları gör",
    note: "Referans gücü; kaynak, belge, görsel netliği ve parça detaylarına bağlıdır.",
    cards: [
      {
        title: "Benzer parçalar",
        text: "Form, malzeme, ölçü, süsleme ve kondisyonu yakın parçalarla karşılaştır.",
        tag: "Similarity",
      },
      {
        title: "Yayınlanan fiyatlar",
        text: "Referans varsa piyasa aralıklarını oku; tek sabit sayıya güvenme.",
        tag: "Market",
      },
      {
        title: "Parça kaynağı",
        text: "Antikacı, müzayede, mağaza, arşiv veya özel kaynak güveni değiştirir.",
        tag: "Source",
      },
      {
        title: "Güven seviyesi",
        text: "Belgeli referans, kaynaksız bir görselden daha güçlüdür.",
        tag: "Trust",
      },
    ],
  },

  hi: {
    dir: "ltr",
    eyebrow: "बाज़ार संदर्भ",
    title: "मूल्य केवल वस्तु से नहीं पढ़ा जाता",
    description:
      "बाज़ार पढ़ने के लिए समान उदाहरण, प्रकाशित मूल्य, सत्यापित स्रोत और हर संदर्भ की स्थिति देखनी होती है। KISHIB Index एक संख्या पर नहीं, बल्कि अधिक वास्तविक अनुमान के लिए प्रमाणों पर आधारित है।",
    button: "बाज़ार संदर्भ देखें",
    note: "संदर्भ की ताकत स्रोत, प्रमाण, छवि स्पष्टता और वस्तु विवरण पर निर्भर करती है।",
    cards: [
      {
        title: "समान वस्तुएँ",
        text: "आकार, सामग्री, आकारमान, सजावट और स्थिति की तुलना करें।",
        tag: "Similarity",
      },
      {
        title: "प्रकाशित मूल्य",
        text: "संदर्भ उपलब्ध होने पर बाज़ार सीमा पढ़ें, एक स्थिर संख्या नहीं।",
        tag: "Market",
      },
      {
        title: "वस्तु स्रोत",
        text: "एंटीक हाउस, नीलामी, दुकान, आर्काइव या निजी स्रोत भरोसा बदलते हैं।",
        tag: "Source",
      },
      {
        title: "विश्वास स्तर",
        text: "दस्तावेज़ित संदर्भ बिना स्रोत की छवि से अधिक मज़बूत होता है।",
        tag: "Trust",
      },
    ],
  },
};

type MarketReferencesPreviewProps = {
  locale?: Locale;
};

export default function MarketReferencesPreview({
  locale = "ar",
}: MarketReferencesPreviewProps) {
  const copy = copyByLocale[locale] ?? copyByLocale.ar;
  const isRtl = copy.dir === "rtl";

  return (
    <section
      dir={copy.dir}
      className="bg-black px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div className={isRtl ? "text-right" : "text-left"}>
            <p className="mb-3 text-[11px] font-bold tracking-[0.22em] text-white/38 sm:text-xs">
              {copy.eyebrow}
            </p>

            <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">
              {copy.title}
            </h2>
          </div>

          <div className={isRtl ? "text-right lg:text-left" : "text-left"}>
            <p className="max-w-2xl text-sm leading-7 text-white/58 sm:text-base sm:leading-8">
              {copy.description}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {copy.cards.map((card, index) => (
            <div
              key={card.title}
              className="group rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-5 transition hover:-translate-y-1 hover:border-white/22 hover:bg-white/[0.08] sm:p-6"
            >
              <div
                className={[
                  "mb-8 flex items-center justify-between gap-4",
                  isRtl ? "flex-row-reverse" : "",
                ].join(" ")}
              >
                <span className="text-[11px] font-bold tracking-[0.18em] text-white/34">
                  {card.tag}
                </span>

                <span className="grid h-8 w-8 place-items-center rounded-full border border-white/12 bg-white/[0.05] text-[11px] font-black text-white/65">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className={isRtl ? "text-right" : "text-left"}>
                <h3 className="text-lg font-black text-white">{card.title}</h3>
                <p className="mt-3 text-xs leading-6 text-white/50 sm:text-sm">
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          className={[
            "mt-9 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between",
            isRtl ? "text-right" : "text-left",
          ].join(" ")}
        >
          <p className="max-w-xl text-[11px] leading-5 text-white/42 sm:text-xs">
            {copy.note}
          </p>

          <Link
            href="/references"
            className="inline-flex w-fit rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition hover:bg-white/85"
          >
            {copy.button}
          </Link>
        </div>
      </div>
    </section>
  );
}