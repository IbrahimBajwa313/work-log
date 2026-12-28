import type { Metadata } from "next";
import { Suspense } from "react";
import { AppSplash } from "@/components/app-splash";
import { AzkarReaderView } from "@/components/azkar/azkar-reader-view";

export const metadata: Metadata = {
  title: "Morning Azkar",
  description: "Read the morning azkar from the Sunnah in Arabic with translation and virtue, after Fajr until sunrise.",
};

export default function MorningAzkarPage() {
  return (
    <Suspense fallback={<AppSplash />}>
      <AzkarReaderView period="morning" />
    </Suspense>
  );
}
