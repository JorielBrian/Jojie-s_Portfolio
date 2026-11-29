"use client";

import { useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";
import type { Project } from "../data/portfolio";

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category)))],
    [projects],
  );
  const [active, setActive] = useState("All");
  const shown = useMemo(
    () =>
      projects
        .filter((project) => active === "All" || project.category === active)
        .sort((a, b) => b.year - a.year),
    [active, projects],
  );

  return (
    <section aria-label="Project collection">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm muted" aria-live="polite">
          Showing <span className="font-semibold text-foreground">{shown.length}</span>
          {" "}of {projects.length} projects
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={active === category}
              className={`btn ${active === category ? "btn-primary" : "btn-ghost"} px-3.5 py-1.5 text-sm`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {shown.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {shown.map((project) => (
            <ProjectCard key={project.slug} p={project} />
          ))}
        </div>
      ) : (
        <p className="card muted p-8 text-center">
          No projects in this category yet.
        </p>
      )}
    </section>
  );
}
