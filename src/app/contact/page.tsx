import PageHeading from "../../components/PageHeading";
import { data } from "../../data/portfolio";

export const metadata = { title: "Contact" };

export default function Contact() {
  const { person } = data;

  return (
    <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <PageHeading
        title="Let’s connect."
        intro={`${person.available}. Whether you have an opportunity, a question, or just want to say hello, I’d be glad to hear from you.`}
      />

      <div className="grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(280px,0.8fr)]">
        <section className="relative overflow-hidden rounded-2xl border border-(--line) bg-(--surface) p-7 sm:p-10" aria-labelledby="contact-email-heading">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] accent">
            The best way to reach me
          </p>
          <h2 id="contact-email-heading" className="max-w-lg text-3xl font-bold tracking-tight sm:text-4xl">
            Have something in mind?
          </h2>
          <p className="muted mt-4 max-w-lg leading-relaxed">
            Send me an email and tell me a little about what you’re working on or the opportunity you’d like to discuss.
          </p>

          <a
            href={`mailto:${person.email}`}
            className="btn btn-primary mt-8"
          >
            Email {person.name} <span aria-hidden="true">↗</span>
          </a>

          <div className="mt-10 border-t border-(--line) pt-5">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] muted">
              Email address
            </p>
            <a
              href={`mailto:${person.email}`}
              className="break-all text-base font-semibold hover:text-(--accent) sm:text-lg"
            >
              {person.email}
            </a>
          </div>

          <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full border border-(--line)" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-12 -right-4 h-40 w-40 rounded-full border border-(--line)" aria-hidden="true" />
        </section>

        <aside className="flex flex-col gap-5">
          <section className="card p-6" aria-labelledby="availability-heading">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] muted">
              Current availability
            </p>
            <div className="flex items-start gap-3">
              <span className="dot dot-on mt-2" aria-hidden="true" />
              <div>
                <h2 id="availability-heading" className="font-semibold">
                  {person.available}
                </h2>
                <p className="muted mt-2 text-sm leading-relaxed">
                  Based in {person.location}.
                </p>
              </div>
            </div>
          </section>

          <section className="card flex-1 p-6" aria-labelledby="social-heading">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] muted">
              Find me online
            </p>
            <h2 id="social-heading" className="mb-4 text-xl font-bold">
              Social profiles
            </h2>
            <ul className="divide-y divide-(--line)">
              {person.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 py-4 font-medium hover:text-(--accent)"
                  >
                    <span>{social.label}</span>
                    <span className="text-sm muted" aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
