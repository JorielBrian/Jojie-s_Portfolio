import PageHeading from "../../components/PageHeading";
import { data } from "../../data/portfolio";

export const metadata = { title: "Contact" };

export default function Contact() {
  const { person } = data;

  return (
    <div className="mx-auto max-w-5xl px-5 py-14">
      <PageHeading
        title="Contact"
        intro={`${person.available}. Feel free to reach out by email.`}
      />

      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <section className="card h-fit p-6" aria-labelledby="email-heading">
          <h2 id="email-heading" className="text-xl font-semibold">
            Send me an email
          </h2>
          <p className="muted mt-2">
            Your email application will open with a new message addressed to me.
          </p>
          <a
            href={`mailto:${person.email}`}
            className="btn btn-primary mt-5"
          >
            Email {person.name}
          </a>
        </section>

        <ul className="card h-fit space-y-4 p-5">
          <li>
            <p className="muted text-sm">Email</p>
            <a
              href={`mailto:${person.email}`}
              className="hover:text-[var(--accent)]"
            >
              {person.email}
            </a>
          </li>
          <li>
            <p className="muted text-sm">Location</p>
            <p>{person.location}</p>
          </li>
          {person.socials.map((social) => (
            <li key={social.label}>
              <p className="muted text-sm">{social.label}</p>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--accent)]"
              >
                {social.href.replace("https://", "")}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
