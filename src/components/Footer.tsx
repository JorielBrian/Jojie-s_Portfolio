import { data } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-(--line)">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {data.person.name}</p>
        <a href={`mailto:${data.person.email}`} className="hover:text-(--accent)">
          {data.person.email}
        </a>
      </div>
    </footer>
  );
}
