import { schoolInitials } from "@/lib/schools";

export function Marquee({ label, schools }: { label: string; schools: string[] }) {
  const loop = [...schools, ...schools];
  return (
    <section aria-label={label} className="border-y border-line-soft bg-surface py-6">
      <p className="wrap mb-4 text-sm font-bold text-muted">{label}</p>
      <div className="overflow-hidden">
        <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex gap-3 pr-3" aria-hidden={copy === 1}>
              {loop.slice(0, schools.length).map((name) => (
                <li
                  key={`${copy}-${name}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line-soft bg-surface-muted px-3.5 py-2 text-sm font-bold text-ink"
                >
                  <span className="inline-flex size-6 items-center justify-center rounded-full bg-foam text-[11px] font-extrabold text-teal">
                    {schoolInitials(name)}
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
