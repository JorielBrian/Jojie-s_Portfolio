import PageHeading from "../../components/PageHeading";

export const metadata = { title: "Skills" };

export default function Skills() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <PageHeading
        title="Skills."
        intro="No technical skills were listed in the source CV, so this section is not populated with unverified information."
      />
      <section className="card p-6 sm:p-8" aria-label="Skills information">
        <p className="leading-relaxed">
          Skills will be added when they are confirmed by the portfolio owner.
        </p>
      </section>
    </div>
  );
}
