import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing: Meta Ads Monitoring from $89/mo",
  description:
    "Start with a free read-only Meta Ads audit. Paid plans start at $89/month (Entry), $161/month (Starter), and $549/month (Agency) — transparent pricing with no setup fees.",
  alternates: { canonical: "https://www.growcin.com/pricing/" },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
