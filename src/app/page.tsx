import Link from "next/link";
import ProjectCard from "../components/ProjectCard";
import { data } from "../data/portfolio";

export default function Home() {
  const { person, projects } = data;
  const featured = projects.filter((project) => project.featured);

  return (
    <>
      <section className="relative mx-auto grid max-w-6xl gap-12 overflow-hidden px-5 py-20 sm:py-28 md:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)] md:items-center md:gap-16">
        <div className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] accent">
            <span className="h-px w-8 bg-(--accent)" aria-hidden="true" />
            {person.role}
          </p>

          <h1 className="max-w-3xl text-6xl font-bold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
            {person.name.split(" ")[0]}
            <span className="block accent">{person.name.split(" ").slice(1).join(" ")}</span>
          </h1>

          <p className="muted mt-8 max-w-xl text-lg leading-relaxed sm:text-xl">
            {person.tagline}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary">
              Explore my work <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Get in touch
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-(--line) pt-5 text-sm muted">
            <span>{person.location}</span>
            <span>{featured.length.toString().padStart(2, "0")} featured projects</span>
            <Link href="/about" className="hover:text-(--text) hover:underline">
              More about me <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <aside className="card relative self-center p-6 sm:p-7" aria-label="Current status and focus">
          <div className="mb-7 flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] muted">
              Current status
            </span>
            <span className="tag tag-on">
              <span className="dot dot-on" aria-hidden="true" />
              Available
            </span>
          </div>

          <p className="text-2xl font-semibold leading-snug">{person.available}</p>

          <div className="mt-8 border-t border-(--line) pt-5">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] muted">
              What I’m focused on
            </p>
            <dl className="space-y-5">
              {person.now.map((item, index) => (
                <div key={item.label} className="grid grid-cols-[2rem_1fr] gap-3">
                  <span className="pt-0.5 text-xs tabular-nums accent">
                    0{index + 1}
                  </span>
                  <div>
                    <dt className="text-sm font-semibold">{item.label}</dt>
                    <dd className="muted mt-1 text-sm leading-relaxed">{item.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </aside>

        <div
          className="pointer-events-none absolute -right-28 -top-24 -z-0 h-80 w-80 rounded-full border border-(--line) sm:-right-16 sm:top-0"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-12 -top-8 -z-0 h-48 w-48 rounded-full border border-(--line)"
          aria-hidden="true"
        />
      </section>

      <section className="border-t border-(--line) bg-(--surface)/40">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] accent">
                A few things I’ve made
              </p>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Selected projects<span className="accent">.</span>
              </h2>
            </div>
            <Link href="/projects" className="text-sm font-semibold accent hover:underline">
              View all projects <span aria-hidden="true">↗</span>
            </Link>
          </div>

          {featured.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-3">
              {featured.map((project) => (
                <ProjectCard key={project.slug} p={project} />
              ))}
            </div>
          ) : (
            <p className="muted rounded-xl border border-dashed border-(--line) p-6">
              Projects will be added here soon.
            </p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="flex flex-col gap-6 rounded-2xl border border-(--line) p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] accent">
              Have a project in mind?
            </p>
            <h2 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
              Let’s make something useful.
            </h2>
          </div>
          <Link href="/contact" className="btn btn-primary shrink-0">
            Start a conversation <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
