import Image from "next/image";
import Link from "next/link";
import { data } from "../data/portfolio";

export default function Home() {
  const { person, education } = data;
  const displayName = person.name.replace(" G.", "");

  return (
    <>
      <section className="relative mx-auto grid max-w-6xl gap-12 overflow-hidden px-5 py-20 sm:py-28 md:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)] md:items-center md:gap-16">
        <div className="relative z-10">
          <p className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] accent">
            <span className="h-px w-8 bg-(--accent)" aria-hidden="true" />
            {person.role}
          </p>

          <h1 className="max-w-3xl text-6xl font-bold leading-[0.98] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
            {displayName.split(" ")[0]}
            <span className="block accent">{displayName.split(" ").slice(1).join(" ")}</span>
          </h1>

          <p className="muted mt-8 max-w-xl text-lg leading-relaxed sm:text-xl">
            {person.tagline}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/about" className="btn btn-primary">
              View my background <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Contact me
            </Link>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-(--line) pt-5 text-sm muted">
            <span>{person.location}</span>
            <span>{education[0].period} · {education[0].status}</span>
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-6">
          <div className="relative mx-auto aspect-square w-full max-w-[16rem] overflow-hidden rounded-full border border-(--line) bg-(--surface) sm:max-w-[18rem]">
            <Image
              src="/profile.jpg"
              alt="Portrait of Jojie Compacion"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 35vw"
              className="object-cover"
            />
          </div>
          <aside className="card relative self-center p-6 sm:p-7" aria-label="Academic profile">
          <p className="mb-7 text-xs font-semibold uppercase tracking-[0.18em] muted">
            Academic profile
          </p>
          <p className="text-2xl font-semibold leading-snug">{education[0].program}</p>
          <p className="muted mt-3 leading-relaxed">{education[0].school}</p>
          <div className="mt-8 border-t border-(--line) pt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] muted">
              Career objective
            </p>
            <p className="text-sm leading-relaxed">{data.about.objective}</p>
          </div>
          </aside>
        </div>

        <div
          className="pointer-events-none absolute -right-28 -top-24 z-0 h-80 w-80 rounded-full border border-(--line) sm:-right-16 sm:top-0"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-12 -top-8 z-0 h-48 w-48 rounded-full border border-(--line)"
          aria-hidden="true"
        />
      </section>

      <section className="border-t border-(--line) bg-(--surface)/40">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
          <div className="flex flex-col gap-6 rounded-2xl border border-(--line) p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] accent">
                Academic background
              </p>
              <h2 className="max-w-xl text-3xl font-bold tracking-tight sm:text-4xl">
                Explore my education and achievements.
              </h2>
            </div>
            <Link href="/about" className="btn btn-primary shrink-0">
              Learn more <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
