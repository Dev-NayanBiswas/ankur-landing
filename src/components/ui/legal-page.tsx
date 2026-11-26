export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { title: string; body: string }[];
}) {
  return (
    <main id="main" className="bg-background">
      <section className="on-dark bg-primary text-white">
        <div className="wrap pb-14 pt-28">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-3 text-mint">{updated}</p>
        </div>
      </section>
      <article className="wrap max-w-3xl space-y-8 py-14">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-extrabold">{section.title}</h2>
            <p className="mt-3 text-lg leading-8 text-muted">{section.body}</p>
          </section>
        ))}
      </article>
    </main>
  );
}
