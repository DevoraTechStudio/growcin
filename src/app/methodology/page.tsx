"use client"

import * as React from "react"
import Link from "next/link"
import {
  StackedSignalLayers,
  ReactiveVsStructuredVisual,
  DetectionSpineTimeline,
} from "@/components/marketing/VisualIllustrations"

const SPINE_STEPS = [
  {
    icon: "visibility",
    title: "Monitor",
    desc: "Pull hourly spend, delivery pacing, frequency, CTR, hook hold, and recorded conversions read-only across every connected campaign.",
  },
  {
    icon: "rule",
    title: "Verify",
    desc: "Compare rolling 7-day movement against 28-day baselines, confirm multi-day persistence, and enforce minimum lead-volume floors.",
  },
  {
    icon: "bolt",
    title: "Brief & Act",
    desc: "Deliver one clear three-part brief—what changed, why it moved, and the single next edit—or pause via opt-in CPA guardrails.",
  },
]

const DEFINITIONS = [
  {
    term: "CPA Drift",
    definition:
      "A steady upward climb in cost per lead or acquisition across consecutive days while spend stays roughly flat—easy to miss inside weekly averages.",
  },
  {
    term: "Creative Fatigue",
    definition:
      "Performance decay caused by overexposure, identified by pairing rising frequency with falling CTR and weaker 3-second video hold together.",
  },
  {
    term: "Off-Hour Waste",
    definition:
      "Recurring spend allocated to low-intent windows (commonly late overnight) that deliver clicks without qualified leads or sales follow-through.",
  },
  {
    term: "Sample-Size Floor",
    definition:
      "The minimum conversion count required before treating a rate change as real evidence rather than normal random fluctuation.",
  },
  {
    term: "Audience Overlap",
    definition:
      "Internal competition where two active ad sets reach many of the same people—inflating CPMs and splitting conversion signals.",
  },
  {
    term: "Restraint Window",
    definition:
      "The deliberate pause after making an edit so Meta's delivery algorithm can settle instead of constantly resetting learning.",
  },
]

const ALERT_CONDITIONS = [
  {
    step: "01",
    title: "Baseline divergence",
    desc: "Short-term performance (e.g. rolling 7-day CPL) must move materially past the longer 28-day baseline—not just fluctuate for one afternoon.",
  },
  {
    step: "02",
    title: "Consecutive confirmation",
    desc: "Deterioration persists over multiple consecutive cycles so single-day auction spikes do not flood your team with false alarms.",
  },
  {
    step: "03",
    title: "Minimum spend & volume",
    desc: "Enough spend and recorded conversions exist behind the metric to separate genuine risk from tiny-sample noise.",
  },
  {
    step: "04",
    title: "Supporting driver attached",
    desc: "Growcin checks frequency, click decay, hook hold, overlap, and timing together so every alert explains a likely cause.",
  },
]

const METHODOLOGY_FAQS = [
  {
    question: "Are the alert thresholds fixed for every business?",
    answer:
      "No. Default ranges—like comparing 7-day vs 28-day CPL or watching frequency past 2.5x–3.0x—are illustrative starting baselines. High-ticket B2B accounts and fast-moving D2C catalogs tune thresholds differently.",
  },
  {
    question: "Why doesn't Growcin alert immediately after one expensive hour?",
    answer:
      "Auction costs naturally oscillate throughout every day. Reacting to a single expensive afternoon causes premature pauses that reset learning and often raise overall acquisition cost.",
  },
  {
    question: "What happens when a segment has high CTR but zero conversions?",
    answer:
      "It is flagged as a low-confidence hypothesis rather than a winner. Clicks alone can come from accidental taps or curious non-buyers, so Growcin advises isolating and testing before scaling budget.",
  },
  {
    question: "Does Growcin ever claim a single metric proves creative fatigue?",
    answer:
      "Never. High frequency by itself can still be profitable in warm retargeting. Fatigue is flagged only when rising exposure aligns with deteriorating engagement or higher cost per result.",
  },
  {
    question: "How does downstream lead qualification improve decisions?",
    answer:
      "When agencies enable WhatsApp or IG qualification, teams see which ad sets generate sales-ready conversations versus low-intent clicks—preventing optimization purely on cheap form fills.",
  },
]

export default function MethodologyPage() {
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
                  Diagnostic Methodology
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                How Growcin detects{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  drift, fatigue &amp; waste
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                The definitions, rolling-window rules, and restraint principles behind every alert—designed to reduce noise and avoid unnecessary learning-phase resets.
              </p>

              <a
                href="https://forms.gle/36tzEAi9VzfcBD9EA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
              >
                <span>Test On Your Account Free</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
            </div>

            <div className="flex justify-center">
              <StackedSignalLayers />
            </div>
          </div>
        </div>
      </section>

      {/* DEFINITIONS */}
      <section className="py-16 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="max-w-2xl mb-12">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Shared Vocabulary
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Key diagnostic definitions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEFINITIONS.map((d) => (
              <div key={d.term} className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-7">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{d.term}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{d.definition}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY DAILY REACTION FAILS */}
      <section className="py-20 bg-[#FAF8FD] border-y border-purple-100/60">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
                Why Restraint Matters
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-5">
                Why reacting to daily numbers wastes budget
              </h2>
              <p className="text-slate-600 text-base leading-relaxed mb-4">
                When CPL jumps on Tuesday, turning an ad set off on Wednesday and restarting it Friday destroys momentum. Frequent manual edits keep campaigns locked inside unstable learning delivery where auctions cost more.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                Growcin focuses on structural evidence first—daypart waste, multi-day drift, fatigue alignment, and overlap—so teams make fewer, calmer, higher-conviction changes.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-purple-100 shadow-xs space-y-4">
              <h3 className="text-lg font-bold text-rose-900 flex items-center gap-2">
                <span className="material-symbols-outlined text-rose-500">warning</span>
                Common reactive mistakes
              </h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                  <span>Swapping budgets mid-day after two quiet hours with tiny sample volume.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                  <span>Blaming creative design before checking overnight delivery and landing-page breaks.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                  <span>Editing five variables at once so nobody can tell what improved or hurt performance.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Visual: Reactive Noise vs Structured Monitoring */}
          <ReactiveVsStructuredVisual className="mt-14" />
        </div>
      </section>

      {/* WHAT MUST BE TRUE BEFORE AN ALERT FIRES */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Alert Gatekeeping
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              Four conditions checked before Growcin surfaces an alert
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Passing all four checks reduces false positives and ensures your buyer only reviews issues backed by context.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {ALERT_CONDITIONS.map((c) => (
              <div key={c.step} className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-6">
                <span className="font-mono text-xs font-bold text-[#A855F7] bg-purple-100/70 px-2.5 py-1 rounded-full inline-block mb-4">
                  CHECK {c.step}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{c.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>

          {/* Alternating Vertical Glowing Spine */}
          <div className="mb-16">
            <div className="text-center mb-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
                Signal Flow
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                From raw signal to calm decision
              </h3>
            </div>
            <DetectionSpineTimeline steps={SPINE_STEPS} />
          </div>

          {/* WORKED EXAMPLE */}
          <div className="rounded-3xl border border-purple-200/70 bg-gradient-to-br from-purple-50/70 via-white to-slate-50/60 p-7 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A855F7] block mb-1">
                  Worked Calculation
                </span>
                <h3 className="text-2xl font-bold text-slate-900">
                  Rolling 7-day vs 28-day drift example
                </h3>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-white border border-purple-200 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-purple-700">
                Illustrative Default
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="rounded-2xl bg-white border border-purple-100 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">28-Day Baseline CPL</p>
                <p className="text-2xl font-extrabold font-mono text-slate-900 mt-1">$15.20</p>
                <p className="text-xs text-slate-500 mt-1">Established historical cost</p>
              </div>
              <div className="rounded-2xl bg-white border border-purple-100 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Recent 7-Day CPL</p>
                <p className="text-2xl font-extrabold font-mono text-rose-600 mt-1">$18.90</p>
                <p className="text-xs text-rose-600 font-semibold mt-1">+24.3% above baseline</p>
              </div>
              <div className="rounded-2xl bg-white border border-purple-100 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Sample &amp; Persistence</p>
                <p className="text-2xl font-extrabold font-mono text-purple-800 mt-1">48 leads</p>
                <p className="text-xs text-slate-500 mt-1">4 consecutive elevated days</p>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              Because the upward shift clears both the rolling divergence check and sample-size floor across four straight days, Growcin issues a ranked brief attaching frequency trend, hook hold decay, and daypart comparison. These exact numbers are illustrative defaults—not rigid rules for every vertical.
            </p>
          </div>
        </div>
      </section>

      {/* RESTRAINT BANNER */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto max-w-4xl px-6 text-center">
          <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block mb-3">
            Operating Rule
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-5">
            One measured edit beats ten panicked tweaks.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Growcin prioritizes clarity and restraint: diagnose first, fix the largest spend leak cleanly, then let the delivery algorithm stabilize before measuring the next move.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/#sample-audit"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#A855F7] text-white font-semibold text-sm hover:bg-purple-600 transition-colors"
            >
              <span>Walk Through Sample Audit</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
            <Link
              href="/security/"
              className="inline-flex items-center px-7 py-3.5 rounded-full border border-white/25 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              Read Security Model
            </Link>
          </div>
        </div>
      </section>

      {/* METHODOLOGY FAQS */}
      <section className="py-20 bg-[#FAF8FD] border-t border-purple-100/60">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="text-center mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Methodology FAQs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Questions about our detection logic
            </h2>
          </div>

          <div className="space-y-4">
            {METHODOLOGY_FAQS.map((faq) => (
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
