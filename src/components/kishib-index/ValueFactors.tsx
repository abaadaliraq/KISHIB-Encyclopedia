import Link from "next/link";

type Locale = "ar" | "en" | "fr" | "fa" | "es" | "tr" | "hi";

type ValueCopy = {
  dir: "rtl" | "ltr";
  eyebrow: string;
  title: string;
  description: string;
  button: string;
  imageAlt: string;
};

const copyByLocale: Record<Locale, ValueCopy> = {
  ar: {
    dir: "rtl",
    eyebrow: "عوامل التقييم",
    title: "كيف تُقرأ قيمة القطعة؟",
    description:
      "قيمة التحفة لا تُقرأ من شكلها فقط. المادة، العمر، الحالة، الندرة، الصناعة، والختم كلها عناصر تغيّر التقييم. هذا الدليل يشرح لك كيف تنظر إلى القطعة بطريقة أدق قبل الحكم على قيمتها.",
    button: "اقرأ الدليل الكامل",
    imageAlt: "خلفية عن عوامل تقييم التحف",
  },

  en: {
    dir: "ltr",
    eyebrow: "Valuation factors",
    title: "How is an object’s value read?",
    description:
      "An antique is not valued by appearance alone. Material, age, condition, rarity, craftsmanship, and marks all affect the reading. This guide explains how to look at an object with more precision before judging its value.",
    button: "Read the full guide",
    imageAlt: "Background about antique valuation factors",
  },

  fr: {
    dir: "ltr",
    eyebrow: "Facteurs d’évaluation",
    title: "Comment lire la valeur d’un objet ?",
    description:
      "La valeur d’une antiquité ne dépend pas seulement de son apparence. Le matériau, l’âge, l’état, la rareté, la fabrication et les marques changent l’évaluation. Ce guide explique comment observer une pièce avec plus de précision.",
    button: "Lire le guide complet",
    imageAlt: "Fond sur les facteurs d’évaluation",
  },

  fa: {
    dir: "rtl",
    eyebrow: "عوامل ارزش‌گذاری",
    title: "ارزش یک شیء چگونه خوانده می‌شود؟",
    description:
      "ارزش یک عتیقه فقط از ظاهر آن مشخص نمی‌شود. ماده، قدمت، وضعیت، کمیابی، ساخت و نشان‌ها همگی در ارزیابی اثر دارند. این راهنما کمک می‌کند پیش از قضاوت، شیء را دقیق‌تر بررسی کنید.",
    button: "مطالعه راهنمای کامل",
    imageAlt: "پس‌زمینه عوامل ارزش‌گذاری عتیقه",
  },

  es: {
    dir: "ltr",
    eyebrow: "Factores de valoración",
    title: "¿Cómo se lee el valor de una pieza?",
    description:
      "Una antigüedad no se valora solo por su apariencia. Material, edad, estado, rareza, fabricación y marcas influyen en la lectura. Esta guía explica cómo observar una pieza con más precisión antes de juzgar su valor.",
    button: "Leer la guía completa",
    imageAlt: "Fondo sobre factores de valoración",
  },

  tr: {
    dir: "ltr",
    eyebrow: "Değerleme faktörleri",
    title: "Bir parçanın değeri nasıl okunur?",
    description:
      "Bir antikanın değeri yalnızca görünüşüyle belirlenmez. Malzeme, yaş, kondisyon, nadirlik, işçilik ve işaretler değerlendirmeyi etkiler. Bu rehber, bir parçaya daha doğru bakmayı açıklar.",
    button: "Tam rehberi oku",
    imageAlt: "Antika değerleme faktörleri arka planı",
  },

  hi: {
    dir: "ltr",
    eyebrow: "मूल्यांकन कारक",
    title: "किसी वस्तु का मूल्य कैसे समझा जाता है?",
    description:
      "किसी प्राचीन वस्तु का मूल्य केवल उसके रूप से तय नहीं होता। सामग्री, आयु, स्थिति, दुर्लभता, कारीगरी और चिह्न सभी असर डालते हैं। यह गाइड वस्तु को अधिक सटीक तरीके से समझने में मदद करता है।",
    button: "पूरा गाइड पढ़ें",
    imageAlt: "प्राचीन वस्तु मूल्यांकन पृष्ठभूमि",
  },
};

type ValueFactorsProps = {
  locale?: Locale;
};

export default function ValueFactors({ locale = "ar" }: ValueFactorsProps) {
  const copy = copyByLocale[locale] ?? copyByLocale.ar;
  const isRtl = copy.dir === "rtl";

  return (
    <section dir={copy.dir} className="relative bg-black text-white">
      {/* فيد أسود بسيط يربط القسم باللي فوقه */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-24 bg-gradient-to-b from-black to-transparent" />

      <div className="relative min-h-[560px] overflow-hidden border-y border-white/8 bg-black sm:min-h-[660px] lg:min-h-[760px]">
        {/* صورة الخلفية */}
        <img
          src="/kishib/value-factors-bg.jpg"
          alt={copy.imageAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* أوفرلاي أسود فقط */}
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/22 to-black/22" />

        {/* تدرج خاص بجهة النص */}
        <div
          className={[
            "absolute inset-0",
            isRtl
              ? "bg-gradient-to-l from-black/86 via-black/48 to-transparent"
              : "bg-gradient-to-r from-black/86 via-black/48 to-transparent",
          ].join(" ")}
        />

        <div className="relative z-30 min-h-[560px] px-5 py-20 sm:min-h-[660px] sm:px-8 lg:min-h-[760px] lg:px-10">
          <div className="mx-auto flex h-full min-h-[420px] max-w-7xl items-center sm:min-h-[520px] lg:min-h-[620px]">
            <div
              dir={copy.dir}
              className={[
                "w-full max-w-[620px]",
                isRtl ? "mr-0 ml-auto text-right" : "ml-0 mr-auto text-left",
              ].join(" ")}
            >
              <p className="mb-4 text-[11px] font-bold tracking-[0.22em] text-white/48 sm:text-xs">
                {copy.eyebrow}
              </p>

              <h2 className="text-[34px] font-black leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                {copy.title}
              </h2>

              <p className="mt-5 max-w-[540px] text-sm font-normal leading-7 text-white/70 sm:text-base sm:leading-8 lg:text-lg lg:leading-9">
                {copy.description}
              </p>

              <Link
                href="/knowledge/value-factors"
                className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-bold text-black shadow-[0_18px_55px_rgba(0,0,0,0.28)] transition hover:bg-white/85 sm:px-7 sm:py-3.5"
              >
                {copy.button}
              </Link>
            </div>
          </div>
        </div>

        {/* فيد سفلي بسيط */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-20 bg-gradient-to-t from-black/55 to-transparent" />
      </div>
    </section>
  );
}