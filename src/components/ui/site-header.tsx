"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { DemoButton } from "@/components/ui/demo-dialog";
import { LanguageToggle } from "@/components/ui/language-toggle";
import { Logo } from "@/components/ui/logo";
import { amberButton } from "@/lib/classes";
import { useLanguage } from "@/lib/language";
import { LOGIN_URL } from "@/lib/site";

const links = [
  { href: "/#product", key: "product" },
  { href: "/#students", key: "students" },
  { href: "/vision", key: "vision" },
  { href: "/#pricing", key: "pricing" },
] as const;

export function SiteHeader() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="sticky top-0 z-50 px-3 pt-3 sm:px-5">
      <header className="nav-glass on-dark mx-auto flex max-w-6xl items-center gap-3 rounded-[18px] px-3 py-2.5 text-white sm:px-4">
        <Link href="/#top" aria-label="Ankur home" className="shrink-0">
          <Logo priority />
        </Link>
        <nav aria-label={t.nav.primary} className="ml-4 hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className="rounded-[10px] px-3 py-2 text-[15px] font-semibold text-foam transition hover:bg-white/10 hover:text-white"
            >
              {t.nav[link.key]}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <LanguageToggle />
          <a
            href={LOGIN_URL}
            className="hidden rounded-[10px] px-3 py-2 text-[15px] font-bold text-foam hover:text-white sm:inline-flex"
          >
            {t.nav.login}
          </a>
          <DemoButton className={`${amberButton} min-h-10 px-3 py-2 text-sm sm:px-4`}>
            <span className="sm:hidden">{t.nav.bookShort}</span>
            <span className="hidden sm:inline">{t.nav.book}</span>
          </DemoButton>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-xl text-white lg:hidden"
            aria-expanded={open}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="nav-glass on-dark mx-auto mt-2 max-w-6xl rounded-[18px] p-4 text-white lg:hidden"
          >
            <nav aria-label={t.nav.primary} className="grid gap-1">
              {links.map((link) => (
                <Link
                  key={link.key}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-lg font-semibold text-foam hover:bg-white/10"
                >
                  {t.nav[link.key]}
                </Link>
              ))}
              <a href={LOGIN_URL} className="rounded-xl px-3 py-3 text-lg font-semibold text-foam">
                {t.nav.login}
              </a>
            </nav>
            <DemoButton className={`${amberButton} mt-3 w-full`} >
              {t.nav.book}
            </DemoButton>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
