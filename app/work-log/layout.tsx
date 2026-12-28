import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work Log",
  description: "Track working hours, daily tasks, Deen and fitness goals.",
};

export default function WorkLogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
