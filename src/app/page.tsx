import Link from "next/link";
import ProjectCard from "../components/ProjectCard";
import { data } from "../../public/data";

export default function Home() {
  const { person, projects } = data;
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <section className="mx-auto grid max-w-5xl gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
        <div>
          <p className="muted mb-4">{person.role}</p>
          <h1 className="text-5xl font-bold sm:text-6xl md:text-7xl">{person.name}</h1>
          <p className="mt-6 max-w-lg text-lg muted">{person.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary">See my projects</Link>
            <Link href="/contact" className="btn btn-ghost">Get in touch</Link>
          </div>
        </div>

        <aside className="card self-start p-6" aria-label="Current status">
          <p className="mb-4 flex items-center text-sm font-semibold">
            <span className="dot dot-on" aria-hidden /> {person.available}
          </p>
          <dl className="space-y-4">
            {person.now.map((n) => (
              <div key={n.label} className="border-t border-[var(--line)] pt-3">
                <dt className="muted text-sm">{n.label}</dt>
                <dd>{n.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-20">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl font-bold">Featured projects</h2>
          <Link href="/projects" className="accent text-sm font-semibold hover:underline">All projects</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </>
  );
}
