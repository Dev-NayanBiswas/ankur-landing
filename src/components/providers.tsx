"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { DemoProvider } from "@/components/ui/demo-dialog";
import { LanguageProvider } from "@/lib/language";
import type { Locale } from "@/lib/i18n";

export function Providers({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider locale={locale}>
        <DemoProvider>{children}</DemoProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}
