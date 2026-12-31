import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Meta Ads CPA Calculator — Find Why Cost Per Lead Rose",
  description:
    "Compare two periods of Meta Ads spend, impressions, clicks, and leads to isolate whether CPM, CTR, or conversion rate drove your CPA increase.",
  alternates: { canonical: "https://www.growcin.com/meta-ads-cpa-calculator/" },
}

export default function CpaCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children
}
