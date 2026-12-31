import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Help Center — Growcin Support & FAQs",
  description:
    "Search answers on read-only Meta Ads audits, CPA guardrails, WhatsApp qualification, pricing, and account security. Reach Growcin support via WhatsApp or email.",
  alternates: { canonical: "https://www.growcin.com/help/" },
}

export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return children
}
