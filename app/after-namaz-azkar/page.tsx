import type { Metadata } from "next";
import { AzkarReaderView } from "@/components/azkar/azkar-reader-view";

export const metadata: Metadata = {
  title: "After Namaz Azkar",
  description: "Read and count the sunnah azkar after each of the five prayers and Witr, in Arabic with translation and virtue.",
};

export default function AfterNamazAzkarPage() {
  return <AzkarReaderView collection="after-namaz" />;
}
