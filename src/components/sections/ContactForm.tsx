"use client";

import { useState } from "react";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email."),
  message: z.string().trim().min(10, "A little more detail, please.").max(2000, "Keep it under 2000 characters."),
});

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({ accessKey }: { accessKey: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("botcheck")) return; // honeypot

    const parsed = schema.safeParse({
      name: fd.get("name"),
      email: fd.get("email"),
      message: fd.get("message"),
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        next[String(i.path[0])] = i.message;
      });
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: "New message from your portfolio",
          ...parsed.data,
        }),
      });
      const json = (await res.json()) as { success?: boolean };
      setStatus(json.success ? "sent" : "error");
      if (json.success) (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="cform" onSubmit={onSubmit} noValidate>
      <div className="cform-row">
        <label>
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" aria-invalid={!!errors.name} />
          {errors.name && <em role="alert">{errors.name}</em>}
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} />
          {errors.email && <em role="alert">{errors.email}</em>}
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea name="message" rows={5} aria-invalid={!!errors.message} />
        {errors.message && <em role="alert">{errors.message}</em>}
      </label>
      {/* honeypot: hidden from people, bots fill it */}
      <input name="botcheck" type="checkbox" tabIndex={-1} autoComplete="off" className="hp" aria-hidden />
      <div className="cform-foot">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p aria-live="polite" className="cform-status">
          {status === "sent" && "Thanks, your message was sent."}
          {status === "error" && "Something went wrong. Please email me directly."}
        </p>
      </div>
    </form>
  );
}
