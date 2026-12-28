import type { Metadata } from "next";
import { Suspense } from "react";
import { AppSplash } from "@/components/app-splash";
import { AzkarReaderView } from "@/components/azkar/azkar-reader-view";

export const metadata: Metadata = {
  title: "Evening Azkar",
  description: "Read the evening azkar from the Sunnah in Arabic with translation and virtue, after Asr until Maghrib.",
};

export default function EveningAzkarPage() {
  return (
    <Suspense fallback={<AppSplash />}>
      <AzkarReaderView period="evening" />
    </Suspense>
  );
}
