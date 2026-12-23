import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Overview of Growcin's campaign intelligence capabilities: budget risk detection, CPA guardrails, creative fatigue alerts, and AI lead qualification.",
  alternates: { canonical: "https://www.growcin.com/features/" },
};

export default function FeaturesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
