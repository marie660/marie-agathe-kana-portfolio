"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Info, Loader2, Send } from "lucide-react";
import { profile } from "@/data/profile";
import type { UiStrings } from "@/i18n/ui";
import { buildMailto, cn, gmailCompose } from "@/lib/utils";
import { WhatsappIcon } from "./ui/BrandIcons";
import { useUi } from "./UiProvider";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", subject: "", message: "" };

function validate(fields: Fields, f: UiStrings["contact"]["form"]): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = f.errName;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = f.errEmail;
  if (!fields.subject.trim()) errors.subject = f.errSubject;
  if (fields.message.trim().length < 10) errors.message = f.errMessage;
  return errors;
}

/**
 * Contact form, delivered to my inbox by FormSubmit (https://formsubmit.co). Two routes:
 * 1. Directly from the visitor's browser. This is what works on the live site (FormSubmit refuses
 *    requests coming from hosting servers such as Vercel). FormSubmit activates each web address
 *    once, by email, the first time a message is sent from it.
 * 2. If that fails, through this site's own endpoint (src/app/api/contact/route.ts). This is what
 *    works during local development (localhost and phones on the same network).
 * The visitor's address is the reply-to, so I can answer from Gmail.
 * If both fail, the visitor gets ready-made Gmail / email-app links with the same message.
 */
const FORMSUBMIT = `https://formsubmit.co/ajax/${profile.email}`;
const LOCAL_ENDPOINT = "/api/contact";

async function sendDirect(fields: Fields): Promise<boolean> {
  const response = await fetch(FORMSUBMIT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      name: fields.name.trim(),
      email: fields.email.trim(),
      _replyto: fields.email.trim(),
      _subject: `Portfolio: ${fields.subject.trim()}`,
      subject: fields.subject.trim(),
      message: fields.message.trim(),
      _template: "table",
      _captcha: "false",
    }),
  });
  const result = (await response.json().catch(() => ({}))) as { success?: string | boolean };
  return response.ok && String(result.success) === "true";
}

async function sendThroughSite(fields: Fields, honey: string): Promise<boolean> {
  const response = await fetch(LOCAL_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...fields, _honey: honey }),
  });
  const result = (await response.json().catch(() => ({}))) as { ok?: boolean };
  return response.ok && result.ok === true;
}

type Status = "idle" | "sending" | "sent" | "failed";

// My WhatsApp number in international format, digits only (+237 659 125 688).
const WHATSAPP_NUMBER = "237659125688";
export function ContactForm() {
  const { ui } = useUi();
  const f = ui.contact.form;
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honey, setHoney] = useState("");

  const update = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(fields, f);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    if (honey) return; // spam bot filled the hidden field
    setStatus("sending");
    let sent = false;
    try {
      sent = await sendDirect(fields);
    } catch {
      sent = false;
    }
    if (!sent) {
      try {
        sent = await sendThroughSite(fields, honey);
      } catch {
        sent = false;
      }
    }
    if (sent) {
      setStatus("sent");
      setFields(empty);
    } else {
      setStatus("failed");
    }
  };

  // The button stays disabled until every field is filled in (validation still runs on submit).
  const allFilled =
    fields.name.trim() !== "" &&
    fields.email.trim() !== "" &&
    fields.subject.trim() !== "" &&
    fields.message.trim() !== "";

  // WhatsApp: opens a chat with me (app or WhatsApp Web) with the form's message ready to send.
  const sendWhatsapp = () => {
    const found = validate(fields, f);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const text = `*${fields.subject.trim()}*\n\n${fields.message.trim()}\n\n${fields.name.trim()}\n${fields.email.trim()}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const fallbackBody = `${fields.message.trim()}\n\n${fields.name.trim()}\n${fields.email.trim()}`;
  const gmailHref = gmailCompose(profile.email, fields.subject.trim(), fallbackBody);
  const mailtoHref = buildMailto(profile.email, fields.subject.trim(), fallbackBody);

  const inputClass = (hasError: boolean) =>
    cn(
      "mt-2 w-full rounded-xl border bg-ink-900/70 px-4 py-3 text-[15px] text-fg placeholder:text-subtle transition-colors focus:outline-none",
      hasError ? "border-red-400/70 focus:border-red-400" : "border-line focus:border-accent/70",
    );

  return (
    <form noValidate onSubmit={onSubmit} className="card p-6 sm:p-8" aria-describedby="contact-form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label={f.name} error={errors.name}>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => update("name")(e.target.value)}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={inputClass(!!errors.name)}
            placeholder={f.namePlaceholder}
          />
        </Field>
        <Field id="email" label={f.email} error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => update("email")(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={inputClass(!!errors.email)}
            placeholder={f.emailPlaceholder}
          />
        </Field>
      </div>
      <div className="mt-5">
        <Field id="subject" label={f.subject} error={errors.subject}>
          <input
            id="contact-subject"
            name="subject"
            value={fields.subject}
            onChange={(e) => update("subject")(e.target.value)}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            className={inputClass(!!errors.subject)}
            placeholder={f.subjectPlaceholder}
          />
        </Field>
      </div>
      <div className="mt-5">
        <Field id="message" label={f.message} error={errors.message}>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={fields.message}
            onChange={(e) => update("message")(e.target.value)}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={cn(inputClass(!!errors.message), "resize-y")}
            placeholder={f.messagePlaceholder}
          />
        </Field>
      </div>

      {/* Hidden from people; bots that fill it are ignored. */}
      <input
        type="text"
        name="_honey"
        value={honey}
        onChange={(e) => setHoney(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <p id="contact-form-note" className="mt-5 flex gap-2 text-[13px] leading-relaxed text-subtle">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        {f.note}
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
      <button
        type="submit"
        disabled={status === "sending" || !allFilled}
        aria-disabled={status === "sending" || !allFilled}
        title={allFilled ? undefined : f.fillAll}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full btn-shiny px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:w-auto"
      >
        {status === "sending" ? (
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="size-4" aria-hidden="true" />
        )}
        {status === "sending" ? f.sending : f.submit}
      </button>
      <button
        type="button"
        onClick={sendWhatsapp}
        disabled={!allFilled}
        title={allFilled ? undefined : f.fillAll}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1f9d55]/40 bg-[#25D366]/10 px-6 py-3.5 text-sm font-semibold text-[#146c3a] transition-all hover:-translate-y-0.5 hover:bg-[#25D366]/20 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 dark:text-[#5fe39a] sm:w-auto"
      >
        <WhatsappIcon className="size-4" />
        {f.whatsapp}
      </button>
      </div>

      {!allFilled && status !== "sent" ? <p className="mt-3 text-[13px] text-subtle">{f.fillAll}</p> : null}

      <div aria-live="polite">
        {status === "sent" ? (
          <p className="mt-5 flex gap-2 rounded-xl border border-emerald-600/30 bg-emerald-600/[0.08] p-4 text-sm font-medium leading-relaxed text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {f.sent}
          </p>
        ) : null}
        {status === "failed" ? (
          <p className="mt-5 rounded-xl border border-red-600/30 bg-red-600/[0.06] p-4 text-sm leading-relaxed text-red-800 dark:text-red-300">
            {f.failed} {f.fallback}{" "}
            <a href={gmailHref} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
              {f.gmail}
            </a>{" "}
            {f.or}{" "}
            <a href={mailtoHref} className="font-semibold underline underline-offset-2">
              {f.mailApp}
            </a>
            .
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`contact-${id}`} className="text-sm font-medium text-fg">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`contact-${id}-error`} className="mt-1.5 text-[13px] text-red-700 dark:text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}
