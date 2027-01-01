import type { Metadata } from "next";
import { AzkarReaderView } from "@/components/azkar/azkar-reader-view";

export const metadata: Metadata = {
  title: "Evening Azkar",
  description: "Read the evening azkar from the Sunnah in Arabic with translation and virtue, after Asr until Maghrib.",
};

export default function EveningAzkarPage() {
  return <AzkarReaderView collection="evening" />;
}
