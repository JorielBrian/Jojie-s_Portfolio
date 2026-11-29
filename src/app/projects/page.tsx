import PageHeading from "../../components/PageHeading";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <PageHeading
        title="Projects."
        intro="Projects will be featured here when they are confirmed and documented."
      />
      <section className="card p-6 sm:p-8" aria-label="Projects information">
        <p className="leading-relaxed">
          No projects were listed in the source CV. This section has been cleared rather than displaying sample or unverified work.
        </p>
      </section>
    </div>
  );
}
