"use client";

import { useLanguage } from "@/lib/language";

export function LanguageToggle() {
  const { locale, setLocale, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="flex rounded-full border border-white/25 p-0.5 text-sm font-bold"
    >
      <button
        type="button"
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
        className={`rounded-full px-2.5 py-1 ${locale === "en" ? "bg-white text-primary" : "text-foam"}`}
      >
        EN
      </button>
      <button
        type="button"
        aria-pressed={locale === "bn"}
        onClick={() => setLocale("bn")}
        className={`rounded-full px-2.5 py-1 ${locale === "bn" ? "bg-white text-primary" : "text-foam"}`}
      >
        বাংলা
      </button>
    </div>
  );
}
