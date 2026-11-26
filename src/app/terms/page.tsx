import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal-page";
import { getMessages } from "@/content/messages";
import { getLocale } from "@/lib/locale";

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms for using the Ankur site, booking a demo, and how school data is handled.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const locale = await getLocale();
  const terms = getMessages(locale).terms;
  return <LegalPage title={terms.title} updated={terms.updated} sections={terms.sections} />;
}
