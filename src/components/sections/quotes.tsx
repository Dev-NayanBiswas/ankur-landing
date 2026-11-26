"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mesh } from "@/components/ui/mesh";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Messages } from "@/content/types";

export function Quotes({ quotes }: { quotes: Messages["quotes"] }) {
  const [index, setIndex] = useState(0);
  const item = quotes.items[index] ?? quotes.items[0];
  const count = quotes.items.length;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || count < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [count]);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <Mesh variant="light" />
      <div className="wrap relative">
        <SectionHeading kicker={quotes.kicker} title={quotes.title} />
        <div className="relative mt-8 min-h-64">
          <AnimatePresence mode="wait">
            <motion.figure
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="glass rounded-3xl p-6 sm:p-10"
            >
              <blockquote className="text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-foam font-extrabold text-teal">
                  {item.initials}
                </span>
                <span>
                  <span className="block font-extrabold">{item.name}</span>
                  <span className="block text-sm text-muted">{item.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-bold"
            onClick={() => setIndex((current) => (current - 1 + count) % count)}
          >
            {quotes.previous}
          </button>
          <button
            type="button"
            className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-bold"
            onClick={() => setIndex((current) => (current + 1) % count)}
          >
            {quotes.next}
          </button>
        </div>
      </div>
    </section>
  );
}
