import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Meta Ads Budget Calculator — Ad Sets & Learning Phase",
  description:
    "Free Meta Ads budget calculator. Check how many ad sets your weekly budget can support using the 50-conversion learning rule and reverse-plan budget from a lead goal.",
  alternates: { canonical: "https://www.growcin.com/meta-ads-budget-calculator/" },
}

export default function BudgetCalculatorLayout({ children }: { children: React.ReactNode }) {
  return children
}
