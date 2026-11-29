type PageHeadingProps = {
  title: string;
  intro?: string;
};

export default function PageHeading({ title, intro }: PageHeadingProps) {
  return (
    <header className="mb-10 border-l-4 border-[var(--accent)] pl-5">
      <h1 className="text-4xl font-bold md:text-5xl">{title}</h1>
      {intro ? (
        <p className="muted mt-3 max-w-xl">{intro}</p>
      ) : null}
    </header>
  );
}
