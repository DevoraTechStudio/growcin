import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Chat Auto Reply Assistant",
  description:
    "Respond to inbound campaign leads in under 3 seconds with contextual AI replies and seamless human handoff.",
  alternates: { canonical: "https://www.growcin.com/ai-chat-auto-reply-assistant/" },
};

export default function AutoReplyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
