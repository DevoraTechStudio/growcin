import type { Metadata } from "next"
import Link from "next/link"
import { ChannelChatPreview } from "@/components/marketing/VisualIllustrations"

export const metadata: Metadata = {
  title: "Instagram DM & Comment Automation",
  description:
    "Convert Instagram story replies, ad clicks, and post comments into qualified leads with automated AI DM flows and shared inbox routing.",
  alternates: {
    canonical: "https://www.growcin.com/platform/instagram-integration/",
  },
}

const IG_USE_CASES = [
  {
    title: "Reel Comment Triggers",
    desc: "When viewers comment a keyword on your Reel or ad, automatically follow up in DMs with the requested link and qualifying question.",
  },
  {
    title: "Story Reply Capture",
    desc: "Respond immediately to price checks and quick story reactions instead of leaving hot prospects unread in Message Requests.",
  },
  {
    title: "Click-to-DM Ad Screening",
    desc: "Sort casual browsers from ready buyers before passing inquiries to your closing team or CRM.",
  },
  {
    title: "Human Handoff Tags",
    desc: "High-intent replies or complex questions notify your team instantly so reps take over with full chat context.",
  },
]

const IG_FAQS = [
  {
    question: "Which plan includes Instagram DM automation?",
    answer:
      "Automated Instagram DM and lead-form follow-up are available on Agency ($549/mo) and custom Enterprise plans.",
  },
  {
    question: "Does this replace my ad monitoring?",
    answer:
      "No. Instagram automation runs independently as an optional lead-qualification module alongside Meta Ads monitoring.",
  },
  {
    question: "Can my team reply manually inside the same conversation?",
    answer:
      "Yes. Reps can jump in from the shared team inbox at any time and pause automated replies for that prospect.",
  },
]

export default function InstagramIntegrationPage() {
  return (
    <div className="flex flex-col w-full overflow-x-clip">
      {/* HERO */}
      <section className="relative overflow-hidden pt-36 pb-16 lg:pt-48 lg:pb-20 bg-[linear-gradient(180deg,#FBF9FF_0%,#FFFFFF_75%,#FFFFFF_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[700px] w-[1100px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0.04) 50%, rgba(168,85,247,0) 75%)",
          }}
        />

        <div className="container relative z-10 mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-200 bg-white/90 px-3.5 py-1.5 shadow-sm mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-500" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
                  Direct Message Automation
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                Turn Instagram DMs into{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  qualified inquiries
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Answer comment triggers, story replies, and Click-to-DM ads automatically—capturing buyer fit and routing serious prospects straight to your team.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
                >
                  <span>Connect Instagram</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
                </a>
                <Link
                  href="/pricing/"
                  className="px-6 py-4 rounded-full border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                >
                  Compare Plans
                </Link>
              </div>
            </div>

            <ChannelChatPreview
              variant="instagram"
              headerTitle="IG Comment → DM"
              headerSubtitle="Automated reply flow"
              badge="Sample"
              messages={[
                { from: "out", text: "PRICE please" },
                { from: "in", text: "Sent! Are you looking for personal use or a team plan?" },
                { from: "out", text: "Team of 5—we run Meta ads." },
              ]}
            />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Built for busy Instagram ad accounts
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">chat_bubble</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Comment-to-DM</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Reply automatically when prospects comment keywords on Reels or boosted posts, moving interest straight into private chat.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">inbox</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Unified Lead Inbox</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Keep Instagram DMs, Meta lead forms, and WhatsApp chats organized under one team view instead of scattered phones.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">sync_alt</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Lead-Quality Feedback</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Compare which campaigns bring serious DM conversations versus empty curiosity clicks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="py-20 bg-[#FAF8FD] border-y border-purple-100/60">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">How teams use Instagram automation</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {IG_USE_CASES.map((u) => (
              <div key={u.title} className="p-7 rounded-3xl bg-white border border-purple-100/80">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{u.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Instagram automation FAQs</h2>
          </div>
          <div className="space-y-4">
            {IG_FAQS.map((faq) => (
              <div key={faq.question} className="p-6 rounded-2xl bg-[#FAF8FD] border border-purple-100/70">
                <h3 className="text-base font-bold text-slate-900 mb-2">{faq.question}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
