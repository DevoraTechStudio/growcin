"use client"

import * as React from "react"
import Link from "next/link"
import { AgencyQueueGraphic, ReactiveVsStructuredVisual } from "@/components/marketing/VisualIllustrations"

const AGENCY_FAQS = [
  {
    question: "How many client accounts can one agency connect?",
    answer:
      "Starter supports up to 3 Meta ad accounts, Agency supports 15 client accounts with 10 team seats and white-label reporting, and Enterprise covers unlimited accounts.",
  },
  {
    question: "Can each client account use different permission settings?",
    answer:
      "Yes. You can keep cautious clients strictly read-only while enabling opt-in CPA pause guardrails only on approved accounts.",
  },
  {
    question: "Will Growcin contact our clients directly?",
    answer:
      "No. You own 100% of the client relationship and brand layer. Agency plans include white-label reporting so deliverables go out under your agency name.",
  },
  {
    question: "Does this replace our media buyers?",
    answer:
      "No. Growcin handles repetitive monitoring checks so buyers spend less time hunting through Ads Manager tabs and more time improving offers and creatives.",
  },
]

export default function AgencySolutionsPage() {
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
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-sm mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
                  For Performance Agencies
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                One ranked queue for{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  every client account
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Stop opening 15 Ads Manager tabs every morning. Growcin ranks client accounts by spend at risk so your team catches rising CPL, fatigue, and dead hours before the client call.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
                >
                  <span>Run Free Agency Audit</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </a>
                <Link
                  href="/pricing/"
                  className="px-6 py-4 rounded-full border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                >
                  Agency Plan ($549/mo)
                </Link>
              </div>
            </div>

            <AgencyQueueGraphic />
          </div>
        </div>
      </section>

      {/* REALITY + VISUAL */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              The Agency Bottleneck
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 mb-5">
              Catch issues before your client screenshots them
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Adding retainers shouldn&apos;t mean hiring solely to refresh dashboards. Standardize daily checks across every client account while keeping strategy human-led.
            </p>
          </div>

          <ReactiveVsStructuredVisual className="mb-14" />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-rose-50/50 border border-rose-100">
              <span className="text-xs font-mono font-bold text-rose-600 uppercase tracking-wider block mb-3">
                Manual Checks
              </span>
              <h3 className="text-xl font-bold text-rose-950 mb-2">Tab-Hopping &amp; Surprise Calls</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Weekend CPA spikes sit unnoticed until Monday afternoon, leaving buyers scrambling to explain lost spend in live client reviews.
              </p>
              <div className="p-3 bg-white/80 rounded-xl text-xs font-mono text-rose-700">
                Reactive firefighting &middot; Inconsistent QA
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-purple-50/50 border border-purple-100">
              <span className="text-xs font-mono font-bold text-purple-700 uppercase tracking-wider block mb-3">
                With Growcin Monitoring
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Calm, Ranked Morning Triage</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Open one queue sorted by risk, review three-part briefs with supporting evidence, and share white-label updates backed by data.
              </p>
              <div className="p-3 bg-white/80 rounded-xl text-xs font-mono text-purple-900 font-semibold">
                Read-only default &middot; Opt-in guardrails
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="py-20 bg-[#FAF8FD] border-y border-purple-100/60">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Agency Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              What changes inside your delivery team
            </h2>
          </div>

          <div className="space-y-4">
            {[
              "Accounts needing attention rise to the top automatically—no alphabetical tab checks",
              "Every alert includes what shifted, supporting metrics, and a single recommended edit",
              "White-label reports defend decisions clearly without hours spent building slide decks",
              "Optional WhatsApp and IG qualification proves real lead quality alongside CPL",
              "Permissions stay per-account: read-only where required, opt-in pause where approved",
            ].map((text) => (
              <div
                key={text}
                className="p-6 rounded-2xl bg-white border border-purple-100/70 shadow-xs flex items-center gap-4"
              >
                <span className="material-symbols-outlined text-emerald-600 text-2xl shrink-0">
                  check_circle
                </span>
                <p className="text-sm sm:text-base text-slate-800 font-medium">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UNDERLYING LAYER */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block mb-2">
                  White-Label Foundation
                </span>
                <h2 className="text-3xl font-bold mb-4">
                  Your brand stays front and center
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Clients stay with your agency for creative thinking, strategy, and offers. Growcin runs quietly underneath as your monitoring and triage layer.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3 font-mono text-xs">
                <div className="p-3 rounded-lg bg-white/10 text-white font-bold flex justify-between">
                  <span>Client Layer</span>
                  <span className="text-purple-300">Your Relationships</span>
                </div>
                <div className="p-3 rounded-lg bg-white/10 text-white font-bold flex justify-between">
                  <span>Agency Layer</span>
                  <span className="text-purple-300">Strategy &amp; Creative</span>
                </div>
                <div className="p-3 rounded-lg bg-purple-600 text-white font-bold flex justify-between shadow-lg">
                  <span>Growcin Engine</span>
                  <span>Monitoring &amp; Risk Queue</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-20 bg-[#FAF8FD] border-t border-purple-100/60">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Agency FAQs</h2>
          </div>
          <div className="space-y-4">
            {AGENCY_FAQS.map((faq) => (
              <div key={faq.question} className="p-6 rounded-2xl bg-white border border-purple-100/70">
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
