import PageHeading from "../../components/PageHeading";
import ProjectsGrid from "../../components/ProjectsGrid";
import { data } from "../../data/portfolio";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <PageHeading title="Projects" intro="Class projects, org work, and things I built to fix my own problems." />
      <ProjectsGrid projects={data.projects} />
    </div>
  );
}
