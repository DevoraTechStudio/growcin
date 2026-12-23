import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Growcin for Agencies",
  description:
    "Scale paid social client management with automated CPA guardrails, anomaly alerts, and AI lead qualification built for performance agencies.",
  alternates: { canonical: "https://www.growcin.com/solutions/agency/" },
};

export default function AgencyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
