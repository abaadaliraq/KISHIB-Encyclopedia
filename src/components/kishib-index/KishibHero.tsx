"use client";

import { useEffect, useMemo, useState } from "react";

type Locale = "ar" | "en" | "fr" | "fa" | "es" | "tr" | "hi";

type HeroCopy = {
  dir: "rtl" | "ltr";
  topLabel: string;
  searchLabel: string;
  searchPlaceholder: string;
  slides: {
    title: string;
    text: string;
    image: string;
  }[];
};

const copyByLocale: Record<Locale, HeroCopy> = {
  ar: {
    dir: "rtl",
    topLabel: "موسوعة التحف ومؤشر الأسعار الذكي",
    searchLabel: "بحث",
    searchPlaceholder: "ابحث: صينية نحاس، سجادة فارسية، فازة كريستال...",
    slides: [
      {
        title: "KISHIB Index",
        text: "موسوعة ذكية لفهم التحف، المواد، الأصالة، والقيمة.",
        image: "/kishib/hero-1.jpg",
      },
      {
        title: "دليل التحف",
        text: "معلومات واضحة عن القطع التراثية والانتيكات.",
        image: "/kishib/hero-2.jpg",
      },
      {
        title: "مؤشر الأسعار",
        text: "نطاقات سعر تقديرية تساعد على قراءة السوق.",
        image: "/kishib/hero-3.jpg",
      },
      {
        title: "معرفة موثوقة",
        text: "تصنيفات، علامات أصالة، وملاحظات قبل التقييم.",
        image: "/kishib/hero-4.jpg",
      },
    ],
  },

  en: {
    dir: "ltr",
    topLabel: "Antiques encyclopedia and smart price index",
    searchLabel: "Search",
    searchPlaceholder: "Search: copper tray, Persian rug, crystal vase...",
    slides: [
      {
        title: "KISHIB Index",
        text: "A smart encyclopedia for antiques, materials, authenticity, and value.",
        image: "/kishib/hero-1.jpg",
      },
      {
        title: "Antique Guide",
        text: "Clear knowledge about heritage objects and collectible antiques.",
        image: "/kishib/hero-2.jpg",
      },
      {
        title: "Price Index",
        text: "Estimated ranges to read the market with clarity.",
        image: "/kishib/hero-3.jpg",
      },
      {
        title: "Trusted Knowledge",
        text: "Categories, authenticity signs, and practical notes.",
        image: "/kishib/hero-4.jpg",
      },
    ],
  },

  fr: {
    dir: "ltr",
    topLabel: "Encyclopédie des antiquités et indice intelligent des prix",
    searchLabel: "Chercher",
    searchPlaceholder: "Chercher : plateau en cuivre, tapis persan...",
    slides: [
      {
        title: "KISHIB Index",
        text: "Une encyclopédie intelligente des antiquités, matériaux et valeurs.",
        image: "/kishib/hero-1.jpg",
      },
      {
        title: "Guide des antiquités",
        text: "Des informations claires sur les objets anciens.",
        image: "/kishib/hero-2.jpg",
      },
      {
        title: "Indice des prix",
        text: "Des fourchettes estimatives pour comprendre le marché.",
        image: "/kishib/hero-3.jpg",
      },
      {
        title: "Savoir fiable",
        text: "Catégories, signes d’authenticité et notes pratiques.",
        image: "/kishib/hero-4.jpg",
      },
    ],
  },

  fa: {
    dir: "rtl",
    topLabel: "دانشنامه عتیقه‌جات و شاخص هوشمند قیمت",
    searchLabel: "جستجو",
    searchPlaceholder: "جستجو: سینی مسی، فرش ایرانی، گلدان کریستال...",
    slides: [
      {
        title: "KISHIB Index",
        text: "دانشنامه‌ای هوشمند برای شناخت عتیقه‌جات، مواد و ارزش.",
        image: "/kishib/hero-1.jpg",
      },
      {
        title: "راهنمای عتیقه‌جات",
        text: "اطلاعات روشن درباره اشیای تاریخی و کلکسیونی.",
        image: "/kishib/hero-2.jpg",
      },
      {
        title: "شاخص قیمت",
        text: "بازه‌های تقریبی قیمت برای درک بهتر بازار.",
        image: "/kishib/hero-3.jpg",
      },
      {
        title: "دانش قابل اعتماد",
        text: "دسته‌بندی‌ها، نشانه‌های اصالت و نکات کاربردی.",
        image: "/kishib/hero-4.jpg",
      },
    ],
  },

  es: {
    dir: "ltr",
    topLabel: "Enciclopedia de antigüedades e índice inteligente de precios",
    searchLabel: "Buscar",
    searchPlaceholder: "Buscar: bandeja de cobre, alfombra persa...",
    slides: [
      {
        title: "KISHIB Index",
        text: "Una enciclopedia inteligente sobre antigüedades, materiales y valor.",
        image: "/kishib/hero-1.jpg",
      },
      {
        title: "Guía de antigüedades",
        text: "Información clara sobre piezas patrimoniales.",
        image: "/kishib/hero-2.jpg",
      },
      {
        title: "Índice de precios",
        text: "Rangos estimados para entender mejor el mercado.",
        image: "/kishib/hero-3.jpg",
      },
      {
        title: "Conocimiento confiable",
        text: "Categorías, señales de autenticidad y notas prácticas.",
        image: "/kishib/hero-4.jpg",
      },
    ],
  },

  tr: {
    dir: "ltr",
    topLabel: "Antika ansiklopedisi ve akıllı fiyat endeksi",
    searchLabel: "Ara",
    searchPlaceholder: "Ara: bakır tepsi, İran halısı, kristal vazo...",
    slides: [
      {
        title: "KISHIB Index",
        text: "Antikalar, malzemeler, özgünlük ve değer için akıllı ansiklopedi.",
        image: "/kishib/hero-1.jpg",
      },
      {
        title: "Antika Rehberi",
        text: "Tarihi ve koleksiyonluk parçalar hakkında net bilgiler.",
        image: "/kishib/hero-2.jpg",
      },
      {
        title: "Fiyat Endeksi",
        text: "Piyasayı okumak için tahmini fiyat aralıkları.",
        image: "/kishib/hero-3.jpg",
      },
      {
        title: "Güvenilir Bilgi",
        text: "Kategoriler, özgünlük işaretleri ve pratik notlar.",
        image: "/kishib/hero-4.jpg",
      },
    ],
  },

  hi: {
    dir: "ltr",
    topLabel: "प्राचीन वस्तुओं का ज्ञानकोश और स्मार्ट मूल्य सूचक",
    searchLabel: "खोजें",
    searchPlaceholder: "खोजें: तांबे की ट्रे, फारसी कालीन...",
    slides: [
      {
        title: "KISHIB Index",
        text: "प्राचीन वस्तुओं, सामग्री, प्रामाणिकता और मूल्य के लिए स्मार्ट ज्ञानकोश।",
        image: "/kishib/hero-1.jpg",
      },
      {
        title: "Antique Guide",
        text: "विरासत और संग्रहणीय वस्तुओं के बारे में स्पष्ट जानकारी।",
        image: "/kishib/hero-2.jpg",
      },
      {
        title: "Price Index",
        text: "बाज़ार को समझने के लिए अनुमानित मूल्य सीमाएँ।",
        image: "/kishib/hero-3.jpg",
      },
      {
        title: "Trusted Knowledge",
        text: "श्रेणियाँ, प्रामाणिकता संकेत और व्यावहारिक नोट्स।",
        image: "/kishib/hero-4.jpg",
      },
    ],
  },
};

type KishibHeroProps = {
  locale?: Locale;
};


const heroInsightCardsByLocale = {
  ar: [
    {
      title: "موسوعة منظمة",
      text: "تصنيفات واضحة للقطع، المواد، المناشئ، والعوامل التي تؤثر على القيمة.",
    },
    {
      title: "مؤشر أسعار",
      text: "نطاقات سعرية مشروطة حسب الحالة، العمر، الخامة، والمراجع السوقية.",
    },
    {
      title: "دعم التقييم",
      text: "معرفة مبنية لخدمة KISHIB Lens وتحسين قراءة القطع قبل الحكم النهائي.",
    },
  ],
  en: [
    {
      title: "Structured encyclopedia",
      text: "Clear categories for objects, materials, origins, and value factors.",
    },
    {
      title: "Price index",
      text: "Conditional ranges based on condition, age, material, and market references.",
    },
    {
      title: "Valuation support",
      text: "Knowledge built to support KISHIB Lens and improve object reading.",
    },
  ],
  fr: [
    {
      title: "Encyclopédie structurée",
      text: "Catégories claires pour les objets, matériaux, origines et facteurs de valeur.",
    },
    {
      title: "Indice des prix",
      text: "Fourchettes conditionnelles selon l’état, l’âge, la matière et le marché.",
    },
    {
      title: "Support d’évaluation",
      text: "Une base de connaissance conçue pour soutenir KISHIB Lens.",
    },
  ],
  fa: [
    {
      title: "دانشنامه منظم",
      text: "دسته‌بندی روشن برای اشیا، مواد، منشأ و عوامل مؤثر بر ارزش.",
    },
    {
      title: "شاخص قیمت",
      text: "بازه‌های مشروط بر اساس وضعیت، قدمت، ماده و مراجع بازار.",
    },
    {
      title: "پشتیبان ارزیابی",
      text: "دانشی ساخته‌شده برای پشتیبانی از KISHIB Lens.",
    },
  ],
  es: [
    {
      title: "Enciclopedia organizada",
      text: "Categorías claras para piezas, materiales, orígenes y factores de valor.",
    },
    {
      title: "Índice de precios",
      text: "Rangos condicionados por estado, edad, material y referencias de mercado.",
    },
    {
      title: "Apoyo a la valoración",
      text: "Conocimiento creado para apoyar KISHIB Lens.",
    },
  ],
  tr: [
    {
      title: "Düzenli ansiklopedi",
      text: "Objeler, malzemeler, kökenler ve değer faktörleri için net yapı.",
    },
    {
      title: "Fiyat endeksi",
      text: "Kondisyon, yaş, malzeme ve piyasa referanslarına göre aralıklar.",
    },
    {
      title: "Değerleme desteği",
      text: "KISHIB Lens’i desteklemek için oluşturulmuş bilgi tabanı.",
    },
  ],
  hi: [
    {
      title: "संगठित ज्ञानकोश",
      text: "वस्तु, सामग्री, स्रोत और मूल्य कारकों के लिए स्पष्ट श्रेणियाँ।",
    },
    {
      title: "मूल्य सूचक",
      text: "स्थिति, आयु, सामग्री और बाज़ार संदर्भों पर आधारित सीमाएँ।",
    },
    {
      title: "मूल्यांकन सहायता",
      text: "KISHIB Lens को बेहतर बनाने के लिए बनाई गई जानकारी।",
    },
  ],
} as const;


export default function KishibHero({ locale = "ar" }: KishibHeroProps) {
  const copy = copyByLocale[locale] ?? copyByLocale.ar;
  
  const [active, setActive] = useState(0);

  const isRtl = copy.dir === "rtl";
  const slide = useMemo(() => copy.slides[active], [active, copy.slides]);

  const insightCards =
  heroInsightCardsByLocale[locale as keyof typeof heroInsightCardsByLocale] ??
  heroInsightCardsByLocale.ar;


  useEffect(() => {
    setActive(0);
  }, [locale]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % copy.slides.length);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [copy.slides.length]);

  return (
    <section className="w-full bg-white text-black">
<div className="relative h-[480px] w-full overflow-visible bg-black sm:h-[560px] lg:h-[680px] xl:h-[740px]">
          {copy.slides.map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className={[
              "absolute inset-0 transition-opacity duration-1000 ease-out",
              active === index ? "opacity-100" : "opacity-0",
            ].join(" ")}
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/42" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/42 to-black/18" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/35" />
          </div>
        ))}

        <div className="absolute inset-x-0 top-[50%] z-20 -translate-y-1/2 sm:top-[43%] lg:top-[46%]">
          <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
            <div
              dir={copy.dir}
              className={[
                "w-full max-w-[292px] sm:max-w-[520px] lg:max-w-[620px]",
                isRtl ? "ml-auto text-right" : "mr-auto text-left",
              ].join(" ")}
            >
              <p className="mb-4 hidden rounded-full bg-white/92 px-4 py-2 text-[11px] font-bold text-black shadow-sm backdrop-blur-md sm:inline-flex sm:text-xs">
                {copy.topLabel}
              </p>

              <h1 className="text-[28px] font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                {slide.title}
              </h1>

              <p className="mt-2 max-w-[250px] text-[10px] font-normal leading-5 text-white/72 sm:max-w-xl sm:text-sm lg:text-base">
                {slide.text}
              </p>

              <div
                dir={copy.dir}
                className="mt-4 flex w-full max-w-[276px] items-center rounded-full bg-white/94 p-1 shadow-[0_14px_38px_rgba(0,0,0,0.22)] sm:max-w-[520px] sm:p-1.5 lg:mt-7 lg:max-w-[620px]"
              >
                <input
                  placeholder={copy.searchPlaceholder}
                  className={[
                    "h-8 min-w-0 flex-1 rounded-full bg-transparent px-3 text-[9.5px] font-normal text-black outline-none placeholder:text-black/32 sm:h-11 sm:px-4 sm:text-sm",
                    isRtl ? "text-right" : "text-left",
                  ].join(" ")}
                />

                <button className="h-8 shrink-0 rounded-full bg-black px-3 text-[9.5px] font-semibold text-white transition hover:bg-black/80 sm:h-11 sm:px-6 sm:text-sm">
                  {copy.searchLabel}
                </button>
              </div>

              <div className="mt-4 flex justify-start gap-1.5 sm:mt-6 sm:gap-2">
                {copy.slides.map((item, index) => (
                  <button
                    key={`${item.title}-dot-${index}`}
                    onClick={() => setActive(index)}
                    aria-label={`slide ${index + 1}`}
                    className={[
                      "h-1.5 rounded-full transition-all duration-300 sm:h-2",
                      active === index
                        ? "w-7 bg-white sm:w-10"
                        : "w-1.5 bg-white/45 sm:w-2",
                    ].join(" ")}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-28 bg-gradient-to-t from-black/75 to-transparent" />
      </div>
<div className="pointer-events-none absolute inset-x-0 bottom-40 z-30 translate-y-1/2 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-3 sm:grid-cols-3">
    {insightCards.map((card, index) => (
      <div
        key={card.title}
        className={[
          "pointer-events-auto rounded-[1.35rem] border border-black/10 bg-white px-4 py-4 text-black shadow-[0_18px_60px_rgba(0,0,0,0.18)]",
          "sm:px-5 sm:py-5",
          isRtl ? "text-right" : "text-left",
        ].join(" ")}
      >
        <div
          className={[
            "mb-4 flex items-center justify-between gap-3",
            isRtl ? "flex-row" : "flex-row-reverse",
          ].join(" ")}
        >
          <span className="text-[10px] font-black tracking-[0.22em] text-black/28">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="h-2 w-2 rounded-full bg-black" />
        </div>

        <h3 className="text-sm font-black leading-tight text-black sm:text-base">
          {card.title}
        </h3>

        <p className="mt-2 text-[11px] leading-5 text-black/50 sm:text-xs sm:leading-6">
          {card.text}
        </p>
      </div>
    ))}
  </div>
</div>
    </section>
  );
}