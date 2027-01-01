import type { Metadata } from "next";
import { AzkarReaderView } from "@/components/azkar/azkar-reader-view";

export const metadata: Metadata = {
  title: "Morning Azkar",
  description: "Read the morning azkar from the Sunnah in Arabic with translation and virtue, after Fajr until sunrise.",
};

export default function MorningAzkarPage() {
  return <AzkarReaderView collection="morning" />;
}
