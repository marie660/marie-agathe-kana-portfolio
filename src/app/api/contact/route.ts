import { profile } from "@/data/profile";

/**
 * Contact form endpoint: the browser posts here, and this server forwards the message to my inbox
 * through FormSubmit (https://formsubmit.co).
 *
 * Sending from the server (instead of from each visitor's browser) means FormSubmit always sees the
 * same, already-activated form, whatever device or web address the visitor uses (localhost, phone on
 * the local network, the live site). Without this, FormSubmit asks for a new activation per address.
 */
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${profile.email}`;
// The form page FormSubmit activated for this inbox. Keep it unchanged unless you re-activate the form.
const ACTIVATED_FORM_PAGE = "http://localhost:3001/en/contact";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = { name: 120, email: 200, subject: 200, message: 5000 };

type Payload = { name?: unknown; email?: unknown; subject?: unknown; message?: unknown; _honey?: unknown };

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let data: Payload;
  try {
    data = (await request.json()) as Payload;
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Hidden field: only bots fill it. Pretend success so they do not retry.
  if (typeof data._honey === "string" && data._honey !== "") return Response.json({ ok: true });

  const name = text(data.name, MAX.name);
  const email = text(data.email, MAX.email);
  const subject = text(data.subject, MAX.subject);
  const message = text(data.message, MAX.message);

  // Same rules as the form: every field is required.
  if (!name || !EMAIL_PATTERN.test(email) || !subject || message.length < 10) {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  try {
    const response = await fetch(FORMSUBMIT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Referer: ACTIVATED_FORM_PAGE,
        Origin: new URL(ACTIVATED_FORM_PAGE).origin,
      },
      body: JSON.stringify({
        name,
        email,
        _replyto: email,
        _subject: `Portfolio: ${subject}`,
        subject,
        message,
        _template: "table",
        _captcha: "false",
      }),
      signal: AbortSignal.timeout(15000),
    });
    const raw = await response.text();
    let result: { success?: string | boolean; message?: string } = {};
    try {
      result = JSON.parse(raw);
    } catch {
      // Not JSON (e.g. a block page from FormSubmit's firewall).
    }
    if (response.ok && String(result.success) === "true") return Response.json({ ok: true });
    const reason = result.message ?? `HTTP ${response.status}: ${raw.replace(/\s+/g, " ").slice(0, 160)}`;
    console.error("Contact form: FormSubmit refused the message:", reason);
    return Response.json({ ok: false, error: "delivery", reason }, { status: 502 });
  } catch (error) {
    console.error("Contact form: FormSubmit unreachable:", error);
    return Response.json({ ok: false, error: "delivery" }, { status: 502 });
  }
}
