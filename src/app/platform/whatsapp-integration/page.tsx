"use client"

import * as React from "react"
import Link from "next/link"
import { ChannelChatPreview } from "@/components/marketing/VisualIllustrations"

const VERTICAL_QUESTIONS = [
  {
    vertical: "Real Estate",
    ask: "Preferred area, budget band, timeline to visit, and unit type before booking a site tour.",
  },
  {
    vertical: "Clinics & Healthcare",
    ask: "Treatment interest, preferred branch, appointment window, and whether insurance applies.",
  },
  {
    vertical: "Education & Coaching",
    ask: "Target course or batch, current level, preferred start date, and online vs in-person preference.",
  },
  {
    vertical: "B2B & Agencies",
    ask: "Monthly ad spend range, primary bottleneck, decision role, and preferred walkthrough slot.",
  },
]

const WA_FAQS = [
  {
    question: "Which Growcin plans include WhatsApp integration?",
    answer:
      "WhatsApp qualification is included on the Agency plan ($549/mo: 1 number per connected ad account, 3,000 AI chats/mo) and custom Enterprise agreements.",
  },
  {
    question: "Are official Meta WhatsApp conversation fees included?",
    answer:
      "No. Growcin subscription covers the automation software and AI qualification layer; official Meta Business Messaging template/conversation charges billed by Meta are separate.",
  },
  {
    question: "Does WhatsApp automation require enabling CPA auto-pause?",
    answer:
      "No. Messaging modules stay completely separate from Meta ad-account permissions—you can keep ad monitoring read-only while running WhatsApp lead qualification.",
  },
]

export default function WhatsAppIntegrationPage() {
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
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-3.5 py-1.5 shadow-sm mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-900">
                  Agency &amp; Enterprise Module
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                Qualify click-to-WhatsApp{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  ad leads faster
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Respond to incoming Meta ad inquiries immediately on WhatsApp, ask tailored screening questions, and hand only high-intent prospects to your sales team.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
                >
                  <span>Request WhatsApp Setup</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </a>
                <Link
                  href="/pricing/"
                  className="px-6 py-4 rounded-full border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                >
                  View Agency Plan
                </Link>
              </div>
            </div>

            <ChannelChatPreview
              variant="whatsapp"
              headerTitle="Growcin Qualifier"
              headerSubtitle="WhatsApp Lead Flow"
              badge="Sample"
              messages={[
                { from: "in", text: "Hi! Which project location are you exploring?" },
                { from: "out", text: "3BHK near SG Highway, moving in 6 months." },
                { from: "in", text: "Great match! Tagged as High Fit and shared with our site advisor." },
              ]}
            />
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              How WhatsApp lead qualification works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4">bolt</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Instant First Reply</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Engage leads while attention is fresh instead of letting inquiries cool off overnight in an unmonitored phone inbox.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4">filter_alt</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Structured Screening</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Capture budget fit, timeline, and service preferences automatically before routing conversations into your shared team inbox.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4">shield_person</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Paced Broadcasting</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Send approved template follow-ups with throttling and opt-out awareness to help protect sender quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VERTICAL QUESTIONS */}
      <section className="py-20 bg-[#FAF8FD] border-y border-purple-100/60">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Use Cases
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Example qualifying questions by industry
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VERTICAL_QUESTIONS.map((item) => (
              <div key={item.vertical} className="p-7 rounded-3xl bg-white border border-purple-100/80 shadow-xs">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.vertical}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.ask}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">WhatsApp integration FAQs</h2>
          </div>
          <div className="space-y-4">
            {WA_FAQS.map((faq) => (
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
