"use client"

import * as React from "react"
import Link from "next/link"
import { FeatureOrbitGraphic } from "@/components/marketing/VisualIllustrations"

const CAPABILITIES = [
  {
    id: "audit",
    icon: "analytics",
    scope: "All Plans",
    title: "30-Day Read-Only Account Audit",
    problem: "Most accounts hide spend waste across hours, placements, and older ad sets that weekly summaries average together.",
    how: "Growcin pulls 30 days of campaign telemetry read-only and ranks issues by budget exposure so your buyer starts with the biggest leak.",
    output: "A prioritized diagnostic report covering dayparting, off-hour waste, creative health, overlap risk, and sample-size confidence.",
  },
  {
    id: "cpa-drift",
    icon: "trending_up",
    scope: "Entry & Above",
    title: "CPA Drift Detection",
    problem: "A 5%–7% daily climb in cost per lead rarely triggers alarm on Tuesday—yet two weeks later margins are already squeezed.",
    how: "Compares rolling 7-day performance against 28-day baselines and confirms multi-day persistence before surfacing a ranked warning.",
    output: "Alert showing the exact cost shift, days elapsed, spend affected, and likely driver behind the climb.",
  },
  {
    id: "creative-fatigue",
    icon: "auto_awesome_motion",
    scope: "Entry & Above",
    title: "Creative Fatigue Scoring",
    problem: "Frequency alone doesn't prove fatigue—warm retargeting can convert well at higher exposure while cold prospecting burns out quickly.",
    how: "Evaluates rising frequency, falling CTR, declining 3-second hook hold, and first-time viewer share together as one combined signal.",
    output: "Status label (Healthy / Watch / Refresh) with concrete refresh cues before CPA spirals.",
  },
  {
    id: "off-hours",
    icon: "bedtime",
    scope: "Entry & Above",
    title: "Off-Hour Spend Leakage Checks",
    problem: "Local and lead-gen campaigns frequently burn overnight budget when buyers and sales reps are offline.",
    how: "Maps hourly spend directly beside recorded conversions across the past 30 days to expose zero-lead windows.",
    output: "Exact hour blocks worth scheduling down via lifetime pacing—no extra ad spend needed.",
  },
  {
    id: "guardrails",
    icon: "pause_circle",
    scope: "Starter & Agency (Opt-In)",
    title: "Opt-In CPA Pause Guardrails",
    problem: "Unmonitored ad sets can blow through daily budgets overnight or across a holiday weekend.",
    how: "When switched on by your team, Growcin pauses an ad set that breaches your defined maximum CPA threshold and logs every action.",
    output: "Timestamped pause log showing the rule name, threshold crossed, and override link to Ads Manager.",
  },
  {
    id: "overlap",
    icon: "join_inner",
    scope: "Starter & Agency",
    title: "Audience Overlap & Cannibalization Alerts",
    problem: "Running broad prospecting alongside unexcluded warm engagers forces your own campaigns to compete against each other.",
    how: "Flags high-overlap ad sets sharing identical audience pockets and splitting conversion volume too thinly.",
    output: "Specific exclusion recommendation to restore clean delivery and stabilize CPMs.",
  },
  {
    id: "decision-briefs",
    icon: "description",
    scope: "All Plans",
    title: "Three-Part Decision Briefs",
    problem: "Generic dashboards dump 40 columns of metrics and leave busy buyers guessing what actually broke.",
    how: "Translates raw anomalies into three crisp fields: what shifted, supporting evidence explaining why, and one focused next move.",
    output: "Actionable brief ready to execute in Ads Manager or share directly in a client update.",
  },
  {
    id: "qualification",
    icon: "chat",
    scope: "Agency & Enterprise",
    title: "WhatsApp & Instagram Lead Qualification",
    problem: "Cheap ad clicks mean nothing when sales reps spend all afternoon chasing unqualified or unresponsive inquiries.",
    how: "Routes inbound inquiries into automated qualifying questions across WhatsApp, IG DMs, or web chat before alerting sales.",
    output: "Tagged high-intent leads inside a shared inbox with budget, timeline, and objection context attached.",
  },
]

const FEATURES_FAQS = [
  {
    question: "Are all eight features active on every plan?",
    answer:
      "Read-only diagnostics (30-day scoring, CPA drift checks, creative fatigue signals, off-hour waste, and three-part briefs) start on Entry ($89/mo). Audience overlap alerts and opt-in auto-pause start on Starter ($161/mo); WhatsApp/IG qualification requires Agency ($549/mo) or Enterprise.",
  },
  {
    question: "How are features controlled inside multi-client agencies?",
    answer:
      "Permissions, CPA thresholds, and messaging modules are configured per connected ad account, so one client can remain strictly read-only while another uses opt-in guardrails.",
  },
  {
    question: "Does Growcin automatically edit my budgets or copy?",
    answer:
      "No. Reallocation ideas and creative refresh suggestions are always delivered for human approval inside Meta Ads Manager.",
  },
  {
    question: "Can I export findings for client reporting?",
    answer:
      "Yes. Starter includes Google Sheets and CSV export, and Agency adds white-label client reports plus weekly email summaries.",
  },
]

export default function FeaturesPage() {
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
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-sm mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
                  Feature Breakdown
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                Every monitoring tool built to{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  catch waste early
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Explore what each capability checks, how it evaluates evidence, what permission level it uses, and the exact output your team receives.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
                >
                  <span>Request Read-Only Audit</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </a>
                <Link
                  href="/pricing/"
                  className="px-6 py-4 rounded-full border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                >
                  Compare by Plan
                </Link>
              </div>
            </div>

            <div className="flex justify-center">
              <FeatureOrbitGraphic />
            </div>
          </div>
        </div>
      </section>

      {/* DETAILED CAPABILITIES */}
      <section className="py-12 pb-24 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="max-w-3xl mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Eight Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Problem, detection method, and exact output
            </h2>
          </div>

          <div className="space-y-6">
            {CAPABILITIES.map((c) => (
              <div
                key={c.id}
                id={c.id}
                className="scroll-mt-28 rounded-3xl bg-[#FAF8FD] border border-purple-100 p-7 sm:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white border border-purple-100 text-[#A855F7]">
                      <span className="material-symbols-outlined text-2xl">{c.icon}</span>
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{c.title}</h3>
                  </div>
                  <span className="rounded-full bg-white border border-purple-200 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-purple-800">
                    {c.scope}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                  <div className="rounded-2xl bg-white border border-slate-100 p-5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-rose-600 mb-2">Problem Caught</p>
                    <p className="text-slate-600 leading-relaxed">{c.problem}</p>
                  </div>
                  <div className="rounded-2xl bg-white border border-slate-100 p-5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#A855F7] mb-2">How It Works</p>
                    <p className="text-slate-600 leading-relaxed">{c.how}</p>
                  </div>
                  <div className="rounded-2xl bg-white border border-emerald-100 p-5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-2">What You Get</p>
                    <p className="text-slate-700 leading-relaxed font-medium">{c.output}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="py-20 bg-[#FAF8FD] border-y border-purple-100/60">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Built for teams accountable for ad spend
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/solutions/agency/"
              className="group rounded-3xl bg-white border border-purple-100 p-8 hover:border-purple-300 transition-colors"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#A855F7]">For Agencies</span>
              <h3 className="text-2xl font-bold text-slate-900 mt-2 mb-2 group-hover:text-[#A855F7] transition-colors">
                Manage multiple client accounts in one ranked queue
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Surface the accounts bleeding budget first, protect margins, and deliver clearer weekly updates with optional white-label reporting.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A855F7]">
                Explore agency workflow <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </Link>

            <Link
              href="/solutions/solopreneurs/"
              className="group rounded-3xl bg-white border border-purple-100 p-8 hover:border-purple-300 transition-colors"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#A855F7]">For Brands &amp; Founders</span>
              <h3 className="text-2xl font-bold text-slate-900 mt-2 mb-2 group-hover:text-[#A855F7] transition-colors">
                Stop checking Ads Manager every two hours
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Keep full control over your own campaigns while letting Growcin watch overnight waste, rising lead costs, and creative decay.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A855F7]">
                Explore founder workflow <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES FAQS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="text-center mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Feature FAQs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Common capability questions
            </h2>
          </div>

          <div className="space-y-4">
            {FEATURES_FAQS.map((faq) => (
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
