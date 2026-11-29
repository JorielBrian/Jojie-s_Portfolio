import PageHeading from "../../components/PageHeading";
import { data } from "../../data/portfolio";

export const metadata = { title: "Skills" };

export default function Skills() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <PageHeading
        title="Skills."
        intro="Technologies and tools included in my skill set."
      />
      <section className="grid gap-5 sm:grid-cols-2" aria-label="Technical skills">
        {data.skills.map((group) => (
          <div key={group.group} className="card p-6 sm:p-8">
            <h2 className="mb-5 text-xl font-semibold">{group.group}</h2>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill.name}
                  className="rounded-full border border-(--line) px-4 py-2 text-sm"
                >
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
