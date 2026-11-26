"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Messages } from "@/content/types";

export function Roles({ roles }: { roles: Messages["roles"] }) {
  const [active, setActive] = useState(roles.people[0]?.id ?? "principal");
  const person = roles.people.find((item) => item.id === active) ?? roles.people[0];

  return (
    <section className="py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading kicker={roles.kicker} title={roles.title} lede={roles.lede} />
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
          {roles.people.map((personItem) => {
            const selected = personItem.id === person.id;
            return (
              <button
                key={personItem.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(personItem.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-extrabold ${
                  selected ? "text-white" : "border border-line bg-surface text-ink"
                }`}
              >
                {selected ? (
                  <motion.span layoutId="role-chip" className="absolute inset-0 rounded-full bg-teal" />
                ) : null}
                <span className="relative">{personItem.label}</span>
              </button>
            );
          })}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={person.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="on-dark relative mt-6 overflow-hidden rounded-3xl bg-primary p-6 text-white sm:p-10"
          >
            <div aria-hidden className="orb orb-teal -right-24 -top-32 opacity-80" />
            <div className="relative max-w-xl">
              <h3 className="text-3xl font-extrabold tracking-tight">{person.title}</h3>
              <p className="mt-3 text-lg text-mint">{person.body}</p>
              <ul className="mt-6 space-y-3">
                {person.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-sprout text-primary">
                      <Check aria-hidden className="size-4" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            {person.id === "principal" ? (
              <dl className="relative mt-8 grid gap-3 sm:grid-cols-3">
                {roles.metrics.map((metric) => (
                  <div key={metric.label} className="glass-dark rounded-2xl p-4">
                    <dt className="text-sm text-note">{metric.label}</dt>
                    <dd className="mt-1 text-xl font-extrabold">{metric.value}</dd>
                    <dd className="text-sm text-mint">{metric.detail}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
