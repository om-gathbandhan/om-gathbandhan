"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { CONTACT_PAGE, ENQUIRY_FIELDS } from "@/constants/contact";

import styles from "./EnquiryForm.module.css";

export function EnquiryForm() {
  const [isSent, setIsSent] = useState(false);
  const { form } = CONTACT_PAGE;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // The design treats this as a confirmation-only form. To deliver the
    // enquiry, POST `new FormData(event.currentTarget)` to an API route here
    // before flipping the state.
    setIsSent(true);
  };

  return (
    <div className={styles.card}>
      <h2 className={styles.heading}>{form.heading}</h2>

      <form className={styles.fields} onSubmit={handleSubmit}>
        {ENQUIRY_FIELDS.map((field) => (
          <label key={field.name} className={styles.label} htmlFor={field.name}>
            {field.label}
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              required={field.required}
              className={styles.input}
            />
          </label>
        ))}

        <label className={styles.label} htmlFor="message">
          {form.messageLabel}
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder={form.messagePlaceholder}
            className={styles.textarea}
          />
        </label>

        <Button type="submit" variant="accent" className={styles.submit}>
          {isSent ? form.sentLabel : form.submitLabel}
        </Button>
      </form>

      <p className={styles.status} role="status" aria-live="polite">
        {isSent ? form.sentMessage : ""}
      </p>
      <p className={styles.note}>{form.note}</p>
    </div>
  );
}
