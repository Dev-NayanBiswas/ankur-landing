import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/legal-page";
import { getMessages } from "@/content/messages";
import { getLocale } from "@/lib/locale";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Ankur keeps each school’s data separate, encrypted, backed up, and limited by role.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const locale = await getLocale();
  const privacy = getMessages(locale).privacy;
  return <LegalPage title={privacy.title} updated={privacy.updated} sections={privacy.sections} />;
}
