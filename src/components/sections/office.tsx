"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mesh } from "@/components/ui/mesh";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Messages } from "@/content/types";

export function Office({ office }: { office: Messages["office"] }) {
  const [active, setActive] = useState(office.tabs[0]?.id ?? "fees");
  const tab = office.tabs.find((item) => item.id === active) ?? office.tabs[0];

  return (
    <section id="product" className="relative overflow-hidden py-20 sm:py-28">
      <Mesh variant="light" />
      <div className="wrap relative">
        <SectionHeading kicker={office.kicker} title={office.title} lede={office.lede} />
        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div role="tablist" aria-label={office.title} className="grid gap-2">
            {office.tabs.map((item) => {
              const selected = item.id === tab.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setActive(item.id)}
                  className={`relative rounded-2xl px-4 py-4 text-left transition ${
                    selected ? "text-white" : "bg-surface text-ink hover:bg-surface-sunk"
                  }`}
                >
                  {selected ? (
                    <motion.span
                      layoutId="office-tab"
                      className="absolute inset-0 rounded-2xl bg-primary"
                      transition={{ type: "spring", bounce: 0.18, duration: 0.45 }}
                    />
                  ) : null}
                  <span className="relative block font-extrabold">{item.label}</span>
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={tab.id}
              role="tabpanel"
              id={`panel-${tab.id}`}
              aria-labelledby={`tab-${tab.id}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid gap-4"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <article className="rounded-2xl border border-line-soft bg-surface p-5">
                  <p className="text-sm font-bold text-warning">{office.today}</p>
                  <p className="mt-2 text-ink">{tab.today}</p>
                </article>
                <article className="rounded-2xl bg-sprout-tint p-5">
                  <p className="text-sm font-bold text-sprout-deep">{office.with}</p>
                  <p className="mt-2 text-ink">{tab.with}</p>
                </article>
              </div>
              <Mock office={office} id={tab.id} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Mock({ office, id }: { office: Messages["office"]; id: string }) {
  if (id === "attendance") {
    return (
      <div className="glass rounded-3xl p-5">
        <ul>
          {office.attendance.rows.map((row) => (
            <li key={row.name} className="flex items-center justify-between gap-3 border-t border-line-soft py-3 first:border-t-0">
              <span className="font-semibold">{row.name}</span>
              <span
                className={`rounded-full px-3 py-1 text-sm font-extrabold ${
                  row.present ? "bg-success-bg text-success" : "bg-danger-bg text-danger"
                }`}
              >
                {row.present ? office.attendance.present : office.attendance.absent}
              </span>
            </li>
          ))}
        </ul>
        <p className="pt-2 text-sm font-bold text-teal">{office.attendance.note}</p>
      </div>
    );
  }
  if (id === "results") {
    return (
      <div className="glass rounded-3xl p-5">
        <div className="grid grid-cols-3 gap-3">
          {office.results.subjects.map((subject) => (
            <div key={subject.name} className="rounded-xl bg-surface p-3 text-center">
              <p className="text-xs font-bold text-muted">{subject.name}</p>
              <p className="mt-1 text-2xl font-extrabold text-teal">{subject.grade}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-bold">{office.results.cards}</span>
          <span className="rounded-lg bg-teal px-3 py-2 text-sm font-extrabold text-white">
            {office.results.print}
          </span>
        </div>
      </div>
    );
  }
  if (id === "parents") {
    return (
      <div className="glass-dark on-dark space-y-3 rounded-3xl bg-primary p-5 text-white">
        {office.parents.messages.map((message) => (
          <article key={message.when} className="rounded-2xl bg-white/10 p-4">
            <p className="text-xs font-bold text-note">{message.when}</p>
            <p className="mt-1 font-semibold">{message.text}</p>
          </article>
        ))}
      </div>
    );
  }
  return (
    <div className="glass rounded-3xl p-5">
      <div className="flex items-center justify-between text-sm font-bold text-muted">
        <span>{office.fees.receipt}</span>
        <span className="rounded-full bg-success-bg px-3 py-1 text-success">{office.fees.status}</span>
      </div>
      <p className="mt-4 text-lg font-bold">{office.fees.student}</p>
      <p className="text-3xl font-extrabold tracking-tight text-ink">{office.fees.amount}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {office.fees.copies.map((copy) => (
          <span key={copy} className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-bold">
            {copy}
          </span>
        ))}
      </div>
    </div>
  );
}
