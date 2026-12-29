import { useState } from "react";
import toast from "react-hot-toast";

import { CONTACT_EMAIL } from "../utils/constants";

/**
 * URL of a form service that accepts a JSON POST (e.g. Formspree). When it is
 * not configured, the form opens the visitor's email app with the message
 * filled in instead.
 */
const CONTACT_ENDPOINT: string | undefined = import.meta.env
  .VITE_CONTACT_ENDPOINT;

export const useContactForm = (onSent?: () => void) => {
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name"));
    const email = String(data.get("email"));
    const message = String(data.get("message"));

    if (!CONTACT_ENDPOINT) {
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
      // The form is left filled in: we can't tell whether an email app opened
      toast(
        `Finish sending in your email app. If it didn't open, write to ${CONTACT_EMAIL}.`,
        { duration: 8000 },
      );
      return;
    }

    setSending(true);
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);
      form.reset();
      toast.success("Message sent! I'll get back to you soon.");
      onSent?.();
    } catch {
      toast.error(
        `Your message couldn't be sent. Please email ${CONTACT_EMAIL} instead.`,
        { duration: 8000 },
      );
    } finally {
      setSending(false);
    }
  };

  return { handleSubmit, sending };
};
