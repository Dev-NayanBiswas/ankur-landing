"use client";

import Link from "next/link";
import { amberButton } from "@/lib/classes";
import { useLanguage } from "@/lib/language";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <main id="main" className="wrap py-32">
      <h1 className="text-4xl font-extrabold tracking-tight">{t.notFound.title}</h1>
      <p className="mt-4 text-lg text-muted">{t.notFound.body}</p>
      <Link href="/" className={`${amberButton} mt-8`}>
        {t.notFound.home}
      </Link>
    </main>
  );
}
