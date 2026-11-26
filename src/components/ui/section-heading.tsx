export function SectionHeading({
  kicker,
  title,
  lede,
  dark = false,
  id,
}: {
  kicker: string;
  title: string;
  lede?: string;
  dark?: boolean;
  id?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className={dark ? "text-sm font-bold text-sprout" : "text-sm font-bold text-teal"}>
        {kicker}
      </p>
      <h2
        id={id}
        className={`mt-3 text-balance text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lede ? (
        <p className={`mt-4 text-lg leading-8 ${dark ? "text-mint" : "text-muted"}`}>{lede}</p>
      ) : null}
    </div>
  );
}
