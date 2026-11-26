"use client";

import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { getMessages } from "@/content/messages";
import type { Messages } from "@/content/types";
import { serializeLangCookie, type Locale } from "@/lib/i18n";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Messages;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const router = useRouter();
  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      document.cookie = serializeLangCookie(next);
      router.refresh();
    },
    [locale, router],
  );
  const value = useMemo(
    () => ({ locale, setLocale, t: getMessages(locale) }),
    [locale, setLocale],
  );
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const value = useContext(LanguageContext);
  if (!value) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return value;
}
