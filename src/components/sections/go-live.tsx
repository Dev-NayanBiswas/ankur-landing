"use client";

import { useRef } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { ensureGsap, motionAllowed, useGSAP } from "@/components/animations/gsap";
import type { Messages } from "@/content/types";

export function GoLive({ golive }: { golive: Messages["golive"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!motionAllowed()) return;
      const { gsap } = ensureGsap();
      gsap.from(".golive-line-y", {
        scaleY: 0,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 75%", end: "center 50%", scrub: true },
      });
      gsap.from(".golive-line-x", {
        scaleX: 0,
        transformOrigin: "left center",
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top 75%", end: "center 50%", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-surface py-20 sm:py-28">
      <div className="wrap">
        <SectionHeading kicker={golive.kicker} title={golive.title} lede={golive.lede} />
        <ol className="relative mt-12 grid gap-8 md:grid-cols-4">
          <div aria-hidden className="golive-line-y absolute bottom-6 left-[1.35rem] top-6 w-1 origin-top bg-teal md:hidden" />
          <div aria-hidden className="golive-line-x absolute left-[8%] right-[8%] top-6 hidden h-1 origin-left bg-teal md:block" />
          {golive.steps.map((step, index) => (
            <li key={step.when} className="relative pl-14 md:pl-0 md:pt-16">
              <span className="absolute left-0 top-0 flex size-12 items-center justify-center rounded-full border-4 border-surface bg-teal text-sm font-extrabold text-white md:left-0">
                {index + 1}
              </span>
              <p className="text-sm font-extrabold text-teal">{step.when}</p>
              <h3 className="mt-1 text-xl font-extrabold">{step.title}</h3>
              <p className="mt-2 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
