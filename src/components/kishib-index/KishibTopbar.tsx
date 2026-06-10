"use client";

import Link from "next/link";
import { ChevronDown, Globe2, Menu, X } from "lucide-react";
import { useState } from "react";

type Locale = "ar" | "en" | "fr" | "fa" | "es" | "tr" | "hi";

type KishibTopbarProps = {
  locale?: Locale;
  onLocaleChange?: (locale: Locale) => void;
};

const languages: { code: Locale; label: string; short: string }[] = [
  { code: "ar", label: "العربية", short: "AR" },
  { code: "en", label: "English", short: "EN" },
  { code: "fr", label: "Français", short: "FR" },
  { code: "fa", label: "فارسی", short: "FA" },
  { code: "es", label: "Español", short: "ES" },
  { code: "tr", label: "Türkçe", short: "TR" },
  { code: "hi", label: "हिन्दी", short: "HI" },
];

const navByLocale: Record<
  Locale,
  {
    dir: "rtl" | "ltr";
    menuLabel: string;
    home: string;
    categories: string;
    priceIndex: string;
    references: string;
  }
> = {
  ar: {
    dir: "rtl",
    menuLabel: "القائمة",
    home: "الموسوعة",
    categories: "الأقسام",
    priceIndex: "مؤشر الأسعار",
    references: "المراجع",
  },
  en: {
    dir: "ltr",
    menuLabel: "Menu",
    home: "Encyclopedia",
    categories: "Categories",
    priceIndex: "Price Index",
    references: "References",
  },
  fr: {
    dir: "ltr",
    menuLabel: "Menu",
    home: "Encyclopédie",
    categories: "Catégories",
    priceIndex: "Indice des prix",
    references: "Références",
  },
  fa: {
    dir: "rtl",
    menuLabel: "فهرست",
    home: "دانشنامه",
    categories: "دسته‌بندی‌ها",
    priceIndex: "شاخص قیمت",
    references: "منابع",
  },
  es: {
    dir: "ltr",
    menuLabel: "Menú",
    home: "Enciclopedia",
    categories: "Categorías",
    priceIndex: "Índice de precios",
    references: "Referencias",
  },
  tr: {
    dir: "ltr",
    menuLabel: "Menü",
    home: "Ansiklopedi",
    categories: "Kategoriler",
    priceIndex: "Fiyat Endeksi",
    references: "Referanslar",
  },
  hi: {
    dir: "ltr",
    menuLabel: "मेनू",
    home: "ज्ञानकोश",
    categories: "श्रेणियाँ",
    priceIndex: "मूल्य सूचक",
    references: "संदर्भ",
  },
};

export default function KishibTopbar({
  locale = "ar",
  onLocaleChange,
}: KishibTopbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const copy = navByLocale[locale] ?? navByLocale.ar;
  const activeLang =
    languages.find((language) => language.code === locale) ?? languages[0];

  const navLinks = [
    { label: copy.home, href: "/" },
    { label: copy.categories, href: "/knowledge" },
    { label: copy.priceIndex, href: "/price-index" },
    { label: copy.references, href: "/references" },
  ];

  function selectLanguage(code: Locale) {
    onLocaleChange?.(code);
    setLangOpen(false);
    setMenuOpen(false);
  }

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-white/[0.06] text-white backdrop-blur-2xl">
      <div className="relative mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Mobile burger */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={copy.menuLabel}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/10 text-white shadow-[0_12px_35px_rgba(0,0,0,0.16)] backdrop-blur-xl transition hover:bg-white/18 md:hidden"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>

        {/* Language switcher */}
        <div className="relative">
          <button
            onClick={() => setLangOpen((prev) => !prev)}
            className="flex h-10 items-center gap-2 rounded-full border border-white/12 bg-white/10 px-3 text-[11px] font-bold text-white/90 shadow-[0_12px_35px_rgba(0,0,0,0.16)] backdrop-blur-xl transition hover:bg-white/18"
          >
            <ChevronDown
              size={13}
              className={[
                "transition",
                langOpen ? "rotate-180" : "rotate-0",
              ].join(" ")}
            />
            <span>{activeLang.short}</span>
            <Globe2 size={14} />
          </button>

          {langOpen && (
            <div
              dir={copy.dir}
              className="absolute left-0 top-12 w-40 overflow-hidden rounded-2xl border border-white/12 bg-black/75 p-1.5 shadow-[0_22px_70px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
            >
              {languages.map((language) => (
                <button
                  key={language.code}
                  onClick={() => selectLanguage(language.code)}
                  className={[
                    "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs transition",
                    language.code === activeLang.code
                      ? "bg-white text-black"
                      : "text-white/75 hover:bg-white/10 hover:text-white",
                  ].join(" ")}
                >
                  <span>{language.label}</span>
                  <span className="text-[10px] opacity-60">
                    {language.short}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Desktop nav */}
        <nav
          dir={copy.dir}
          className="absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full border border-white/12 bg-black/18 px-2 py-1.5 shadow-[0_14px_45px_rgba(0,0,0,0.18)] backdrop-blur-2xl md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-[12px] font-semibold text-white/74 transition hover:bg-white/12 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Logo mark only */}
        <Link
          href="/"
          aria-label="KISHIB Home"
          className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl transition hover:bg-white/18"
        >
          <span className="text-sm font-black tracking-tight text-white">K</span>
        </Link>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          dir={copy.dir}
          className="border-t border-white/10 bg-black/55 px-4 pb-4 pt-2 backdrop-blur-2xl md:hidden"
        >
          <div className="mx-auto grid max-w-7xl gap-1 rounded-[1.4rem] border border-white/10 bg-white/[0.06] p-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-white/82 transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}