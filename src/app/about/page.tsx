import Image from "next/image";
import PageHeading from "../../components/PageHeading";
import { data } from "../../data/portfolio";

export const metadata = { title: "About" };

export default function About() {
  const { person, about, education, achievements, seminars } = data;

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <PageHeading
        title="About me."
        intro="My academic background, achievements, and learning experiences."
      />

      <section className="grid gap-10 md:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.65fr)] md:gap-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
          <div className="relative mx-auto aspect-square w-full max-w-48 shrink-0 overflow-hidden rounded-full border border-(--line) bg-(--surface) sm:mx-0">
            <Image
              src="/profile.jpg"
              alt="Portrait of Jojie Compacion"
              fill
              priority
              sizes="(max-width: 640px) 192px, 192px"
              className="object-cover"
            />
          </div>
          <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] accent">
            Career objective
          </p>
          <p className="text-base leading-relaxed sm:text-lg">{about.objective}</p>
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
              <dt className="text-sm muted">Education</dt>
              <dd className="mt-1 font-semibold">{person.role}</dd>
            </div>
            <div>
              <dt className="text-sm muted">Based in</dt>
              <dd className="mt-1 font-semibold">{person.location}</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="mt-20 grid gap-10 border-t border-(--line) pt-12 md:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] accent">
            Academic background
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Education<span className="accent">.</span>
          </h2>
        </div>

        <ol className="space-y-4">
          {education.map((item) => (
            <li key={item.level} className="card p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold accent">{item.period}</p>
                <span className="text-xs muted">{item.status}</span>
              </div>
              <h3 className="mt-2 text-xl font-bold">{item.school}</h3>
              <p className="mt-1">{item.program}</p>
              {item.location ? <p className="muted mt-1 text-sm">{item.location}</p> : null}
              <p className="muted mt-2 text-sm">{item.level}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-20 border-t border-(--line) pt-12">
        <div className="mb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] accent">
            Recognition and involvement
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Achievements<span className="accent">.</span>
          </h2>
        </div>
        <ul className="grid gap-3 md:grid-cols-2">
          {achievements.map((achievement) => (
            <li key={achievement} className="card p-5 leading-relaxed">
              {achievement}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 border-t border-(--line) pt-12">
        <div className="mb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] accent">
            Learning and development
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Seminars &amp; trainings<span className="accent">.</span>
          </h2>
        </div>
        <ol className="grid gap-4">
          {seminars.map((seminar) => (
            <li key={seminar.title} className="card p-5 sm:p-6">
              <p className="text-sm font-semibold accent">{seminar.date}</p>
              <h3 className="mt-2 text-xl font-bold">{seminar.title}</h3>
              <p className="muted mt-2 text-sm leading-relaxed">{seminar.venue}</p>
              <p className="mt-4 leading-relaxed">{seminar.description}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
