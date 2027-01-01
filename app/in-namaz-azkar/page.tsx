import type { Metadata } from "next";
import { AzkarReaderView } from "@/components/azkar/azkar-reader-view";

export const metadata: Metadata = {
  title: "In Namaz Azkar",
  description: "The sunnah azkar of the prayer in order, from wudu and the adhan to the salam, with qunoot and istikhara, in Arabic with translation.",
};

export default function InNamazAzkarPage() {
  return <AzkarReaderView collection="in-namaz" />;
}
