import { DemoButton } from "@/components/ui/demo-dialog";
import { amberButton } from "@/lib/classes";
import type { Messages } from "@/content/types";

export function FinalCta({ cta }: { cta: Messages["cta"] }) {
  return (
    <section className="bg-surface pb-20">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[28px] bg-teal px-6 py-12 text-white sm:px-14 sm:py-16">
          <div aria-hidden className="orb orb-sprout -right-16 -top-32 opacity-50" />
          <div className="relative max-w-2xl">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">{cta.title}</h2>
            <p className="mt-4 text-lg text-foam">{cta.body}</p>
            <DemoButton className={`${amberButton} mt-8`}>{cta.button}</DemoButton>
          </div>
        </div>
      </div>
    </section>
  );
}
