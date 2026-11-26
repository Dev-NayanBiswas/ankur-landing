"use client";

import { useRef } from "react";
import { Banknote, Bell, BookOpen, CalendarCheck, ChartPie, Clock, Sparkles } from "lucide-react";
import { Mesh } from "@/components/ui/mesh";
import { SectionHeading } from "@/components/ui/section-heading";
import { ensureGsap, motionAllowed, useGSAP } from "@/components/animations/gsap";
import type { Messages } from "@/content/types";

const icons = [CalendarCheck, Bell, Clock, Banknote, Sparkles, BookOpen, ChartPie];

export function Tuesday({ tuesday }: { tuesday: Messages["tuesday"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!motionAllowed()) return;
      const { gsap } = ensureGsap();
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top 70%",
          end: "bottom 55%",
          scrub: 0.6,
        },
      });
      timeline.from(".day-line", { scaleY: 0, transformOrigin: "top center", ease: "none", duration: 1 }, 0);
      timeline.from(".day-event", { opacity: 0, y: 28, stagger: 0.12, duration: 0.35 }, 0);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="on-dark relative overflow-hidden bg-primary py-20 text-white sm:py-28">
      <Mesh />
      <div className="wrap relative">
        <SectionHeading kicker={tuesday.kicker} title={tuesday.title} lede={tuesday.lede} dark />
        <ol className="relative mx-auto mt-12 max-w-3xl">
          <div aria-hidden className="day-line absolute bottom-4 left-[5.4rem] top-4 w-px origin-top bg-sprout/70 sm:left-[6.5rem]" />
          {tuesday.events.map((event, index) => {
            const Icon = icons[index] ?? CalendarCheck;
            return (
              <li key={event.time} className="day-event relative grid grid-cols-[4.5rem_1fr] gap-4 py-3 sm:grid-cols-[5.5rem_1fr]">
                <time className="pt-3 text-sm font-bold text-note">{event.time}</time>
                <div className="glass-dark flex gap-3 rounded-2xl p-4">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sprout">
                    <Icon aria-hidden className="size-4" />
                  </span>
                  <span>
                    <span className="block font-bold">{event.title}</span>
                    <span className="mt-1 block text-sm text-note">{event.detail}</span>
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
