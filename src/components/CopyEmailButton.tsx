"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { useUi } from "./UiProvider";

export function CopyEmailButton({ email }: { email: string }) {
  const { ui } = useUi();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(email);
      ok = true;
    } catch {
      // navigator.clipboard needs HTTPS: fall back to a hidden text field (works on http and older phones).
      const field = document.createElement("textarea");
      field.value = email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      field.remove();
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-subtle transition-colors hover:border-line-strong hover:text-fg"
      aria-label={copied ? ui.contact.copied : ui.contact.copy}
    >
      {copied ? <Check className="size-4 text-accent2" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
    </button>
  );
}
