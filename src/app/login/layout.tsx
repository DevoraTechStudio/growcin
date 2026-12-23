import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Log in",
  description: "Log in to your Growcin workspace.",
  robots: { index: false, follow: false },
  alternates: { canonical: "https://www.growcin.com/login/" },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
