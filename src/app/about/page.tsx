"use client"

import * as React from "react"
import Link from "next/link"
import { LayeredGlassBadge } from "@/components/marketing/VisualIllustrations"

const TIMELINE = [
  {
    era: "Phase 01 / Manual Checks",
    title: "Daily Spreadsheet Firefighting",
    desc: "Performance teams pulled CSVs across accounts, checked metrics reactively after client messages, and still missed overnight waste and creeping CPL.",
  },
  {
    era: "Phase 02 / Structured Diagnostics",
    title: "Repeatable Monitoring Rules",
    desc: "We standardized the exact checks good media buyers run—daypart return splits, rolling 7d vs 28d drift, creative decay alignment, and overlap review.",
  },
  {
    era: "Phase 03 / Growcin Platform",
    title: "Continuous Read-Only Surveillance",
    desc: "Growcin turns those checks into a calm daily monitoring layer, paired with opt-in CPA guardrails and optional WhatsApp/IG lead qualification for agencies.",
  },
]

const PRINCIPLES = [
  {
    title: "Evidence Over Hype",
    desc: "Every warning references the underlying metric shift, timeframe, and conversion count rather than vague black-box scores.",
    icon: "balance",
  },
  {
    title: "Read-Only First",
    desc: "Trust starts with minimal permissions. Our audit and Entry tier only read data so teams evaluate findings with zero risk to live campaigns.",
    icon: "visibility",
  },
  {
    title: "Fix Leaks Before Scaling",
    desc: "Pausing dead overnight spend and tired creatives usually unlocks faster gains than pouring fresh budget into an unmonitored funnel.",
    icon: "shield",
  },
]

export default function AboutPage() {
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
                  About Growcin
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                Built to replace{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  ad-account guesswork
                </span>{" "}
                with calm systems
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Growcin builds continuous Meta Ads monitoring and optional lead qualification tooling for performance agencies, growing D2C brands, and local service businesses.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
                >
                  Get Free Read-Only Audit
                </a>
                <Link
                  href="/about/facts/"
                  className="px-6 py-4 rounded-full border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                >
                  View Fact Sheet
                </Link>
              </div>
            </div>

            <div className="flex justify-center">
              <LayeredGlassBadge icon="layers" accent="purple" label="Growcin" />
            </div>
          </div>
        </div>
      </section>

      {/* WHAT GROWCIN DOES */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
                Why We Built This
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-5">
                What Growcin does every day
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-5">
                Managing multiple Meta ad accounts manually does not scale. Tabs multiply, weekend spikes slip through, and client updates turn reactive.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                Growcin watches the unglamorous performance signals continuously—CPA drift, creative fatigue, off-hour waste, and overlap—so teams know exactly which account needs attention first and why.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100 space-y-4 text-sm">
              <div className="flex items-center justify-between border-b border-purple-100/70 pb-3">
                <span className="font-semibold text-slate-500">Product Focus</span>
                <span className="font-bold text-slate-900">Meta Ads Monitoring &amp; Qualification</span>
              </div>
              <div className="flex items-center justify-between border-b border-purple-100/70 pb-3">
                <span className="font-semibold text-slate-500">Default Access</span>
                <span className="font-bold text-emerald-700">Read-Only Diagnostics</span>
              </div>
              <div className="flex items-center justify-between border-b border-purple-100/70 pb-3">
                <span className="font-semibold text-slate-500">Starting Price</span>
                <span className="font-bold font-mono text-purple-800">$89 / month (USD)</span>
              </div>
              <div className="flex items-center justify-between border-b border-purple-100/70 pb-3">
                <span className="font-semibold text-slate-500">Primary Region</span>
                <span className="font-bold text-slate-900">Gujarat, India &amp; Global</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-500">Support Contact</span>
                <a href="mailto:support@growcin.com" className="font-bold text-[#A855F7] hover:underline">
                  support@growcin.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="py-20 bg-[#FAF8FD] border-t border-purple-100/60">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Product Evolution
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              From manual reviews to structured monitoring
            </h2>
          </div>

          <div className="space-y-6">
            {TIMELINE.map((item) => (
              <div key={item.era} className="p-8 rounded-3xl bg-white border border-purple-100/70 shadow-xs">
                <span className="text-xs font-mono text-purple-700 font-bold uppercase tracking-wider block mb-1">
                  {item.era}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Operating Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Rules that shape our product
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100/70">
                <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4">{p.icon}</span>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/about/facts/"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#A855F7] hover:text-purple-800"
            >
              <span>Read the full Growcin Fact Sheet (pricing, permissions, channels)</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
