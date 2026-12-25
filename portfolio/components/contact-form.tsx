"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const endpoint = "https://api.web3forms.com/submit";
const formClass = "grid gap-4 rounded-2xl border border-border bg-background p-5 sm:p-6";
const fieldClass = "min-h-11 border-input bg-card text-base text-foreground focus-visible:ring-ring";

type Result = { kind: "idle" | "sending" } | { kind: "success" | "error"; text: string };

export function ContactForm({ accessKey, linkedin }: { accessKey?: string; linkedin: string }) {
  const [result, setResult] = useState<Result>({ kind: "idle" });
  const submitting = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!accessKey || submitting.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;

    const firstName = String(data.get("First name") ?? "").trim();
    const lastName = String(data.get("Last name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!firstName || !lastName || !email || message.length < 10) {
      setResult({ kind: "error", text: "Enter your first name, last name, email, and a message of at least 10 characters." });
      return;
    }

    data.set("First name", firstName);
    data.set("Last name", lastName);
    data.set("email", email);
    data.set("message", message);
    submitting.current = true;
    setResult({ kind: "sending" });

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: AbortSignal.timeout(15_000),
      });
      const body: { success?: boolean } = await response.json();
      if (!response.ok || body.success !== true) throw new Error("Submission rejected");
      form.reset();
      setResult({ kind: "success", text: "Thanks for reaching out. Your message was sent." });
    } catch {
      setResult({ kind: "error", text: "Your message couldn’t be sent. Your draft is still here. Try again or reach me on LinkedIn." });
    } finally {
      submitting.current = false;
    }
  }

  if (!accessKey) {
    return (
      <div className={formClass}>
        <h3 className="flex items-center gap-2 text-base font-semibold"><Mail size={18} aria-hidden="true" /> Send me a message</h3>
        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="action inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold underline underline-offset-4">
          Message me on LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <form action={endpoint} method="post" onSubmit={submit} className={formClass} aria-labelledby="contact-form-title">
      <h3 id="contact-form-title" className="flex items-center gap-2 text-base font-semibold"><Mail size={18} aria-hidden="true" /> Send me a message</h3>
      <input type="hidden" name="access_key" value={accessKey} />
      <input type="hidden" name="subject" value="New message from Tharin’s portfolio" />
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="contact-first-name" className="text-sm font-medium">First name</label>
          <Input id="contact-first-name" name="First name" className={fieldClass} autoComplete="given-name" required maxLength={80} />
        </div>
        <div className="grid gap-2">
          <label htmlFor="contact-last-name" className="text-sm font-medium">Last name</label>
          <Input id="contact-last-name" name="Last name" className={fieldClass} autoComplete="family-name" required maxLength={80} />
        </div>
      </div>
      <div className="grid gap-2">
        <label htmlFor="contact-email" className="text-sm font-medium">Email</label>
        <Input id="contact-email" name="email" type="email" className={fieldClass} autoComplete="email" required maxLength={254} />
      </div>
      <div className="grid gap-2">
        <label htmlFor="contact-message" className="text-sm font-medium">Message</label>
        <Textarea id="contact-message" name="message" className={`${fieldClass} field-sizing-fixed min-h-28`} required minLength={10} maxLength={3000} rows={5} />
      </div>
      <Button type="submit" disabled={result.kind === "sending"} className="min-h-11 w-fit rounded-full px-5">
        {result.kind === "sending" ? "Sending…" : "Send message"} <ArrowUpRight size={16} aria-hidden="true" />
      </Button>
      <p role="status" className="text-sm text-muted-foreground empty:hidden">
        {result.kind === "success" || result.kind === "error" ? result.text : ""}
      </p>
    </form>
  );
}
