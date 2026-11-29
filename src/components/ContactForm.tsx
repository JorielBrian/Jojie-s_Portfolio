"use client";

import { useState } from "react";

// Frontend-only: opens the visitor's email app with the message filled in.
// Swap onSubmit for a fetch() to an API route once a backend exists.
export default function ContactForm({ to }: { to: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-semibold">Your name</label>
        <input id="name" required className="field" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-semibold">Your email</label>
        <input id="email" type="email" required className="field" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-semibold">Message</label>
        <textarea id="message" required rows={6} className="field" value={message} onChange={(e) => setMessage(e.target.value)} />
      </div>
      <button type="submit" className="btn btn-primary">Send message</button>
      {sent && <p role="status" className="muted text-sm">Your email app should have opened. If not, write to {to}.</p>}
    </form>
  );
}
