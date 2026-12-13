"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FileDown, Mail, X } from "lucide-react";
import { profile } from "@/data/profile";
import { buildMailto, cn } from "@/lib/utils";
import { useUi } from "./UiProvider";

type Availability = "checking" | "available" | "missing";

interface ResumeButtonProps {
  variant?: "primary" | "secondary" | "compact";
  className?: string;
}

const fileName = `${profile.name.replace(/\s+/g, "-")}-CV.pdf`;

// One shared check for every CV button on the page.
let availabilityCheck: Promise<boolean> | null = null;
function checkResume(): Promise<boolean> {
  availabilityCheck ??= fetch(profile.resumePath, { method: "HEAD", cache: "no-store" })
    .then((res) => res.ok && !(res.headers.get("content-type") ?? "").includes("text/html"))
    .catch(() => false);
  return availabilityCheck;
}

/**
 * "Download CV" button.
 * Checks that the file in `profile.resumePath` exists. If it does not, the button opens a short
 * notice with an email link instead of pointing to a broken download.
 */
export function ResumeButton({ variant = "primary", className }: ResumeButtonProps) {
  const { ui } = useUi();
  const r = ui.resume;
  const [availability, setAvailability] = useState<Availability>("checking");
  const [noticeOpen, setNoticeOpen] = useState(false);
  const noticeId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    checkResume().then((ok) => {
      if (!cancelled) setAvailability(ok ? "available" : "missing");
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!noticeOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setNoticeOpen(false);
    const onClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setNoticeOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [noticeOpen]);

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 focus-visible:outline-2";
  const styles = {
    primary:
      "btn-shiny px-6 py-3 text-sm font-semibold hover:-translate-y-0.5",
    secondary:
      "border border-line-strong bg-ink-800/60 px-6 py-3 text-sm text-fg hover:border-accent2/60 hover:text-accent2-soft",
    compact: "border border-line-strong px-4 py-2 text-[13px] text-fg hover:border-accent2/60 hover:text-accent2-soft",
  }[variant];

  if (availability === "available") {
    return (
      <a href={profile.resumePath} download={fileName} className={cn(base, styles, className)}>
        <FileDown className="size-4" aria-hidden="true" />
        {r.download}
      </a>
    );
  }

  return (
    <div ref={wrapperRef} className={cn("relative inline-flex", className)}>
      <button
        type="button"
        className={cn(base, styles, "w-full", availability === "checking" && "cursor-wait opacity-80")}
        aria-expanded={noticeOpen}
        aria-controls={noticeId}
        onClick={() => availability === "missing" && setNoticeOpen((open) => !open)}
      >
        <FileDown className="size-4" aria-hidden="true" />
        {r.download}
      </button>

      {noticeOpen ? (
        <div
          id={noticeId}
          role="status"
          className="absolute left-1/2 top-full z-50 mt-3 w-72 -translate-x-1/2 rounded-2xl border border-line-strong bg-ink-800 p-4 text-left shadow-2xl shadow-black/50"
        >
          <button
            type="button"
            onClick={() => setNoticeOpen(false)}
            className="absolute right-2.5 top-2.5 rounded-full p-1 text-subtle hover:text-fg"
            aria-label={r.close}
          >
            <X className="size-4" aria-hidden="true" />
          </button>
          <p className="pr-6 text-sm font-medium text-fg">{r.finalizing}</p>
          <p className="mt-1 text-[13px] leading-relaxed text-muted">
            {r.sendEmail}
          </p>
          <a
            href={buildMailto(profile.email, r.mailSubject, r.mailBody)}
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-accent2 hover:text-accent2-soft"
          >
            <Mail className="size-4" aria-hidden="true" />
            {r.request}
          </a>
        </div>
      ) : null}
    </div>
  );
}
