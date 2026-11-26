import {
  Award,
  CalendarDays,
  ChartPie,
  ClipboardCheck,
  GraduationCap,
  Megaphone,
  NotebookPen,
  Package,
  UserPlus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Mesh } from "@/components/ui/mesh";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Messages } from "@/content/types";

const icons: Record<string, LucideIcon> = {
  fees: Wallet,
  attendance: ClipboardCheck,
  exams: GraduationCap,
  admissions: UserPlus,
  homework: NotebookPen,
  routine: CalendarDays,
  notices: Megaphone,
  certificates: Award,
  reports: ChartPie,
  inventory: Package,
};

export function ModuleGrid({ modules }: { modules: Messages["modules"] }) {
  return (
    <section id="modules" className="relative overflow-hidden py-20 sm:py-28">
      <Mesh variant="light" />
      <div className="wrap relative">
        <SectionHeading kicker={modules.kicker} title={modules.title} lede={modules.lede} />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.items.map((item) => {
            const Icon = icons[item.id] ?? Wallet;
            return (
              <li key={item.id}>
                <article className="glass h-full rounded-2xl p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(14_35_33/0.08)]">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-foam text-teal">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{item.body}</p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
