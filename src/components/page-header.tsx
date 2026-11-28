export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="mx-auto max-w-3xl px-4 pt-10">
      <p className="text-sm font-semibold tracking-wide text-forest-mid uppercase">{eyebrow}</p>
      <h1 className="mt-2 font-display text-4xl leading-tight text-ink sm:text-5xl">{title}</h1>
      <p className="mt-4 text-lg leading-8 text-ink-soft">{lede}</p>
    </header>
  );
}
