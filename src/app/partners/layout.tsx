import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partners",
  description:
    "Partner with Growcin through agency co-selling, recurring revenue sharing, and dedicated partner enablement.",
  alternates: { canonical: "https://www.growcin.com/partners/" },
};

export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
