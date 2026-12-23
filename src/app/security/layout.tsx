import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security & Trust",
  description:
    "How Growcin protects connected ad accounts with read-only OAuth audits, encryption, and instant token revocation.",
  alternates: { canonical: "https://www.growcin.com/security/" },
};

export default function SecurityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
