import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Compare Growcin plans for solo founders, growing brands, and agencies — starting with a free read-only Meta Ads audit.",
  alternates: { canonical: "https://www.growcin.com/pricing/" },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
