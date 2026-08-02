"use client";

import { useState } from "react";

/**
 * Start a project — a written brief, not a contact form.
 *
 * The fields sit on hairline rules and read as a sentence being filled in, so
 * it belongs to the same editorial language as the rest of the page rather than
 * looking like a form widget dropped on top of it.
 *
 * FRONTEND ONLY. Nothing is sent anywhere. When a backend exists, replace the
 * body of `handleSubmit` — no markup changes needed.
 */

const PROJECT_TYPES = [
  "Interactive web experience",
  "Full-stack product",
  "3D / WebGL",
  "AI prototype",
  "Brand collaboration",
  "Something else",
];

const BUDGETS = [
  "Under €5k",
  "€5k — €15k",
  "€15k — €40k",
  "€40k +",
  "Not sure yet",
];

export default function StartProject() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // No transport wired up yet — see the note in the component header.
    setSubmitted(true);
  };

  return (
    <section className="editorial start" id="start">
      <div className="editorial-inner">
        <header className="editorial-head">
          <p className="editorial-label">Enquiry</p>
          <h2 className="editorial-title">
            Tell us what <br />
            you are making
          </h2>
          <p className="editorial-lede">
            A few lines are enough to start. The more specific the constraint,
            the more useful the first reply.
          </p>
        </header>

        <form className="brief" onSubmit={handleSubmit}>
          <div className="brief-grid">
            <label className="brief-field">
              <span className="brief-label">Name</span>
              <input
                className="brief-input"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                required
              />
            </label>

            <label className="brief-field">
              <span className="brief-label">Email</span>
              <input
                className="brief-input"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@studio.com"
                required
              />
            </label>

            <label className="brief-field">
              <span className="brief-label">Company or brand</span>
              <input
                className="brief-input"
                name="company"
                type="text"
                autoComplete="organization"
                placeholder="Optional"
              />
            </label>

            <label className="brief-field">
              <span className="brief-label">Project type</span>
              <select className="brief-input brief-select" name="type" defaultValue="">
                <option value="" disabled>
                  Select one
                </option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>

            <label className="brief-field">
              <span className="brief-label">Estimated budget</span>
              <select className="brief-input brief-select" name="budget" defaultValue="">
                <option value="" disabled>
                  Select a range
                </option>
                {BUDGETS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>

            <label className="brief-field brief-field-wide">
              <span className="brief-label">About the project</span>
              <textarea
                className="brief-input brief-textarea"
                name="message"
                rows={3}
                placeholder="What it is, who it is for, and when it needs to exist."
                required
              />
            </label>
          </div>

          <div className="brief-foot">
            <button className="brief-submit" type="submit">
              Send the brief
            </button>

            <p className="brief-note" role="status">
              {submitted
                ? "Nothing was sent — this form is not connected to a backend yet."
                : "Replies within two working days."}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
