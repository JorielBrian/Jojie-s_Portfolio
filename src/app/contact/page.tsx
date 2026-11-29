import PageHeading from "../../components/PageHeading";
import { data } from "../../data/portfolio";

export const metadata = { title: "Contact" };

export default function Contact() {
  const { person } = data;

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <PageHeading
        title="Contact."
        intro="For inquiries and opportunities, you can reach me through the contact details below."
      />

      <section className="card max-w-2xl p-7 sm:p-10" aria-labelledby="contact-heading">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] accent">
          Get in touch
        </p>
        <h2 id="contact-heading" className="text-3xl font-bold tracking-tight sm:text-4xl">
          Contact {person.name}
        </h2>

        <div className="mt-8 space-y-6 border-t border-(--line) pt-6">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] muted">
              Email address
            </p>
            <a href={`mailto:${person.email}`} className="break-all text-lg font-semibold hover:text-(--accent)">
              {person.email}
            </a>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] muted">
              Mobile number
            </p>
            <a href={`tel:${person.phone.replaceAll("-", "")}`} className="text-lg font-semibold hover:text-(--accent)">
              {person.phone}
            </a>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] muted">
              Location
            </p>
            <p className="font-medium">{person.location}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
