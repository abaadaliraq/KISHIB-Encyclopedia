import Link from "next/link";

type Locale = "ar" | "en" | "fr" | "fa" | "es" | "tr" | "hi";

type FooterCopy = {
  dir: "rtl" | "ltr";
  brand: string;
  subtitle: string;
  description: string;
  rights: string;
  contactTitle: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  notePlaceholder: string;
  sendButton: string;
  columns: {
    title: string;
    links: {
      label: string;
      href: string;
    }[];
  }[];
};

const copyByLocale: Record<Locale, FooterCopy> = {
  ar: {
    dir: "rtl",
    brand: "KISHIB",
    subtitle: "INDEX",
    description:
      "موسوعة رقمية للتحف والانتيكات ومؤشر أسعار تقديري مبني على المعرفة، التصنيف، ومراجع السوق.",
    rights: "©2026 KISHIB Index. جميع الحقوق محفوظة.",
    contactTitle: "تواصل معنا",
    namePlaceholder: "الاسم",
    emailPlaceholder: "البريد الإلكتروني",
    notePlaceholder: "ملاحظاتك",
    sendButton: "إرسال",
    columns: [
      {
        title: "الموسوعة",
        links: [
          { label: "الرئيسية", href: "/" },
          { label: "الأقسام", href: "/knowledge/categories" },
          { label: "المواد", href: "/knowledge/materials" },
          { label: "دليل القيمة", href: "/knowledge/value-factors" },
        ],
      },
      {
        title: "المؤشر",
        links: [
          { label: "مؤشر الأسعار", href: "/price-index" },
          { label: "مراجع السوق", href: "/references" },
          { label: "أنواع القطع", href: "/knowledge/items" },
          { label: "KISHIB Lens", href: "#" },
        ],
      },
      {
        title: "قانوني",
        links: [
          { label: "الشروط والأحكام", href: "/terms" },
          { label: "سياسة الخصوصية", href: "/privacy" },
          { label: "إخلاء المسؤولية", href: "/disclaimer" },
          { label: "تواصل", href: "/contact" },
        ],
      },
    ],
  },

  en: {
    dir: "ltr",
    brand: "KISHIB",
    subtitle: "INDEX",
    description:
      "A digital encyclopedia for antiques and a conditional price index built on knowledge, classification, and market references.",
    rights: "©2026 KISHIB Index. All rights reserved.",
    contactTitle: "Contact us",
    namePlaceholder: "Name",
    emailPlaceholder: "Email",
    notePlaceholder: "Your notes",
    sendButton: "Send",
    columns: [
      {
        title: "Encyclopedia",
        links: [
          { label: "Home", href: "/" },
          { label: "Categories", href: "/knowledge/categories" },
          { label: "Materials", href: "/knowledge/materials" },
          { label: "Value guide", href: "/knowledge/value-factors" },
        ],
      },
      {
        title: "Index",
        links: [
          { label: "Price index", href: "/price-index" },
          { label: "Market references", href: "/references" },
          { label: "Object types", href: "/knowledge/items" },
          { label: "KISHIB Lens", href: "#" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Terms & Conditions", href: "/terms" },
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Disclaimer", href: "/disclaimer" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },

  fr: {
    dir: "ltr",
    brand: "KISHIB",
    subtitle: "INDEX",
    description:
      "Une encyclopédie numérique des antiquités et un indice de prix conditionnel basé sur la connaissance, la classification et les références du marché.",
    rights: "©2026 KISHIB Index. Tous droits réservés.",
    contactTitle: "Contact",
    namePlaceholder: "Nom",
    emailPlaceholder: "Email",
    notePlaceholder: "Votre message",
    sendButton: "Envoyer",
    columns: [
      {
        title: "Encyclopédie",
        links: [
          { label: "Accueil", href: "/" },
          { label: "Catégories", href: "/knowledge/categories" },
          { label: "Matériaux", href: "/knowledge/materials" },
          { label: "Guide de valeur", href: "/knowledge/value-factors" },
        ],
      },
      {
        title: "Indice",
        links: [
          { label: "Indice des prix", href: "/price-index" },
          { label: "Références", href: "/references" },
          { label: "Types d’objets", href: "/knowledge/items" },
          { label: "KISHIB Lens", href: "#" },
        ],
      },
      {
        title: "Légal",
        links: [
          { label: "Conditions", href: "/terms" },
          { label: "Confidentialité", href: "/privacy" },
          { label: "Avertissement", href: "/disclaimer" },
          { label: "Contact", href: "/contact" },
        ],
      },
    ],
  },

  fa: {
    dir: "rtl",
    brand: "KISHIB",
    subtitle: "INDEX",
    description:
      "دانشنامه‌ای دیجیتال برای عتیقه‌جات و شاخص قیمت مشروط بر پایه دانش، دسته‌بندی و مراجع بازار.",
    rights: "©2026 KISHIB Index. همه حقوق محفوظ است.",
    contactTitle: "تماس با ما",
    namePlaceholder: "نام",
    emailPlaceholder: "ایمیل",
    notePlaceholder: "یادداشت شما",
    sendButton: "ارسال",
    columns: [
      {
        title: "دانشنامه",
        links: [
          { label: "خانه", href: "/" },
          { label: "دسته‌بندی‌ها", href: "/knowledge/categories" },
          { label: "مواد", href: "/knowledge/materials" },
          { label: "راهنمای ارزش", href: "/knowledge/value-factors" },
        ],
      },
      {
        title: "شاخص",
        links: [
          { label: "شاخص قیمت", href: "/price-index" },
          { label: "مراجع بازار", href: "/references" },
          { label: "نوع اشیا", href: "/knowledge/items" },
          { label: "KISHIB Lens", href: "#" },
        ],
      },
      {
        title: "قانونی",
        links: [
          { label: "شرایط و قوانین", href: "/terms" },
          { label: "حریم خصوصی", href: "/privacy" },
          { label: "سلب مسئولیت", href: "/disclaimer" },
          { label: "تماس", href: "/contact" },
        ],
      },
    ],
  },

  es: {
    dir: "ltr",
    brand: "KISHIB",
    subtitle: "INDEX",
    description:
      "Una enciclopedia digital de antigüedades y un índice de precios condicional basado en conocimiento, clasificación y referencias de mercado.",
    rights: "©2026 KISHIB Index. Todos los derechos reservados.",
    contactTitle: "Contacto",
    namePlaceholder: "Nombre",
    emailPlaceholder: "Email",
    notePlaceholder: "Tus notas",
    sendButton: "Enviar",
    columns: [
      {
        title: "Enciclopedia",
        links: [
          { label: "Inicio", href: "/" },
          { label: "Categorías", href: "/knowledge/categories" },
          { label: "Materiales", href: "/knowledge/materials" },
          { label: "Guía de valor", href: "/knowledge/value-factors" },
        ],
      },
      {
        title: "Índice",
        links: [
          { label: "Índice de precios", href: "/price-index" },
          { label: "Referencias", href: "/references" },
          { label: "Tipos de pieza", href: "/knowledge/items" },
          { label: "KISHIB Lens", href: "#" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Términos", href: "/terms" },
          { label: "Privacidad", href: "/privacy" },
          { label: "Aviso legal", href: "/disclaimer" },
          { label: "Contacto", href: "/contact" },
        ],
      },
    ],
  },

  tr: {
    dir: "ltr",
    brand: "KISHIB",
    subtitle: "INDEX",
    description:
      "Antikalar için dijital ansiklopedi ve bilgi, sınıflandırma ve piyasa referanslarına dayalı koşullu fiyat endeksi.",
    rights: "©2026 KISHIB Index. Tüm hakları saklıdır.",
    contactTitle: "İletişim",
    namePlaceholder: "Ad",
    emailPlaceholder: "E-posta",
    notePlaceholder: "Notlarınız",
    sendButton: "Gönder",
    columns: [
      {
        title: "Ansiklopedi",
        links: [
          { label: "Ana sayfa", href: "/" },
          { label: "Kategoriler", href: "/knowledge/categories" },
          { label: "Malzemeler", href: "/knowledge/materials" },
          { label: "Değer rehberi", href: "/knowledge/value-factors" },
        ],
      },
      {
        title: "Endeks",
        links: [
          { label: "Fiyat endeksi", href: "/price-index" },
          { label: "Piyasa referansları", href: "/references" },
          { label: "Parça türleri", href: "/knowledge/items" },
          { label: "KISHIB Lens", href: "#" },
        ],
      },
      {
        title: "Yasal",
        links: [
          { label: "Şartlar", href: "/terms" },
          { label: "Gizlilik", href: "/privacy" },
          { label: "Sorumluluk reddi", href: "/disclaimer" },
          { label: "İletişim", href: "/contact" },
        ],
      },
    ],
  },

  hi: {
    dir: "ltr",
    brand: "KISHIB",
    subtitle: "INDEX",
    description:
      "प्राचीन वस्तुओं के लिए डिजिटल ज्ञानकोश और ज्ञान, वर्गीकरण व बाज़ार संदर्भों पर आधारित शर्तीय मूल्य सूचक।",
    rights: "©2026 KISHIB Index. सभी अधिकार सुरक्षित।",
    contactTitle: "संपर्क करें",
    namePlaceholder: "नाम",
    emailPlaceholder: "ईमेल",
    notePlaceholder: "आपका संदेश",
    sendButton: "भेजें",
    columns: [
      {
        title: "ज्ञानकोश",
        links: [
          { label: "होम", href: "/" },
          { label: "श्रेणियाँ", href: "/knowledge/categories" },
          { label: "सामग्री", href: "/knowledge/materials" },
          { label: "मूल्य गाइड", href: "/knowledge/value-factors" },
        ],
      },
      {
        title: "सूचक",
        links: [
          { label: "मूल्य सूचक", href: "/price-index" },
          { label: "बाज़ार संदर्भ", href: "/references" },
          { label: "वस्तु प्रकार", href: "/knowledge/items" },
          { label: "KISHIB Lens", href: "#" },
        ],
      },
      {
        title: "कानूनी",
        links: [
          { label: "नियम", href: "/terms" },
          { label: "गोपनीयता", href: "/privacy" },
          { label: "अस्वीकरण", href: "/disclaimer" },
          { label: "संपर्क", href: "/contact" },
        ],
      },
    ],
  },
};

type KishibFooterProps = {
  locale?: Locale;
};

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path
        d="M14.2 8.2H16V5.4C15.7 5.35 14.6 5.25 13.4 5.25C10.9 5.25 9.2 6.75 9.2 9.55V12H6.5V15.15H9.2V22H12.45V15.15H15.15L15.6 12H12.45V9.85C12.45 8.95 12.7 8.2 14.2 8.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path
        d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2C22 19.4 19.4 22 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2ZM16.2 20C18.3 20 20 18.3 20 16.2V7.8C20 5.7 18.3 4 16.2 4H7.8C5.7 4 4 5.7 4 7.8V16.2C4 18.3 5.7 20 7.8 20H16.2ZM12 7.3C14.6 7.3 16.7 9.4 16.7 12C16.7 14.6 14.6 16.7 12 16.7C9.4 16.7 7.3 14.6 7.3 12C7.3 9.4 9.4 7.3 12 7.3ZM12 14.8C13.55 14.8 14.8 13.55 14.8 12C14.8 10.45 13.55 9.2 12 9.2C10.45 9.2 9.2 10.45 9.2 12C9.2 13.55 10.45 14.8 12 14.8ZM17 6.8C17.65 6.8 18.2 7.35 18.2 8C18.2 8.65 17.65 9.2 17 9.2C16.35 9.2 15.8 8.65 15.8 8C15.8 7.35 16.35 6.8 17 6.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
      <path
        d="M4.5 5H19.5C20.9 5 22 6.1 22 7.5V16.5C22 17.9 20.9 19 19.5 19H4.5C3.1 19 2 17.9 2 16.5V7.5C2 6.1 3.1 5 4.5 5ZM4.3 7.3L12 12.4L19.7 7.3C19.55 7.1 19.3 7 19.5 7H4.5C4.7 7 4.45 7.1 4.3 7.3ZM20 9.2L12.55 14.15C12.2 14.4 11.8 14.4 11.45 14.15L4 9.2V16.5C4 16.8 4.2 17 4.5 17H19.5C19.8 17 20 16.8 20 16.5V9.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function KishibFooter({ locale = "ar" }: KishibFooterProps) {
  const copy = copyByLocale[locale] ?? copyByLocale.ar;
  const isRtl = copy.dir === "rtl";

  return (
    <>
      {/* Cover image before footer */}
      <section className="relative h-[340px] overflow-hidden bg-black sm:h-[420px] lg:h-[520px]">
        <img
          src="/kishib/footer-cover.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/26" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/18 to-transparent" />
      </section>

      <footer dir={copy.dir} className="bg-black text-white">
        <div className="px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
          <div className="mx-auto max-w-7xl">
            {/* Center brand */}
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-[11px] font-bold tracking-[0.45em] text-white/38">
                {copy.subtitle}
              </p>

              <h2 className="mt-3 text-5xl font-black leading-none tracking-[-0.06em] text-white sm:text-7xl lg:text-8xl">
                {copy.brand}
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
                {copy.description}
              </p>

              <div className="mt-7 flex justify-center gap-3">
                <Link
                  href="mailto:info@kishib.com"
                  aria-label="Email"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-white/70 transition hover:bg-white hover:text-black"
                >
                  <MailIcon />
                </Link>

                <Link
                  href="#"
                  aria-label="Facebook"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-white/70 transition hover:bg-white hover:text-black"
                >
                  <FacebookIcon />
                </Link>

                <Link
                  href="#"
                  aria-label="Instagram"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-white/70 transition hover:bg-white hover:text-black"
                >
                  <InstagramIcon />
                </Link>
              </div>
            </div>

            <div className="mt-12 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-[1.05fr_0.95fr]">
              {/* Links */}
              <div className="grid grid-cols-2 gap-7 sm:grid-cols-3">
                {copy.columns.map((column) => (
                  <div
                    key={column.title}
                    className={isRtl ? "text-right" : "text-left"}
                  >
                    <h3 className="text-xs font-black text-white/88">
                      {column.title}
                    </h3>

                    <div className="mt-4 grid gap-2.5">
                      {column.links.map((link) => (
                        <Link
                          key={`${column.title}-${link.label}`}
                          href={link.href}
                          className="text-[11px] font-medium text-white/42 transition hover:text-white sm:text-xs"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Contact form */}
              <div className={isRtl ? "text-right" : "text-left"}>
                <h3 className="text-xs font-black text-white/88">
                  {copy.contactTitle}
                </h3>

                <form className="mt-4 grid gap-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder={copy.namePlaceholder}
                      className="h-11 rounded-2xl border border-white/10 bg-white/[0.045] px-4 text-xs text-white outline-none placeholder:text-white/30 focus:border-white/28"
                    />

                    <input
                      type="email"
                      placeholder={copy.emailPlaceholder}
                      className="h-11 rounded-2xl border border-white/10 bg-white/[0.045] px-4 text-xs text-white outline-none placeholder:text-white/30 focus:border-white/28"
                    />
                  </div>

                  <textarea
                    placeholder={copy.notePlaceholder}
                    rows={4}
                    className="resize-none rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 text-xs text-white outline-none placeholder:text-white/30 focus:border-white/28"
                  />

                  <button
                    type="button"
                    className="w-fit rounded-full bg-white px-6 py-3 text-xs font-black text-black transition hover:bg-white/85"
                  >
                    {copy.sendButton}
                  </button>
                </form>
              </div>
            </div>

            <div
              className={[
                "mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[11px] text-white/36 sm:flex-row sm:items-center sm:justify-between",
                isRtl ? "text-right" : "text-left",
              ].join(" ")}
            >
              <p>{copy.rights}</p>
              <p>Built for KISHIB Web</p>
            </div>
          </div>
        </div>

       <div className="select-none overflow-hidden border-t border-white/5 px-4 py-5">
  <p className="text-center text-[42px] font-black leading-none tracking-[-0.06em] text-white/[0.10] sm:text-[72px] lg:text-[96px]">
    KISHIB
  </p>
</div>
      </footer>
    </>
  );
}