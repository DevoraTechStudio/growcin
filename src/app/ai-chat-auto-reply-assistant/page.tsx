"use client"

import * as React from "react"
import Link from "next/link"
import { ChannelChatPreview } from "@/components/marketing/VisualIllustrations"

const STEPS = [
  { step: "01", title: "Connect your channels", desc: "Link WhatsApp, Instagram DMs, or web chat from one workspace." },
  { step: "02", title: "Set tone & screening rules", desc: "Define qualifying questions, approved answers, and when to alert a human rep." },
  { step: "03", title: "Respond & tag automatically", desc: "Incoming inquiries get fast, on-brand replies while sales only steps into warm threads." },
]

const FAQS = [
  {
    question: "Can my team take over any conversation manually?",
    answer:
      "Yes. Any rep can reply directly inside the shared inbox, instantly pausing automated replies for that contact.",
  },
  {
    question: "Does this touch my live Meta ad campaigns?",
    answer:
      "No. Auto-reply automation stays separate from Meta ad account budgets and targeting settings.",
  },
  {
    question: "Which plans include AI auto-reply flows?",
    answer:
      "AI qualification chats are bundled on Agency ($549/mo: 3,000 chats/month) and custom Enterprise agreements.",
  },
]

export default function AutoReplyAssistantPage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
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
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1.5 shadow-sm mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
                  Messaging Assistant
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                AI Chat Auto Reply{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  across every inbox
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Respond promptly to inbound questions across WhatsApp, Instagram, and web chat—keeping tone consistent and handing ready buyers straight to your team.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
                >
                  <span>Request Auto-Reply Setup</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </a>
                <Link
                  href="/platform/whatsapp-integration/"
                  className="px-6 py-4 rounded-full border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                >
                  Explore WhatsApp
                </Link>
              </div>
            </div>

            <ChannelChatPreview
              variant="autoreply"
              headerTitle="Auto-Reply Assistant"
              headerSubtitle="WhatsApp · IG · Web"
              badge="Sample"
              messages={[
                { from: "out", text: "What are your working hours?" },
                { from: "in", text: "We're open Mon–Sat, 9 AM to 7 PM. Want me to reserve a callback slot?" },
                { from: "out", text: "Yes, 11 AM tomorrow." },
              ]}
            />
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Everything your messaging assistant needs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4">timer</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Fast First Response</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Acknowledge ad inquiries while prospect intent is highest—including after office hours and weekends.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4">tune</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Context-Aware Answers</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Tailor replies based on the campaign, keyword trigger, or service page that started the chat.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4">support_agent</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Clean Human Handoff</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Escalate complex inquiries or high-value buyers directly to your team with full message history attached.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 STEPS */}
      <section className="py-20 bg-[#FAF8FD] border-y border-purple-100/60">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">How auto-reply works in 3 steps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((s) => (
              <div key={s.step} className="rounded-3xl bg-white border border-purple-100 p-7">
                <span className="font-mono text-xs font-bold text-[#A855F7] block mb-3">STEP {s.step}</span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Auto-reply FAQs</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq) => (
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
