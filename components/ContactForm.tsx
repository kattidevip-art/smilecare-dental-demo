"use client";

import { useState, type SubmitEvent } from "react";

const fieldStyles =
  "mt-2 block w-full rounded-xl border border-[#7f9593] bg-white px-4 py-3 text-base text-heading";
const labelStyles = "block font-medium text-heading";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  // Demo only: nothing is sent or saved. The browser checks the fields first.
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <form
      data-reveal
      onSubmit={handleSubmit}
      aria-label="Contact form"
      className="space-y-5 rounded-3xl bg-white p-6 text-body sm:p-9"
    >
      <p className="text-sm">
        This is a demo form. All fields are required, but nothing you type is
        sent.
      </p>
      <div>
        <label htmlFor="name" className={labelStyles}>
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          pattern=".*\S.*"
          title="Enter your name"
          className={fieldStyles}
        />
      </div>
      <div>
        <label htmlFor="phone" className={labelStyles}>
          Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          pattern="\+?([\s\-]?[0-9]){10,13}"
          title="Enter a phone number with 10 to 13 digits"
          className={fieldStyles}
        />
      </div>
      <div>
        <label htmlFor="email" className={labelStyles}>
          Email Address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={fieldStyles}
        />
      </div>
      <div>
        <label htmlFor="message" className={labelStyles}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className={`${fieldStyles} resize-y`}
        />
      </div>
      <button
        data-button
        type="submit"
        className="w-full cursor-pointer rounded-full transition-colors bg-teal-dark px-7 py-4 font-semibold text-white hover:bg-heading"
      >
        Send Message
      </button>
      <div role="status">
        {submitted && (
          <p className="rounded-xl bg-teal-light p-4 font-medium text-heading">
            Thank you for contacting SmileCare Dental! This is a demo form and
            your message has not been sent.
          </p>
        )}
      </div>
    </form>
  );
}
