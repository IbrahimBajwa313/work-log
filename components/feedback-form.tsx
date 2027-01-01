"use client";

import { useState, type FormEvent } from "react";
import { useLang } from "@/hooks/useLang";

export function FeedbackForm() {
  const { t } = useLang();
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setStatus("");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      if (res.ok) {
        setMessage("");
        setStatus("Thank you. Your feedback was sent.");
      } else {
        setStatus(
          res.status === 429
            ? "Too many messages. Try again later."
            : "Could not send your feedback. Try again."
        );
      }
    } catch {
      setStatus("Could not send your feedback. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-8">
      <label htmlFor="feedback-message" className="font-semibold">
        {t("Your suggestion or comment")}
      </label>
      <textarea
        id="feedback-message"
        dir="auto"
        required
        maxLength={2000}
        rows={6}
        value={message}
        readOnly={busy}
        onChange={(e) => setMessage(e.target.value)}
        className="mt-2 w-full rounded-xl border border-white/30 bg-black p-4 text-base text-white"
      />
      <button
        type="submit"
        disabled={busy || !message.trim()}
        className="mt-4 min-h-[3rem] rounded-xl bg-white px-6 font-bold text-black disabled:opacity-60"
      >
        {t(busy ? "Sending…" : "Send feedback")}
      </button>
      <p className="mt-3 text-sm text-[var(--text-secondary)]" role="status">
        {t(status)}
      </p>
    </form>
  );
}
