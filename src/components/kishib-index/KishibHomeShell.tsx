"use client";

import { useState } from "react";
import KishibHero from "@/components/kishib-index/KishibHero";
import KishibTopbar from "@/components/kishib-index/KishibTopbar";
import ItemTypeExplorer from "@/components/kishib-index/ItemTypeExplorer";
import MaterialExplorer from "@/components/kishib-index/MaterialExplorer";
import ValueFactors from "@/components/kishib-index/ValueFactors";
import PriceIndexPreview from "@/components/kishib-index/PriceIndexPreview";
import MarketReferencesPreview from "@/components/kishib-index/MarketReferencesPreview";
import KishibFooter from "@/components/kishib-index/KishibFooter";

type Locale = "ar" | "en" | "fr" | "fa" | "es" | "tr" | "hi";

export default function KishibHomeShell() {
  const [locale, setLocale] = useState<Locale>("ar");

  return (
    <>
      <KishibTopbar locale={locale} onLocaleChange={setLocale} />
      <KishibHero locale={locale} />
      <ItemTypeExplorer locale={locale} />
      <MaterialExplorer locale={locale} />
          <ValueFactors locale={locale} />
            <PriceIndexPreview locale={locale} />
            <MarketReferencesPreview locale={locale} />
             <KishibFooter locale={locale} />

    </>
  );
}