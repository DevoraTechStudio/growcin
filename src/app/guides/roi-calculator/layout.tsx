import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Meta Ads ROI & Break-Even Profit Calculator",
  description:
    "Check whether your Meta Ads ROAS is actually profitable after product margins, fees, and ad spend with this free break-even ROI calculator.",
  alternates: { canonical: "https://www.growcin.com/guides/roi-calculator/" },
}

export default function RoiCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children
}
