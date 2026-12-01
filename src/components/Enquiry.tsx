"use client";

import { useState, type FormEvent } from "react";
import { site, works } from "@/content/site";
import { Button } from "./Button";

const kinds = [...works.map((w) => `The painting “${w.title}”`), "The Ordinary Moment series", "A commissioned painting", "Something else"];

/** Composes a ready-to-send email in the visitor's mail app. No data is stored by the site. */
export function Enquiry() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "");
    const subject = `Enquiry: ${f.get("kind")}`;
    const body = `Hello Ebuka,\n\n${f.get("message")}\n\nName: ${name}\nEmail: ${f.get("email")}\nShipping to: ${f.get("country") || "—"}\n`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="enquiry" onSubmit={onSubmit}>
      <div className="enquiry__row">
        <label className="field">
          <span>Your name</span>
          <input name="name" required autoComplete="name" placeholder="Chiamaka Obi" />
        </label>
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
        </label>
      </div>
      <div className="enquiry__row">
        <label className="field">
          <span>I’m interested in</span>
          <select name="kind" defaultValue={kinds[0]}>
            {kinds.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Shipping to</span>
          <input name="country" autoComplete="country-name" placeholder="City, country" />
        </label>
      </div>
      <label className="field">
        <span>Your message</span>
        <textarea name="message" required rows={4} placeholder="Which work caught your eye, or what moment would you like painted, and where will it hang?" />
      </label>
      <div className="enquiry__foot">
        <Button type="submit" variant="primary">
          Send Enquiry
        </Button>
        <span className="enquiry__note" aria-live="polite">
          {sent ? "Your email app should open with the message ready to send." : `Or write directly to ${site.email}`}
        </span>
      </div>
    </form>
  );
}
