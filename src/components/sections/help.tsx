"use client";

import { motion } from "motion/react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Mesh } from "@/components/ui/mesh";
import type { Messages } from "@/content/types";

export function Help({ help }: { help: Messages["help"] }) {
  return (
    <section id="students" className="relative overflow-hidden bg-surface-sunk py-20 sm:py-28">
      <Mesh variant="light" />
      <div className="wrap relative grid items-start gap-10 lg:grid-cols-2">
        <div>
          <SectionHeading kicker={help.kicker} title={help.title} lede={help.lede} />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {help.points.map((point) => (
              <li key={point.title} className="rounded-2xl border border-line-soft bg-surface p-4">
                <p className="font-extrabold">{point.title}</p>
                <p className="mt-1 text-sm text-muted">{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <motion.article
          className="glass rounded-3xl p-6 sm:p-8"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-full bg-foam text-lg font-extrabold text-teal">
              {help.initials}
            </span>
            <div>
              <h3 className="text-xl font-extrabold">{help.name}</h3>
              <p className="text-sm text-muted">{help.flagged}</p>
            </div>
          </div>
          <ul className="mt-5 space-y-2">
            {help.flags.map((flag) => (
              <li key={flag.label} className="flex items-center justify-between gap-3 rounded-xl bg-warning-bg px-4 py-3 text-sm text-warning">
                <span className="font-semibold">{flag.label}</span>
                <span className="shrink-0 font-bold">{flag.detail}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-xl bg-sprout-tint p-4">
            <p className="text-sm font-extrabold text-sprout-deep">{help.nextLabel}</p>
            <p className="mt-1 font-semibold text-ink">{help.next}</p>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
