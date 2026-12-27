"use client";

import { FormEvent, useState } from "react";

export function ListingInquiryForm({ projectName }: { projectName: string }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form className="detail-inquiry-form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input name="name" autoComplete="name" required placeholder="Full name" />
      </label>
      <label>
        Email address
        <input name="email" type="email" autoComplete="email" required placeholder="name@example.com" />
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={4}
          required
          defaultValue={`I would like to learn more about ${projectName}.`}
        />
      </label>
      <button className="button button-primary" type="submit">Request information</button>
      {sent && (
        <p className="detail-inquiry-notice" role="status">
          This is a demo form. Your inquiry was not sent or stored.
        </p>
      )}
      <p className="detail-inquiry-disclaimer">
        This sample listing is illustrative, unverified and not a live investment offer.
      </p>
    </form>
  );
}
