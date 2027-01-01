import type { Metadata } from "next";
import { FeedbackForm } from "@/components/feedback-form";
import { T } from "@/components/t";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Send a suggestion or comment on how to improve the app.",
};

export default function FeedbackPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl"><T>Help us improve</T></h1>
      <p className="mt-4 leading-relaxed text-[var(--text-secondary)]">
        <T>
          Share a suggestion, a comment or a mistake you found. No account is needed, and your
          message is not shown publicly.
        </T>
      </p>
      <FeedbackForm />
    </main>
  );
}
