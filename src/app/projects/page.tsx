import PageHeading from "../../components/PageHeading";
import ProjectsGrid from "../../components/ProjectsGrid";
import { data } from "../../data/portfolio";

export const metadata = { title: "Projects" };

export default function Projects() {
  const featuredCount = data.projects.filter((project) => project.featured).length;

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <PageHeading
        title="Things I’ve built."
        intro="A collection of coursework, experiments, and practical projects. Each one represents a problem explored and something new learned."
      />

      <div className="mb-9 grid gap-4 sm:grid-cols-3" aria-label="Project summary">
        <div className="card p-5">
          <p className="text-sm muted">Total projects</p>
          <p className="mt-2 text-4xl font-bold tabular-nums">{String(data.projects.length).padStart(2, "0")}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm muted">Featured projects</p>
          <p className="mt-2 text-4xl font-bold tabular-nums accent">{String(featuredCount).padStart(2, "0")}</p>
        </div>
        <div className="card p-5">
          <p className="text-sm muted">Categories</p>
          <p className="mt-2 text-4xl font-bold tabular-nums">{String(new Set(data.projects.map((project) => project.category)).size).padStart(2, "0")}</p>
        </div>
      </div>

      <ProjectsGrid projects={data.projects} />
    </div>
  );
}
