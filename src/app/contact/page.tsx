import PageHeading from "../../components/PageHeading";
import ContactForm from "../../components/ContactForm";
import { data } from "../../../public/data";

export const metadata = { title: "Contact" };

export default function Contact() {
  const { person } = data;
  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <PageHeading title="Contact" intro={`${person.available}. Send a message and I'll reply by email.`} />

      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <ContactForm to={person.email} />

        <ul className="card h-fit space-y-4 p-5">
          <li>
            <p className="muted text-sm">Email</p>
            <a href={`mailto:${person.email}`} className="hover:text-[var(--accent)]">{person.email}</a>
          </li>
          <li>
            <p className="muted text-sm">Location</p>
            <p>{person.location}</p>
          </li>
          {person.socials.map((s) => (
            <li key={s.label}>
              <p className="muted text-sm">{s.label}</p>
              <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-[var(--accent)]">{s.href.replace("https://", "")}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
