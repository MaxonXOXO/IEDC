"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const endpoint = "https://formspree.io/f/xgejrgpk";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("sent");
      setMessage("Message sent. The IEDC team will get back to you.");
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        "The form could not send. Write to iedc@saintgits.org and the team will pick it up there.",
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="field-row">
        <label className="field">
          <span>Your name</span>
          <input type="text" name="name" autoComplete="name" required />
        </label>
        <label className="field">
          <span>Email</span>
          <input type="email" name="email" autoComplete="email" required />
        </label>
      </div>
      <label className="field">
        <span>Subject</span>
        <input type="text" name="subject" required />
      </label>
      <label className="field">
        <span>Message</span>
        <textarea name="message" rows={6} required />
      </label>
      <input type="hidden" name="_subject" value="IEDC website enquiry" />
      <div className="contact-form__foot">
        <p className="contact-form__note">
          This form sends to the IEDC team inbox. Student submissions and orders
          belong in the portal.
        </p>
        <button type="submit" className="btn btn--maroon" disabled={status === "sending"}>
          {status === "sent" ? (
            <>
              Sent
              <Check aria-hidden="true" size={17} />
            </>
          ) : status === "sending" ? (
            <>
              Sending
              <span className="spinner" aria-hidden="true" />
            </>
          ) : (
            <>
              Send message
              <ArrowRight aria-hidden="true" size={17} />
            </>
          )}
        </button>
      </div>
      <p
        className={`contact-form__status${status === "error" ? " is-error" : ""}`}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </form>
  );
}
