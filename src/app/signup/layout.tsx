import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign up",
  description: "Get started with Growcin and request your free read-only Meta Ads audit.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://www.growcin.com/signup/" },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
