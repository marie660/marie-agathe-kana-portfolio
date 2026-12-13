"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Info } from "lucide-react";
import type { UiStrings } from "@/i18n/ui";
import { cn } from "@/lib/utils";
import { WhatsappIcon } from "./ui/BrandIcons";
import { useUi } from "./UiProvider";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", subject: "", message: "" };

// My WhatsApp number in international format, digits only (+237 659 125 688).
const WHATSAPP_NUMBER = "237659125688";

function validate(fields: Fields, f: UiStrings["contact"]["form"]): Errors {
  const errors: Errors = {};
  if (!fields.name.trim()) errors.name = f.errName;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = f.errEmail;
  if (!fields.subject.trim()) errors.subject = f.errSubject;
  if (fields.message.trim().length < 10) errors.message = f.errMessage;
  return errors;
}

/**
 * Contact form sent through WhatsApp: on submit it opens a WhatsApp chat with me (app or
 * WhatsApp Web) with the visitor's message ready to send. No email service is involved, so
 * nothing can be blocked or lost along the way, and the message reaches my phone directly.
 */
export function ContactForm() {
  const { ui } = useUi();
  const f = ui.contact.form;
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);

  const update = (key: keyof Fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(fields, f);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const text = `*${fields.subject.trim()}*\n\n${fields.message.trim()}\n\n${fields.name.trim()}\n${fields.email.trim()}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setOpened(true);
  };

  // The button stays disabled until every field is filled in (validation still runs on submit).
  const allFilled =
    fields.name.trim() !== "" &&
    fields.email.trim() !== "" &&
    fields.subject.trim() !== "" &&
    fields.message.trim() !== "";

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

      <p id="contact-form-note" className="mt-5 flex gap-2 text-[13px] leading-relaxed text-subtle">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        {f.note}
      </p>

      <button
        type="submit"
        disabled={!allFilled}
        aria-disabled={!allFilled}
        title={allFilled ? undefined : f.fillAll}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgb(31_157_85/0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#178a49] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:w-auto"
      >
        <WhatsappIcon className="size-4" />
        {f.whatsapp}
      </button>

      {!allFilled && !opened ? <p className="mt-3 text-[13px] text-subtle">{f.fillAll}</p> : null}

      <div aria-live="polite">
        {opened ? (
          <p className="mt-5 flex gap-2 rounded-xl border border-emerald-600/30 bg-emerald-600/[0.08] p-4 text-sm font-medium leading-relaxed text-emerald-800 dark:text-emerald-300">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {f.opened}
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
