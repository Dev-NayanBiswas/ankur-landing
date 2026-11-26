import type { Metadata } from "next";
import { DemoButton } from "@/components/ui/demo-dialog";
import { amberButton } from "@/lib/classes";
import { getMessages } from "@/content/messages";
import { getLocale } from "@/lib/locale";

export const metadata: Metadata = {
  title: "Vision",
  description:
    "Ankur means sprout. School management first, then a learning path for every student in an English-medium classroom.",
  alternates: { canonical: "/vision" },
};

export default async function VisionPage() {
  const locale = await getLocale();
  const vision = getMessages(locale).vision;

  return (
    <main id="main">
      <section className="on-dark bg-primary text-white">
        <div className="wrap pb-16 pt-28 sm:pt-32">
          <p className="font-bold text-sprout">{vision.kicker}</p>
          <h1 className="mt-3 max-w-3xl text-balance text-4xl font-extrabold tracking-tight sm:text-6xl">
            {vision.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-mint">{vision.lede}</p>
        </div>
      </section>
      <section className="bg-background py-16 sm:py-24">
        <div className="wrap">
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">{vision.problemTitle}</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">{vision.problem}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {vision.lanes.map((lane) => (
              <li key={lane.title} className="rounded-2xl border border-line-soft bg-surface p-5">
                <h3 className="font-extrabold">{lane.title}</h3>
                <p className="mt-2 text-muted">{lane.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <article className="rounded-3xl bg-primary p-6 text-white">
              <h2 className="text-sm font-bold text-sprout">{vision.soilTitle}</h2>
              <p className="mt-3 text-lg">{vision.soil}</p>
            </article>
            <article className="rounded-3xl bg-sprout-tint p-6">
              <h2 className="text-sm font-bold text-sprout-deep">{vision.sproutTitle}</h2>
              <p className="mt-3 text-lg text-ink">{vision.sprout}</p>
            </article>
          </div>
        </div>
      </section>
      <section className="bg-surface py-16 sm:py-24">
        <div className="wrap">
          <h2 className="text-3xl font-extrabold tracking-tight">{vision.going}</h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {vision.horizons.map((horizon) => (
              <li key={horizon.when} className="rounded-2xl border border-line-soft p-5">
                <p className="text-sm font-extrabold text-teal">{horizon.when}</p>
                <h3 className="mt-2 text-xl font-extrabold">{horizon.title}</h3>
                <p className="mt-2 text-muted">{horizon.body}</p>
              </li>
            ))}
          </ol>
          <h2 className="mt-14 text-3xl font-extrabold tracking-tight">{vision.founderTitle}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted">{vision.founder}</p>
          <DemoButton className={`${amberButton} mt-8`}>{vision.cta}</DemoButton>
        </div>
      </section>
    </main>
  );
}
