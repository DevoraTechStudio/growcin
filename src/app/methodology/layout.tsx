import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "How Growcin avoids the reactive ad-management trap with structure-first diagnostics and 3-tier decision workflows.",
  alternates: { canonical: "https://www.growcin.com/methodology/" },
};

export default function MethodologyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
