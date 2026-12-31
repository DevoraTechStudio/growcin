"use client"

import * as React from "react"
import Link from "next/link"
import { AgencyQueueGraphic } from "@/components/marketing/VisualIllustrations"

const CASE_STUDIES = [
  {
    slug: "techcorp-tracking-disaster",
    client: "Northstar Homes",
    sector: "Real Estate • Tracking & Pixel Anomaly",
    summary:
      "How early anomaly monitoring caught a misfiring lead event after a weekend landing-page update before low-intent spend compounded.",
    spend: "$14,200 / mo",
    duration: "Weekend catch (4 hrs)",
    metrics: [
      { label: "Detection", value: "4 hrs" },
      { label: "Spend Protected", value: "$3,850" },
      { label: "Lead Event", value: "Restored" },
      { label: "Client Alerts", value: "0" },
    ],
  },
  {
    slug: "agencyx-efficiency",
    client: "Apex Digital Collective",
    sector: "Performance Agency • Multi-Account Triage",
    summary:
      "Replacing alphabetical tab checks across 12 client accounts with one risk-ranked morning queue and clear three-part briefs.",
    spend: "$68,000 / mo combined",
    duration: "6-week rollout",
    metrics: [
      { label: "Accounts", value: "12" },
      { label: "Triage Time", value: "−42%" },
      { label: "Drift Alerts", value: "Day 3" },
      { label: "Report Format", value: "3-part" },
    ],
  },
  {
    slug: "ecommerce-fatigue",
    client: "Bloom Skincare",
    sector: "D2C Ecommerce • Creative Fatigue & Dayparting",
    summary:
      "Spotting rising frequency and falling 3-second hook hold while cutting unproductive 1 AM–5 AM spend on a flagship Reels campaign.",
    spend: "$11,420 / 30d",
    duration: "30-day review",
    metrics: [
      { label: "Overnight Cut", value: "$318/mo" },
      { label: "Freq Flagged", value: "3.6x" },
      { label: "Hook Decay", value: "−27%" },
      { label: "Evening ROAS", value: "2.46x" },
    ],
  },
  {
    slug: "b2b-whatsapp-intent",
    client: "Kite Dental Group",
    sector: "Local Services • WhatsApp Lead Screening",
    summary:
      "Pairing Meta lead campaigns with automated WhatsApp screening so front-desk staff prioritized ready-to-book appointments first.",
    spend: "$6,900 / mo",
    duration: "45-day test",
    metrics: [
      { label: "First Reply", value: "24/7" },
      { label: "No-Fit Filtered", value: "38%" },
      { label: "Booked Visits", value: "+24%" },
      { label: "Manual Calls", value: "−31%" },
    ],
  },
]

export default function CaseStudiesPage() {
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
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1.5 shadow-sm mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
                  Diagnostic Walkthroughs
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                How structured monitoring{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  stops ad leaks
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Four detailed scenario walkthroughs showing starting baseline, spend, what Growcin flagged, and the exact fix applied. All figures are clearly labeled illustrative scenarios until approved customer datasets are published.
              </p>

              <a
                href="https://forms.gle/36tzEAi9VzfcBD9EA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
              >
                <span>Run Free Read-Only Audit</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
            </div>

            <AgencyQueueGraphic />
          </div>
        </div>
      </section>

      {/* WALKTHROUGHS */}
      <section className="py-16 pb-24 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Illustrative Scenarios
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Click any scenario for the full breakdown
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CASE_STUDIES.map((cs) => (
              <Link
                key={cs.slug}
                href={`/case-studies/${cs.slug}/`}
                className="group rounded-3xl bg-[#FAF8FD] border border-purple-100 p-7 sm:p-8 flex flex-col justify-between hover:border-purple-300 hover:shadow-lg hover:shadow-purple-500/10 transition-all"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-700">
                      {cs.sector}
                    </span>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-white border border-purple-100 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-500">
                      Illustrative
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 group-hover:text-[#A855F7] transition-colors mb-2">
                    {cs.client}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{cs.summary}</p>

                  <div className="flex flex-wrap gap-3 text-[11px] font-mono text-slate-500 mb-6">
                    <span>Spend: {cs.spend}</span>
                    <span>&middot;</span>
                    <span>{cs.duration}</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
                    {cs.metrics.map((m) => (
                      <div key={m.label} className="rounded-xl bg-white border border-purple-100/70 p-3 text-center">
                        <p className="text-sm sm:text-base font-extrabold font-mono text-purple-900">{m.value}</p>
                        <p className="text-[10px] text-slate-500 mt-0.5">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A855F7] group-hover:translate-x-1 transition-transform">
                  <span>Read full walkthrough</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
