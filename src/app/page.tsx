import type { Metadata } from "next";
import { Ask } from "@/components/sections/ask";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { GoLive } from "@/components/sections/go-live";
import { Help } from "@/components/sections/help";
import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/sections/marquee";
import { ModuleGrid } from "@/components/sections/module-grid";
import { Office } from "@/components/sections/office";
import { Pricing } from "@/components/sections/pricing";
import { Quotes } from "@/components/sections/quotes";
import { Roles } from "@/components/sections/roles";
import { Trust } from "@/components/sections/trust";
import { Tuesday } from "@/components/sections/tuesday";
import { getMessages } from "@/content/messages";
import { getLocale } from "@/lib/locale";
import {
  ADDRESS,
  DESCRIPTION,
  EMAIL_HELLO,
  EMAIL_SALES,
  PHONE_TEL,
  SITE_URL,
  TITLE,
} from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: "Ankur",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default async function HomePage() {
  const locale = await getLocale();
  const t = getMessages(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Ankur",
        url: SITE_URL,
        email: EMAIL_SALES,
        telephone: PHONE_TEL,
        description: DESCRIPTION,
        address: {
          "@type": "PostalAddress",
          streetAddress: ADDRESS[0],
          addressLocality: "Banani C/A",
          addressRegion: "Dhaka",
          postalCode: "1213",
          addressCountry: "BD",
        },
      },
      {
        "@type": "SoftwareApplication",
        name: "Ankur",
        applicationCategory: "EducationalApplication",
        operatingSystem: "Web",
        url: SITE_URL,
        description: DESCRIPTION,
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: EMAIL_HELLO,
        telephone: PHONE_TEL,
        areaServed: "BD",
        availableLanguage: ["English", "Bengali"],
      },
    ],
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero hero={t.hero} />
      <Tuesday tuesday={t.tuesday} />
      <Marquee label={t.schoolsLabel} schools={t.schools} />
      <Office office={t.office} />
      <Ask ask={t.ask} />
      <Roles roles={t.roles} />
      <Help help={t.help} />
      <ModuleGrid modules={t.modules} />
      <GoLive golive={t.golive} />
      <Trust trust={t.trust} />
      <Quotes quotes={t.quotes} />
      <Pricing pricing={t.pricing} />
      <Faq faq={t.faq} />
      <FinalCta cta={t.cta} />
    </main>
  );
}
