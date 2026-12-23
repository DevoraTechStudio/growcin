import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Growcin's mission to build continuous campaign surveillance systems for high-growth teams and agencies.",
  alternates: { canonical: "https://www.growcin.com/about/" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
