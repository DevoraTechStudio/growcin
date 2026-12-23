import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Case Studies",
    template: "%s | Growcin",
  },
  description:
    "Performance breakdowns showing how teams use Growcin to reduce wasted ad spend, catch creative fatigue, and lift lead quality.",
  alternates: { canonical: "https://www.growcin.com/case-studies/" },
};

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
