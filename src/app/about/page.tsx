import Link from "next/link";
import PageHeading from "../../components/PageHeading";
import { data } from "../../data/portfolio";

export const metadata = { title: "About" };

export default function About() {
  const { person, about, education, timeline } = data;

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <PageHeading
        title="A little about me."
        intro="The person behind the projects: what I’m interested in, what I’m studying, and the experiences that have shaped my path."
      />

      <section className="grid gap-10 md:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.65fr)] md:gap-16">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] accent">
            The short version
          </p>
          <div className="space-y-5 text-base leading-relaxed sm:text-lg">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] muted">
              Interests
            </p>
            <ul className="flex flex-wrap gap-2">
              {about.interests.map((interest) => (
                <li key={interest} className="tag tag-on">{interest}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="card h-fit p-6 sm:p-7" aria-label="Profile details">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] muted">
            At a glance
          </p>
          <dl className="space-y-5">
            <div>
              <dt className="text-sm muted">Name</dt>
              <dd className="mt-1 font-semibold">{person.name}</dd>
            </div>
            <div>
              <dt className="text-sm muted">Current role</dt>
              <dd className="mt-1 font-semibold">{person.role}</dd>
            </div>
            <div>
              <dt className="text-sm muted">Based in</dt>
              <dd className="mt-1 font-semibold">{person.location}</dd>
            </div>
          </dl>
          <Link href="/contact" className="btn btn-ghost mt-7 w-full">
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </aside>
      </section>

      <section className="mt-20 grid gap-10 border-t border-(--line) pt-12 md:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] accent">
            Learning journey
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Education<span className="accent">.</span>
          </h2>
          <p className="muted mt-4 max-w-sm">
            The academic foundation behind my interest in technology and software.
          </p>
        </div>

        <ul className="space-y-4">
          {education.map((item) => (
            <li key={item.school} className="card p-5 sm:p-6">
              <p className="text-sm font-semibold accent">{item.period}</p>
              <h3 className="mt-2 text-xl font-bold">{item.program}</h3>
              <p className="muted mt-1">{item.school}</p>
              {item.note ? <p className="mt-3 border-t border-(--line) pt-3 text-sm muted">{item.note}</p> : null}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 border-t border-(--line) pt-12" aria-labelledby="journey-heading">
        <div className="mb-9 max-w-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] accent">
            Milestones
          </p>
          <h2 id="journey-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
            The journey so far<span className="accent">.</span>
          </h2>
        </div>

        <ol className="grid gap-4 md:grid-cols-2">
          {timeline.map((item, index) => (
            <li key={item.year} className="card relative p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-semibold accent">{item.year}</span>
                <span className="text-xs tabular-nums muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="muted mt-2 leading-relaxed">{item.detail}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
