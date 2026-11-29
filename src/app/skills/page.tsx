import PageHeading from "../../components/PageHeading";
import { data } from "../../../public/data";

export const metadata = { title: "Skills" };

export default function Skills() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <PageHeading
        title="Skills"
        intro="Grouped by how I actually use them: what I'm comfortable shipping with, and what I'm still learning."
      />

      <p className="muted mb-8 flex flex-wrap gap-x-6 gap-y-1 text-sm">
        <span><span className="dot dot-on" aria-hidden />Comfortable</span>
        <span><span className="dot" aria-hidden />Learning</span>
      </p>

      <div className="grid gap-5 md:grid-cols-3">
        {data.skills.map((g) => (
          <section key={g.group} className="card p-5">
            <h2 className="mb-4 text-xl font-bold">{g.group}</h2>
            <ul className="space-y-2">
              {g.items.map((s) => (
                <li key={s.name} className="flex items-center">
                  <span className={`dot ${s.level === "comfortable" ? "dot-on" : ""}`} aria-hidden />
                  {s.name}
                  <span className="sr-only"> ({s.level})</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
