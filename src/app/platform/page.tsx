"use client"

import * as React from "react"
import Link from "next/link"
import { AuditWalkthrough } from "@/components/marketing/AuditWalkthrough"

const PIPELINE_STAGES = [
  {
    step: "01",
    icon: "link",
    scope: "Read-Only",
    title: "Account Connection",
    desc: "Link your Meta ad account using standard analyst/read-only permissions. No write access is requested during your audit or Entry plan.",
  },
  {
    step: "02",
    icon: "database",
    scope: "Read-Only",
    title: "30-Day Data Ingestion",
    desc: "Growcin pulls campaign, ad set, creative, placement, and hourly spend telemetry from the past 30 days to establish clean rolling baselines.",
  },
  {
    step: "03",
    icon: "monitoring",
    scope: "Read-Only",
    title: "Continuous Monitoring",
    desc: "Active campaigns are re-evaluated regularly for spend velocity, frequency creep, click decay, and unexpected drops in recorded conversions.",
  },
  {
    step: "04",
    icon: "troubleshoot",
    scope: "Read-Only",
    title: "Anomaly & Drift Detection",
    desc: "Rather than panicking over one noisy afternoon, our checks compare short-term swings against multi-week averages and minimum lead counts.",
  },
  {
    step: "05",
    icon: "priority_high",
    scope: "Read-Only",
    title: "Spend-at-Risk Scoring",
    desc: "Every warning is ranked by estimated budget exposure so agencies open the highest-risk client account first instead of checking tabs alphabetically.",
  },
  {
    step: "06",
    icon: "description",
    scope: "Read-Only",
    title: "Three-Part Decision Briefs",
    desc: "Each issue arrives with what changed, the likely cause backed by supporting metrics, and a single recommended edit for your buyer to review.",
  },
  {
    step: "07",
    icon: "pause_circle",
    scope: "Opt-In Only",
    title: "CPA Pause Guardrails",
    desc: "Available strictly on Starter and Agency plans when you switch them on. If an ad set passes your max CPA cap, Growcin pauses it and logs the trigger.",
  },
  {
    step: "08",
    icon: "history",
    scope: "Every Plan",
    title: "Audit History & Reporting",
    desc: "Keep timestamped records of every detected alert, rule trigger, and weekly summary—ready to share with clients or internal stakeholders.",
  },
]

const PLATFORM_FAQS = [
  {
    title: "Does Growcin replace Meta Ads Manager?",
    content:
      "No. You keep launching campaigns, managing creative uploads, and controlling billing inside Meta Ads Manager. Growcin adds a focused monitoring and triage layer beside it.",
  },
  {
    title: "What permissions are needed for the audit and Entry plan?",
    content:
      "Strictly read-only access. Growcin cannot change budgets, pause ads, edit audiences, or publish copy during an account audit or on the Entry plan.",
  },
  {
    title: "How do opt-in CPA guardrails differ from recommendations?",
    content:
      "Recommendations (like shifting dayparts or refreshing a video hook) are always reviewed and applied by a human. Opt-in CPA guardrails are simple pause thresholds available on Starter and Agency plans that only act when you enable them.",
  },
  {
    title: "Can agencies monitor multiple client accounts in one queue?",
    content:
      "Yes. Starter supports up to 3 Meta ad accounts, Agency supports 15 accounts with white-label client reporting, and Enterprise supports unlimited accounts.",
  },
  {
    title: "Do WhatsApp and Instagram automation require turning on auto-pause?",
    content:
      "No. Messaging and lead qualification modules on Agency and Enterprise operate independently from Meta ad-account guardrails—you choose which modules to connect.",
  },
]

export default function PlatformPage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* ========================================================================= */}
      {/* 1. HERO                                                                   */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden pt-36 pb-20 lg:pt-48 lg:pb-24 bg-[linear-gradient(180deg,#FBF9FF_0%,#FFFFFF_40%,#FBF9FE_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[700px] w-[1100px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0.04) 50%, rgba(168,85,247,0) 75%)",
          }}
        />

        <div className="container relative z-10 mx-auto px-6 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-sm mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
              Platform Architecture
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
            How Growcin monitors Meta ads{" "}
            <span className="font-serif-accent italic font-normal text-[#A855F7]">
              from scan to decision
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-slate-600 leading-relaxed mb-10">
            See exactly how data moves from your read-only connection into ranked risk alerts, human-reviewed recommendations, and optional CPA guardrails.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://forms.gle/36tzEAi9VzfcBD9EA"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
            >
              Request Read-Only Audit
            </a>
            <a
              href="#pipeline"
              className="px-6 py-4 rounded-full border border-slate-200 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
            >
              View 8-Stage Pipeline
            </a>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. ORIGINAL 5-STEP SAMPLE AUDIT WALKTHROUGH                               */}
      {/* ========================================================================= */}
      <AuditWalkthrough />

      {/* ========================================================================= */}
      {/* 3. 8-STAGE MONITORING PIPELINE                                            */}
      {/* ========================================================================= */}
      <section id="pipeline" className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#A855F7] block mb-3">
              End-to-End Pipeline
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 tracking-tight">
              Eight clear stages,{" "}
              <span className="font-serif-accent italic font-normal text-[#A855F7]">
                zero black boxes
              </span>
            </h2>
            <p className="mt-4 text-slate-600 text-base sm:text-lg">
              Every diagnostic step is transparent—showing which stages strictly read data and where optional guardrail permissions begin.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PIPELINE_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-6 flex flex-col justify-between hover:border-purple-300 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-[#A855F7]">STAGE {stage.step}</span>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-white border border-purple-100 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-600">
                      {stage.scope}
                    </span>
                  </div>
                  <span className="material-symbols-outlined text-2xl text-[#A855F7] mb-3">
                    {stage.icon}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{stage.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{stage.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Reporting & Optional Channels Callout */}
          <div className="mt-14 p-8 sm:p-12 rounded-3xl bg-slate-900 text-white shadow-xl grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block mb-2">
                Optional Connected Modules
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                Pair campaign monitoring with faster lead follow-up
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Agency and Enterprise plans can add WhatsApp, Instagram DM, website chat, and email qualification alongside monitoring—kept completely separate from your read-only ad diagnostics.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/pricing/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#A855F7] text-white font-semibold text-sm hover:bg-purple-600 transition-colors whitespace-nowrap"
              >
                <span>Compare Plans</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
              <Link
                href="/security/"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                Security Details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. PLATFORM FAQS                                                          */}
      {/* ========================================================================= */}
      <section className="py-20 bg-[#FAF8FD] border-t border-slate-100">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="text-center mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Platform questions answered
            </h2>
          </div>

          <div className="space-y-4">
            {PLATFORM_FAQS.map((faq) => (
              <div
                key={faq.title}
                className="p-6 rounded-2xl bg-white border border-purple-100/70 shadow-xs"
              >
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">{faq.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{faq.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
