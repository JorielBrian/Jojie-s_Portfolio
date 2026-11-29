import type { Project } from "../data/portfolio";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="card card-hover flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-semibold">{p.title}</h3>
        <span className="muted text-sm">{p.year}</span>
      </div>
      <p className="muted mt-2 flex-1">{p.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {p.stack.map((technology) => (
          <li key={technology} className="tag">{technology}</li>
        ))}
      </ul>
      <div className="mt-5 flex gap-4 text-sm font-semibold">
        <a
          href={p.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[var(--accent)]"
        >
          Source code for {p.title}
        </a>
        {p.demo && (
          <a
            href={p.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="accent hover:underline"
          >
            Live demo for {p.title}
          </a>
        )}
      </div>
    </article>
  );
}
