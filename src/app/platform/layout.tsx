import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "AI Campaign Manager & Platform Overview",
    template: "%s | Growcin",
  },
  description:
    "Explore Growcin's continuous Meta Ads surveillance, 5-step read-only audit walkthrough, CPA guardrails, and creative fatigue detection.",
  alternates: { canonical: "https://www.growcin.com/platform/" },
};

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  return children;
}
