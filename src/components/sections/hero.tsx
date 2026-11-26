"use client";

import { useRef } from "react";
import Link from "next/link";
import { DemoButton } from "@/components/ui/demo-dialog";
import { Mesh } from "@/components/ui/mesh";
import { ensureGsap, motionAllowed, useGSAP } from "@/components/animations/gsap";
import { amberButton, ghostButton } from "@/lib/classes";
import type { Messages } from "@/content/types";

export function Hero({ hero }: { hero: Messages["hero"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!motionAllowed()) return;
      const { gsap } = ensureGsap();
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .from(".hero-word", { y: 28, opacity: 0, stagger: 0.045, duration: 0.7 })
        .from(".hero-fade", { y: 16, opacity: 0, stagger: 0.08, duration: 0.55 }, "-=0.35")
        .from(".hero-mock", { y: 24, opacity: 0, duration: 0.8 }, "-=0.4");
      gsap.to(".hero-mock", { y: -12, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      root.current?.querySelectorAll<HTMLElement>("[data-count]").forEach((node) => {
        const target = Number(node.dataset.count);
        timeline.fromTo(
          node,
          { textContent: 0 },
          {
            textContent: target,
            duration: 1.15,
            ease: "power2.out",
            snap: { textContent: 1 },
          },
          0.45,
        );
      });
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="on-dark relative overflow-hidden bg-primary text-white">
      <Mesh />
      <svg
        aria-hidden
        className="pointer-events-none absolute -right-10 bottom-0 hidden w-[28rem] opacity-[0.07] lg:block"
        viewBox="0 0 100 100"
      >
        <path d="M50 98V52" stroke="#ffffff" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <path d="M50 52c0-22 16-33 38-33 0 22-16 33-38 33z" fill="none" stroke="#ffffff" strokeWidth="1.6" />
        <path d="M50 62c0-17-14-28-33-28 0 17 14 28 33 28z" fill="none" stroke="#ffffff" strokeWidth="1.6" />
      </svg>
      <div className="wrap relative grid items-start gap-12 pb-20 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:pt-32">
        <div>
          <p className="hero-fade text-lg font-bold text-sprout">{hero.tagline}</p>
          <h1 className="mt-4 max-w-xl text-balance text-4xl font-extrabold tracking-[-0.04em] sm:text-6xl">
            {hero.words.map((word, index) => (
              <span key={`${word}-${index}`} className="hero-word inline-block">
                {word}
                {index < hero.words.length - 1 ? "\u00A0" : null}
              </span>
            ))}
          </h1>
          <p className="hero-fade mt-5 max-w-xl text-lg leading-8 text-mint sm:text-xl">{hero.sub}</p>
          <div className="hero-fade mt-8 flex flex-col gap-3 sm:flex-row">
            <DemoButton className={amberButton}>{hero.primary}</DemoButton>
            <Link href="#product" className={ghostButton}>
              {hero.secondary}
            </Link>
          </div>
          <dl className="hero-fade mt-10 grid gap-6 sm:grid-cols-3">
            {hero.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-3xl font-extrabold tracking-tight">
                  <span data-count={stat.value}>{stat.value}</span>
                  {stat.suffix}
                </dt>
                <dd className="mt-1 text-sm leading-5 text-note">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="hero-mock glass-dark rounded-[22px] p-6 sm:p-7">
          <p className="text-sm font-bold text-sprout">{hero.mockEyebrow}</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight">{hero.mockTitle}</p>
          <ul className="mt-6 divide-y divide-white/10">
            {hero.mockRows.map((row) => (
              <li key={row.label} className="flex items-baseline justify-between gap-4 py-3">
                <span className="text-note">{row.label}</span>
                <span className="text-right font-extrabold">{row.value}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
