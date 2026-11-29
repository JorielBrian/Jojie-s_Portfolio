import { data } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-8 text-sm muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {data.person.name}</p>
        <ul className="flex gap-5">
          {data.person.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-[var(--accent)]">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
