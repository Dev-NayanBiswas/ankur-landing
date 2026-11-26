import { Database, Lock, ScrollText, Shield, type LucideIcon } from "lucide-react";
import { Mesh } from "@/components/ui/mesh";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Messages } from "@/content/types";

const icons: LucideIcon[] = [Shield, Database, Lock, ScrollText];

export function Trust({ trust }: { trust: Messages["trust"] }) {
  return (
    <section className="on-dark relative overflow-hidden bg-primary py-20 text-white sm:py-28">
      <Mesh />
      <div className="wrap relative">
        <SectionHeading kicker={trust.kicker} title={trust.title} dark />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {trust.points.map((point, index) => {
            const Icon = icons[index] ?? Shield;
            return (
              <li key={point.title} className="glass-dark rounded-2xl p-5">
                <Icon aria-hidden className="size-6 text-sprout" />
                <h3 className="mt-4 text-xl font-extrabold">{point.title}</h3>
                <p className="mt-2 text-mint">{point.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
