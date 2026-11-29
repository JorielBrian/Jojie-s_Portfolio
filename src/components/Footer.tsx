import { data } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm muted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {data.person.name}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {data.person.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
