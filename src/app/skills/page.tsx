import PageHeading from "../../components/PageHeading";
import { data } from "../../data/portfolio";

export const metadata = { title: "Skills" };

export default function Skills() {
  const totalSkills = data.skills.reduce((total, group) => total + group.items.length, 0);
  const comfortableSkills = data.skills.reduce(
    (total, group) => total + group.items.filter((skill) => skill.level === "comfortable").length,
    0,
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <PageHeading
        title="Tools I work with."
        intro="A snapshot of the technologies I’ve used and the areas I’m actively developing. I distinguish practical confidence from topics I’m still learning."
      />

      <section className="mb-10 grid gap-4 sm:grid-cols-2" aria-label="Skills overview">
        <div className="card p-5">
          <p className="text-sm muted">Listed skills</p>
          <p className="mt-2 text-4xl font-bold tabular-nums">{String(totalSkills).padStart(2, "0")}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm muted">Marked comfortable</p>
          <p className="mt-2 text-4xl font-bold tabular-nums accent">{String(comfortableSkills).padStart(2, "0")}</p>
        </div>
      </section>

      <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-sm muted" aria-label="Skill level legend">
        <span className="inline-flex items-center">
          <span className="dot dot-on" aria-hidden="true" />
          Comfortable
        </span>
        <span className="inline-flex items-center">
          <span className="dot" aria-hidden="true" />
          Learning
        </span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {data.skills.map((group, index) => (
          <section key={group.group} className="card flex h-full flex-col p-5 sm:p-6">
            <div className="mb-6 flex items-center justify-between border-b border-(--line) pb-4">
              <h2 className="text-xl font-bold">{group.group}</h2>
              <span className="text-xs tabular-nums muted">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <ul className="space-y-4">
              {group.items.map((skill) => (
                <li key={skill.name} className="flex items-start justify-between gap-3">
                  <span className="flex items-center">
                    <span
                      className={`dot mt-1 ${skill.level === "comfortable" ? "dot-on" : ""}`}
                      aria-hidden="true"
                    />
                    <span>{skill.name}</span>
                    <span className="sr-only"> ({skill.level})</span>
                  </span>
                  <span className="shrink-0 pt-0.5 text-xs muted">
                    {skill.level === "comfortable" ? "Used" : "Learning"}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="muted mt-8 max-w-2xl text-sm leading-relaxed">
        Skill levels are self-assessments, not certifications. They’re here to show where I have practical experience and where I’m continuing to build confidence.
      </p>
    </div>
  );
}
