import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Manrope, Noto_Sans_Bengali } from "next/font/google";
import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/ui/site-footer";
import { SiteHeader } from "@/components/ui/site-header";
import { getMessages } from "@/content/messages";
import { getLocale } from "@/lib/locale";
import { DESCRIPTION, SITE_URL, THEME_COLOR, TITLE } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const bengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  variable: "--font-noto-bengali",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | Ankur",
  },
  description: DESCRIPTION,
  applicationName: "Ankur",
  keywords: [
    "Ankur",
    "school management",
    "personalized learning",
    "English medium schools",
    "Bangladesh",
  ],
  authors: [{ name: "Ankur", url: SITE_URL }],
  creator: "Ankur",
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "Ankur",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR,
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  const t = getMessages(locale);

  return (
    <html
      lang={locale}
      className={`${manrope.variable} ${bengali.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background font-sans text-ink antialiased">
        <a href="#main" className="skip-link">
          {t.skip}
        </a>
        <Providers locale={locale}>
          <SiteHeader />
          {children}
          <SiteFooter footer={t.footer} />
        </Providers>
      </body>
    </html>
  );
}
