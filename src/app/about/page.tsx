import PageHeading from "../../components/PageHeading";
import { data } from "../../../public/data";

export const metadata = { title: "About" };

export default function About() {
  const { about, education, timeline } = data;

  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <PageHeading title="About" intro="Who I am, where I study, and how I got here." />

      <div className="grid gap-12 md:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5 text-lg">
          {about.paragraphs.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
          <ul className="flex flex-wrap gap-2 pt-2">
            {about.interests.map((i) => (
              <li key={i} className="tag tag-on">{i}</li>
            ))}
          </ul>
        </div>

        <section aria-labelledby="edu">
          <h2 id="edu" className="mb-4 text-2xl font-bold">Education</h2>
          <ul className="space-y-4">
            {education.map((e) => (
              <li key={e.school} className="card p-4">
                <p className="font-semibold">{e.program}</p>
                <p className="muted">{e.school}</p>
                <p className="muted text-sm">{e.period}</p>
                {e.note && <p className="mt-2 text-sm">{e.note}</p>}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="path" className="mt-16">
        <h2 id="path" className="mb-6 text-2xl font-bold">Timeline</h2>
        <ol className="space-y-6 border-l border-[var(--line)] pl-6">
          {timeline.map((t) => (
            <li key={t.year} className="relative">
              <span className="dot dot-on absolute -left-[1.85rem] top-2" aria-hidden />
              <p className="accent font-semibold">{t.year}</p>
              <p className="font-semibold">{t.title}</p>
              <p className="muted">{t.detail}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
