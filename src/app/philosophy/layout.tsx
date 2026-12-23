import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Philosophy",
  description:
    "The core principles behind Growcin: proactive anomaly detection, eliminating midnight ad leaks, and respecting Meta's learning phase.",
  alternates: { canonical: "https://www.growcin.com/philosophy/" },
};

export default function PhilosophyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
