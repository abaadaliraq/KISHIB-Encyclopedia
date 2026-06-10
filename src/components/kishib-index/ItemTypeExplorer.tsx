import Link from "next/link";

type Locale = "ar" | "en" | "fr" | "fa" | "es" | "tr" | "hi";

type ExplorerCopy = {
  dir: "rtl" | "ltr";
  eyebrow: string;
  title: string;
  description: string;
  viewAll: string;
  items: {
    title: string;
    subtitle: string;
    href: string;
    image: string;
  }[];
};

const copyByLocale: Record<Locale, ExplorerCopy> = {
  ar: {
    dir: "rtl",
    eyebrow: "استكشف الموسوعة",
    title: "ابدأ من نوع القطعة",
    description:
      "اختر شكل القطعة أولاً، ثم انتقل إلى المواد، علامات الأصالة، وعوامل السعر.",
    viewAll: "عرض الكل",
    items: [
      {
        title: "صواني وأطباق",
        subtitle: "نحاس، فضة، خزف، زجاج",
        href: "/knowledge/item/trays",
        image: "/kishib/items/trays.jpg",
      },
      {
        title: "فازات ومزهريات",
        subtitle: "كريستال، زجاج، خزف",
        href: "/knowledge/item/vases",
        image: "/kishib/items/vases.jpg",
      },
      {
        title: "سجاد ومنسوجات",
        subtitle: "سجاد يدوي، كليم، تطريز",
        href: "/knowledge/item/rugs",
        image: "/kishib/items/rugs.jpg",
      },
      {
        title: "سماور ودلال",
        subtitle: "أدوات شرقية ومعدنية",
        href: "/knowledge/item/samovars",
        image: "/kishib/items/samovars.jpg",
      },
      {
        title: "مجوهرات وأحجار",
        subtitle: "خواتم، مسابح، عقيق",
        href: "/knowledge/item/jewelry",
        image: "/kishib/items/jewelry.jpg",
      },
      {
        title: "خشب محفور",
        subtitle: "صناديق، أبواب، أثاث",
        href: "/knowledge/item/woodwork",
        image: "/kishib/items/woodwork.jpg",
      },
    ],
  },

  en: {
    dir: "ltr",
    eyebrow: "Explore the index",
    title: "Start with the object type",
    description:
      "Choose the object shape first, then explore materials, authenticity signs, and value factors.",
    viewAll: "See all",
    items: [
      {
        title: "Trays & Plates",
        subtitle: "Copper, silver, ceramic, glass",
        href: "/knowledge/item/trays",
        image: "/kishib/items/trays.jpg",
      },
      {
        title: "Vases",
        subtitle: "Crystal, glass, ceramic",
        href: "/knowledge/item/vases",
        image: "/kishib/items/vases.jpg",
      },
      {
        title: "Rugs & Textiles",
        subtitle: "Handmade rugs, kilims, embroidery",
        href: "/knowledge/item/rugs",
        image: "/kishib/items/rugs.jpg",
      },
      {
        title: "Samovars & Pots",
        subtitle: "Eastern metal objects",
        href: "/knowledge/item/samovars",
        image: "/kishib/items/samovars.jpg",
      },
      {
        title: "Jewelry & Stones",
        subtitle: "Rings, beads, gemstones",
        href: "/knowledge/item/jewelry",
        image: "/kishib/items/jewelry.jpg",
      },
      {
        title: "Carved Wood",
        subtitle: "Boxes, doors, furniture",
        href: "/knowledge/item/woodwork",
        image: "/kishib/items/woodwork.jpg",
      },
    ],
  },

  fr: {
    dir: "ltr",
    eyebrow: "Explorer l’index",
    title: "Commencez par le type d’objet",
    description:
      "Choisissez d’abord la forme, puis explorez les matériaux, l’authenticité et la valeur.",
    viewAll: "Voir tout",
    items: [
      {
        title: "Plateaux",
        subtitle: "Cuivre, argent, céramique",
        href: "/knowledge/item/trays",
        image: "/kishib/items/trays.jpg",
      },
      {
        title: "Vases",
        subtitle: "Cristal, verre, céramique",
        href: "/knowledge/item/vases",
        image: "/kishib/items/vases.jpg",
      },
      {
        title: "Tapis",
        subtitle: "Tapis faits main, kilims",
        href: "/knowledge/item/rugs",
        image: "/kishib/items/rugs.jpg",
      },
      {
        title: "Samovars",
        subtitle: "Objets métalliques orientaux",
        href: "/knowledge/item/samovars",
        image: "/kishib/items/samovars.jpg",
      },
      {
        title: "Bijoux",
        subtitle: "Bagues, perles, pierres",
        href: "/knowledge/item/jewelry",
        image: "/kishib/items/jewelry.jpg",
      },
      {
        title: "Bois sculpté",
        subtitle: "Coffres, portes, meubles",
        href: "/knowledge/item/woodwork",
        image: "/kishib/items/woodwork.jpg",
      },
    ],
  },

  fa: {
    dir: "rtl",
    eyebrow: "کاوش در دانشنامه",
    title: "از نوع شیء شروع کنید",
    description:
      "ابتدا شکل شیء را انتخاب کنید، سپس مواد، نشانه‌های اصالت و عوامل ارزش را بررسی کنید.",
    viewAll: "نمایش همه",
    items: [
      {
        title: "سینی‌ها و ظروف",
        subtitle: "مس، نقره، سرامیک، شیشه",
        href: "/knowledge/item/trays",
        image: "/kishib/items/trays.jpg",
      },
      {
        title: "گلدان‌ها",
        subtitle: "کریستال، شیشه، سرامیک",
        href: "/knowledge/item/vases",
        image: "/kishib/items/vases.jpg",
      },
      {
        title: "فرش و منسوجات",
        subtitle: "فرش دستباف، گلیم، دوخت",
        href: "/knowledge/item/rugs",
        image: "/kishib/items/rugs.jpg",
      },
      {
        title: "سماور و دله",
        subtitle: "اشیای فلزی شرقی",
        href: "/knowledge/item/samovars",
        image: "/kishib/items/samovars.jpg",
      },
      {
        title: "جواهرات و سنگ‌ها",
        subtitle: "انگشتر، مهره، عقیق",
        href: "/knowledge/item/jewelry",
        image: "/kishib/items/jewelry.jpg",
      },
      {
        title: "چوب کنده‌کاری",
        subtitle: "صندوق، در، مبلمان",
        href: "/knowledge/item/woodwork",
        image: "/kishib/items/woodwork.jpg",
      },
    ],
  },

  es: {
    dir: "ltr",
    eyebrow: "Explorar el índice",
    title: "Empieza por el tipo de pieza",
    description:
      "Elige primero la forma del objeto, luego revisa materiales, autenticidad y valor.",
    viewAll: "Ver todo",
    items: [
      {
        title: "Bandejas",
        subtitle: "Cobre, plata, cerámica",
        href: "/knowledge/item/trays",
        image: "/kishib/items/trays.jpg",
      },
      {
        title: "Jarrones",
        subtitle: "Cristal, vidrio, cerámica",
        href: "/knowledge/item/vases",
        image: "/kishib/items/vases.jpg",
      },
      {
        title: "Alfombras",
        subtitle: "Hechas a mano, kilim",
        href: "/knowledge/item/rugs",
        image: "/kishib/items/rugs.jpg",
      },
      {
        title: "Samovares",
        subtitle: "Objetos metálicos orientales",
        href: "/knowledge/item/samovars",
        image: "/kishib/items/samovars.jpg",
      },
      {
        title: "Joyas y piedras",
        subtitle: "Anillos, cuentas, gemas",
        href: "/knowledge/item/jewelry",
        image: "/kishib/items/jewelry.jpg",
      },
      {
        title: "Madera tallada",
        subtitle: "Cajas, puertas, muebles",
        href: "/knowledge/item/woodwork",
        image: "/kishib/items/woodwork.jpg",
      },
    ],
  },

  tr: {
    dir: "ltr",
    eyebrow: "Endeksi keşfet",
    title: "Parça türünden başla",
    description:
      "Önce nesnenin şeklini seç, sonra malzeme, özgünlük ve değer faktörlerine geç.",
    viewAll: "Tümünü gör",
    items: [
      {
        title: "Tepsiler",
        subtitle: "Bakır, gümüş, seramik",
        href: "/knowledge/item/trays",
        image: "/kishib/items/trays.jpg",
      },
      {
        title: "Vazolar",
        subtitle: "Kristal, cam, seramik",
        href: "/knowledge/item/vases",
        image: "/kishib/items/vases.jpg",
      },
      {
        title: "Halılar",
        subtitle: "El dokuma, kilim",
        href: "/knowledge/item/rugs",
        image: "/kishib/items/rugs.jpg",
      },
      {
        title: "Semaverler",
        subtitle: "Doğu metal objeleri",
        href: "/knowledge/item/samovars",
        image: "/kishib/items/samovars.jpg",
      },
      {
        title: "Takı ve taşlar",
        subtitle: "Yüzük, tesbih, taşlar",
        href: "/knowledge/item/jewelry",
        image: "/kishib/items/jewelry.jpg",
      },
      {
        title: "Oyma ahşap",
        subtitle: "Sandık, kapı, mobilya",
        href: "/knowledge/item/woodwork",
        image: "/kishib/items/woodwork.jpg",
      },
    ],
  },

  hi: {
    dir: "ltr",
    eyebrow: "इंडेक्स देखें",
    title: "वस्तु के प्रकार से शुरू करें",
    description:
      "पहले वस्तु का आकार चुनें, फिर सामग्री, प्रामाणिकता और मूल्य संकेत देखें।",
    viewAll: "सब देखें",
    items: [
      {
        title: "ट्रे और प्लेट",
        subtitle: "तांबा, चाँदी, सिरेमिक",
        href: "/knowledge/item/trays",
        image: "/kishib/items/trays.jpg",
      },
      {
        title: "फूलदान",
        subtitle: "क्रिस्टल, काँच, सिरेमिक",
        href: "/knowledge/item/vases",
        image: "/kishib/items/vases.jpg",
      },
      {
        title: "कालीन",
        subtitle: "हाथ से बने, किलिम",
        href: "/knowledge/item/rugs",
        image: "/kishib/items/rugs.jpg",
      },
      {
        title: "समोवर",
        subtitle: "पूर्वी धातु वस्तुएँ",
        href: "/knowledge/item/samovars",
        image: "/kishib/items/samovars.jpg",
      },
      {
        title: "आभूषण और पत्थर",
        subtitle: "अंगूठी, मोती, रत्न",
        href: "/knowledge/item/jewelry",
        image: "/kishib/items/jewelry.jpg",
      },
      {
        title: "नक्काशीदार लकड़ी",
        subtitle: "बक्से, दरवाज़े, फर्नीचर",
        href: "/knowledge/item/woodwork",
        image: "/kishib/items/woodwork.jpg",
      },
    ],
  },
};

type ItemTypeExplorerProps = {
  locale?: Locale;
};

export default function ItemTypeExplorer({
  locale = "ar",
}: ItemTypeExplorerProps) {
  const copy = copyByLocale[locale] ?? copyByLocale.ar;
  const isRtl = copy.dir === "rtl";

  return (
    <section
      dir={copy.dir}
      className="bg-[#f5f1e9] px-4 py-10 text-black sm:px-6 sm:py-14 lg:px-10 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <div
          className={[
            "mb-6 flex items-end justify-between gap-4 sm:mb-8",
            isRtl ? "text-right" : "text-left",
          ].join(" ")}
        >
          <div>
            <p className="mb-1 text-[11px] font-bold tracking-wide text-black/45 sm:text-xs">
              {copy.eyebrow}
            </p>

            <h2 className="text-2xl font-black tracking-tight text-black sm:text-4xl">
              {copy.title}
            </h2>

            <p className="mt-2 max-w-md text-xs leading-6 text-black/55 sm:text-sm">
              {copy.description}
            </p>
          </div>

          <Link
            href="/knowledge"
            className="hidden shrink-0 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-bold text-black/65 transition hover:border-black hover:text-black sm:inline-flex"
          >
            {copy.viewAll}
          </Link>
        </div>

        {/* Mobile horizontal cards */}
        <div className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:hidden">
          {copy.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative h-[220px] w-[168px] shrink-0 overflow-hidden rounded-[1.5rem] bg-black shadow-[0_18px_45px_rgba(0,0,0,0.16)]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover opacity-82 grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/22 to-transparent" />

              <div
                className={[
                  "absolute bottom-0 w-full p-4 text-white",
                  isRtl ? "text-right" : "text-left",
                ].join(" ")}
              >
                <h3 className="text-base font-black leading-5">
                  {item.title}
                </h3>
                <p className="mt-1 text-[11px] leading-4 text-white/68">
                  {item.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Desktop / tablet grid */}
        <div className="hidden grid-cols-2 gap-4 sm:grid lg:grid-cols-3">
          {copy.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative h-[260px] overflow-hidden rounded-[1.8rem] bg-black shadow-[0_22px_60px_rgba(0,0,0,0.14)]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover opacity-80 grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/24 to-transparent" />

              <div
                className={[
                  "absolute bottom-0 w-full p-5 text-white",
                  isRtl ? "text-right" : "text-left",
                ].join(" ")}
              >
                <h3 className="text-xl font-black">{item.title}</h3>
                <p className="mt-1 text-sm text-white/68">{item.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}