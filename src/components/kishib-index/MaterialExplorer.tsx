import Link from "next/link";

type Locale = "ar" | "en" | "fr" | "fa" | "es" | "tr" | "hi";

type MaterialCopy = {
  dir: "rtl" | "ltr";
  eyebrow: string;
  title: string;
  description: string;
  note: string;
  items: {
    title: string;
    subtitle: string;
    href: string;
  }[];
};

const copyByLocale: Record<Locale, MaterialCopy> = {
  ar: {
    dir: "rtl",
    eyebrow: "تصنيف المواد",
    title: "استكشف حسب المادة",
    description:
      "المادة هي أول مفتاح لفهم قيمة القطعة. اختر مادة القطعة للوصول إلى علامات الأصالة، الاستخدامات، وعوامل السعر.",
    note: "المعلومات تقديرية، والتقييم النهائي يحتاج فحص خبير.",
    items: [
      {
        title: "النحاس والبرونز",
        subtitle: "صواني، دلال، سماور، مباخر",
        href: "/knowledge/material/copper-bronze",
      },
      {
        title: "الفضة",
        subtitle: "خواتم، أدوات طعام، علب، تحف مطعّمة",
        href: "/knowledge/material/silver",
      },
      {
        title: "السجاد والمنسوجات",
        subtitle: "صوف، حرير، كليم، تطريز",
        href: "/knowledge/material/textiles",
      },
      {
        title: "الكريستال والزجاج",
        subtitle: "فازات، كؤوس، ثريات، زجاج ملون",
        href: "/knowledge/material/crystal-glass",
      },
      {
        title: "الخزف والسيراميك",
        subtitle: "صحون، فازات، بورسلان، خزف شرقي",
        href: "/knowledge/material/ceramic",
      },
      {
        title: "الخشب",
        subtitle: "صناديق، أبواب، أثاث محفور",
        href: "/knowledge/material/wood",
      },
      {
        title: "الأحجار",
        subtitle: "عقيق، فيروز، كهرمان، مرجان",
        href: "/knowledge/material/gemstones",
      },
      {
        title: "الورق والمخطوطات",
        subtitle: "كتب، خرائط، وثائق، صور قديمة",
        href: "/knowledge/material/paper",
      },
    ],
  },

  en: {
    dir: "ltr",
    eyebrow: "Material index",
    title: "Explore by material",
    description:
      "Material is the first key to understanding value. Choose a material to read authenticity signs, uses, and price factors.",
    note: "Information is indicative; final valuation requires expert inspection.",
    items: [
      {
        title: "Copper & Bronze",
        subtitle: "Trays, pots, samovars, incense burners",
        href: "/knowledge/material/copper-bronze",
      },
      {
        title: "Silver",
        subtitle: "Rings, tableware, boxes, inlaid objects",
        href: "/knowledge/material/silver",
      },
      {
        title: "Rugs & Textiles",
        subtitle: "Wool, silk, kilim, embroidery",
        href: "/knowledge/material/textiles",
      },
      {
        title: "Crystal & Glass",
        subtitle: "Vases, cups, chandeliers, colored glass",
        href: "/knowledge/material/crystal-glass",
      },
      {
        title: "Ceramic & Porcelain",
        subtitle: "Plates, vases, porcelain, eastern ceramics",
        href: "/knowledge/material/ceramic",
      },
      {
        title: "Wood",
        subtitle: "Boxes, doors, carved furniture",
        href: "/knowledge/material/wood",
      },
      {
        title: "Gemstones",
        subtitle: "Agate, turquoise, amber, coral",
        href: "/knowledge/material/gemstones",
      },
      {
        title: "Paper & Manuscripts",
        subtitle: "Books, maps, documents, old photos",
        href: "/knowledge/material/paper",
      },
    ],
  },

  fr: {
    dir: "ltr",
    eyebrow: "Index des matériaux",
    title: "Explorer par matériau",
    description:
      "Le matériau est une clé essentielle pour comprendre la valeur, l’usage et les signes d’authenticité.",
    note: "Les informations sont indicatives et nécessitent l’avis d’un expert.",
    items: [
      {
        title: "Cuivre et bronze",
        subtitle: "Plateaux, pots, samovars, encensoirs",
        href: "/knowledge/material/copper-bronze",
      },
      {
        title: "Argent",
        subtitle: "Bagues, couverts, boîtes, objets incrustés",
        href: "/knowledge/material/silver",
      },
      {
        title: "Tapis et textiles",
        subtitle: "Laine, soie, kilim, broderie",
        href: "/knowledge/material/textiles",
      },
      {
        title: "Cristal et verre",
        subtitle: "Vases, coupes, lustres, verre coloré",
        href: "/knowledge/material/crystal-glass",
      },
      {
        title: "Céramique",
        subtitle: "Assiettes, vases, porcelaine",
        href: "/knowledge/material/ceramic",
      },
      {
        title: "Bois",
        subtitle: "Coffres, portes, meubles sculptés",
        href: "/knowledge/material/wood",
      },
      {
        title: "Pierres",
        subtitle: "Agate, turquoise, ambre, corail",
        href: "/knowledge/material/gemstones",
      },
      {
        title: "Papier",
        subtitle: "Livres, cartes, documents, photos",
        href: "/knowledge/material/paper",
      },
    ],
  },

  fa: {
    dir: "rtl",
    eyebrow: "فهرست مواد",
    title: "بر اساس ماده جستجو کنید",
    description:
      "ماده یکی از مهم‌ترین کلیدهای شناخت ارزش، اصالت و کاربرد یک شیء قدیمی است.",
    note: "این اطلاعات تقریبی است و برای ارزش‌گذاری نهایی به نظر کارشناس نیاز دارد.",
    items: [
      {
        title: "مس و برنز",
        subtitle: "سینی، دله، سماور، عودسوز",
        href: "/knowledge/material/copper-bronze",
      },
      {
        title: "نقره",
        subtitle: "انگشتر، ظروف، جعبه، اشیای تزئینی",
        href: "/knowledge/material/silver",
      },
      {
        title: "فرش و منسوجات",
        subtitle: "پشم، ابریشم، گلیم، دوخت",
        href: "/knowledge/material/textiles",
      },
      {
        title: "کریستال و شیشه",
        subtitle: "گلدان، جام، لوستر، شیشه رنگی",
        href: "/knowledge/material/crystal-glass",
      },
      {
        title: "سرامیک و چینی",
        subtitle: "بشقاب، گلدان، چینی، سفال",
        href: "/knowledge/material/ceramic",
      },
      {
        title: "چوب",
        subtitle: "صندوق، در، مبلمان کنده‌کاری",
        href: "/knowledge/material/wood",
      },
      {
        title: "سنگ‌ها",
        subtitle: "عقیق، فیروزه، کهربا، مرجان",
        href: "/knowledge/material/gemstones",
      },
      {
        title: "کاغذ و نسخه‌ها",
        subtitle: "کتاب، نقشه، سند، عکس قدیمی",
        href: "/knowledge/material/paper",
      },
    ],
  },

  es: {
    dir: "ltr",
    eyebrow: "Índice de materiales",
    title: "Explora por material",
    description:
      "El material es una clave para entender valor, autenticidad, uso y factores de precio.",
    note: "La información es orientativa y requiere inspección experta.",
    items: [
      {
        title: "Cobre y bronce",
        subtitle: "Bandejas, jarras, samovares, incensarios",
        href: "/knowledge/material/copper-bronze",
      },
      {
        title: "Plata",
        subtitle: "Anillos, vajilla, cajas, objetos incrustados",
        href: "/knowledge/material/silver",
      },
      {
        title: "Alfombras y textiles",
        subtitle: "Lana, seda, kilim, bordado",
        href: "/knowledge/material/textiles",
      },
      {
        title: "Cristal y vidrio",
        subtitle: "Jarrones, copas, lámparas, vidrio colorido",
        href: "/knowledge/material/crystal-glass",
      },
      {
        title: "Cerámica",
        subtitle: "Platos, jarrones, porcelana",
        href: "/knowledge/material/ceramic",
      },
      {
        title: "Madera",
        subtitle: "Cajas, puertas, muebles tallados",
        href: "/knowledge/material/wood",
      },
      {
        title: "Piedras",
        subtitle: "Ágata, turquesa, ámbar, coral",
        href: "/knowledge/material/gemstones",
      },
      {
        title: "Papel",
        subtitle: "Libros, mapas, documentos, fotos",
        href: "/knowledge/material/paper",
      },
    ],
  },

  tr: {
    dir: "ltr",
    eyebrow: "Malzeme dizini",
    title: "Malzemeye göre keşfet",
    description:
      "Malzeme; değer, özgünlük, kullanım ve fiyat faktörlerini anlamanın ilk anahtarıdır.",
    note: "Bilgiler tahminidir ve son değerlendirme için uzman incelemesi gerekir.",
    items: [
      {
        title: "Bakır ve bronz",
        subtitle: "Tepsiler, cezveler, semaverler, buhurdanlar",
        href: "/knowledge/material/copper-bronze",
      },
      {
        title: "Gümüş",
        subtitle: "Yüzükler, sofra takımı, kutular",
        href: "/knowledge/material/silver",
      },
      {
        title: "Halı ve tekstil",
        subtitle: "Yün, ipek, kilim, işleme",
        href: "/knowledge/material/textiles",
      },
      {
        title: "Kristal ve cam",
        subtitle: "Vazolar, kadehler, avizeler",
        href: "/knowledge/material/crystal-glass",
      },
      {
        title: "Seramik",
        subtitle: "Tabaklar, vazolar, porselen",
        href: "/knowledge/material/ceramic",
      },
      {
        title: "Ahşap",
        subtitle: "Sandıklar, kapılar, oyma mobilya",
        href: "/knowledge/material/wood",
      },
      {
        title: "Taşlar",
        subtitle: "Akik, turkuaz, kehribar, mercan",
        href: "/knowledge/material/gemstones",
      },
      {
        title: "Kâğıt",
        subtitle: "Kitaplar, haritalar, belgeler, fotoğraflar",
        href: "/knowledge/material/paper",
      },
    ],
  },

  hi: {
    dir: "ltr",
    eyebrow: "सामग्री सूचक",
    title: "सामग्री से खोजें",
    description:
      "सामग्री मूल्य, प्रामाणिकता और उपयोग को समझने की पहली कुंजी है।",
    note: "यह जानकारी अनुमानित है और अंतिम मूल्यांकन के लिए विशेषज्ञ जाँच चाहिए।",
    items: [
      {
        title: "तांबा और कांसा",
        subtitle: "ट्रे, बर्तन, समोवर, धूपदान",
        href: "/knowledge/material/copper-bronze",
      },
      {
        title: "चाँदी",
        subtitle: "अंगूठियाँ, बर्तन, डिब्बे",
        href: "/knowledge/material/silver",
      },
      {
        title: "कालीन और वस्त्र",
        subtitle: "ऊन, रेशम, किलिम, कढ़ाई",
        href: "/knowledge/material/textiles",
      },
      {
        title: "क्रिस्टल और काँच",
        subtitle: "फूलदान, प्याले, झूमर",
        href: "/knowledge/material/crystal-glass",
      },
      {
        title: "सिरेमिक",
        subtitle: "प्लेट, फूलदान, चीनी मिट्टी",
        href: "/knowledge/material/ceramic",
      },
      {
        title: "लकड़ी",
        subtitle: "बक्से, दरवाज़े, नक्काशीदार फर्नीचर",
        href: "/knowledge/material/wood",
      },
      {
        title: "रत्न",
        subtitle: "अकीक, फ़िरोज़ा, अंबर, मूंगा",
        href: "/knowledge/material/gemstones",
      },
      {
        title: "कागज़",
        subtitle: "किताबें, नक्शे, दस्तावेज़",
        href: "/knowledge/material/paper",
      },
    ],
  },
};

type MaterialExplorerProps = {
  locale?: Locale;
};

export default function MaterialExplorer({
  locale = "ar",
}: MaterialExplorerProps) {
  const copy = copyByLocale[locale] ?? copyByLocale.ar;
  const isRtl = copy.dir === "rtl";

  return (
  <section dir={copy.dir} className="bg-black text-white">
    <div className="w-full">
      <div className="relative min-h-[520px] overflow-hidden bg-black px-4 py-12 shadow-[0_22px_70px_rgba(0,0,0,0.16)] sm:min-h-[560px] sm:px-8 sm:py-16 lg:min-h-[620px] lg:px-12 lg:py-20">
        <img
          src="/kishib/materials-bg.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />

        <div className="absolute inset-0 bg-black/22" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/18 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/18 via-transparent to-black/18" />

        <div className="relative z-10 mx-auto max-w-7xl">
          <div
            className={[
              "mb-7 max-w-xl sm:mb-9",
              isRtl ? "mr-auto text-right" : "ml-0 text-left",
            ].join(" ")}
          >
              <p className="mb-2 text-[10px] font-bold tracking-wide text-white/45 sm:text-xs">
                {copy.eyebrow}
              </p>

              <h2 className="text-2xl font-black tracking-tight text-white sm:text-4xl">
                {copy.title}
              </h2>

              <p className="mt-3 text-xs leading-6 text-white/62 sm:text-sm">
                {copy.description}
              </p>
            </div>

           <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
  {copy.items.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      className="group min-w-0 rounded-[1.15rem] border border-white/12 bg-white/[0.075] px-3 py-3 text-white shadow-[0_10px_28px_rgba(0,0,0,0.12)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white hover:text-black sm:rounded-full sm:px-5 sm:py-3.5"
    >
      <span className="block truncate text-[11px] font-bold leading-4 sm:text-sm sm:font-black">
        {item.title}
      </span>

      <span className="mt-1 block truncate text-[9px] leading-4 text-white/45 transition group-hover:text-black/48 sm:max-w-[210px] sm:text-[11px]">
        {item.subtitle}
      </span>
    </Link>
  ))}
</div>

            <p
              className={[
                "mt-7 max-w-md text-[10.5px] leading-5 text-white/45 sm:text-xs",
                isRtl ? "mr-auto text-right" : "ml-0 text-left",
              ].join(" ")}
            >
              {copy.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}