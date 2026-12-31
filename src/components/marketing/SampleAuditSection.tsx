"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"

type AuditTabId = "windows" | "hours" | "confidence" | "audience" | "action"

interface AuditTab {
  id: AuditTabId
  step: string
  shortLabel: string
  icon: string
  eyebrow: string
  title: string
  accent: string
  summary: string
}

const AUDIT_TABS: AuditTab[] = [
  {
    id: "windows",
    step: "01",
    shortLabel: "Dayparting",
    icon: "schedule",
    eyebrow: "Spend vs Return",
    title: "Delivery chases clicks,",
    accent: "not peak buyer hours",
    summary:
      "Break a 30-day window into four time blocks and compare spend share against actual return. Midday absorbs 39.6% of total budget at 1.88x return, while evening delivers 2.46x return on less than a quarter of spend.",
  },
  {
    id: "hours",
    step: "02",
    shortLabel: "Off-Hours",
    icon: "bedtime",
    eyebrow: "Silent Waste",
    title: "Recover quiet hours",
    accent: "before raising spend",
    summary:
      "In this sample account, $318.40 flowed between 1 AM and 5 AM with zero qualified inquiries. Cutting unproductive overnight windows recovers real budget without adding a dollar or changing creative.",
  },
  {
    id: "confidence",
    step: "03",
    shortLabel: "Proof Check",
    icon: "fact_check",
    eyebrow: "Sample Size",
    title: "Check lead volume",
    accent: "before acting on rates",
    summary:
      "Percentages mislead on tiny samples. Across 68 recorded leads, overnight shows only 4 conversions while prime evening holds 29. One older feed segment clicked at 5.9% across $384 with zero leads—worth isolating, never scaling.",
  },
  {
    id: "audience",
    step: "04",
    shortLabel: "Fatigue & Reach",
    icon: "groups",
    eyebrow: "Beyond Timing",
    title: "Spot saturation and",
    accent: "overlap across ad sets",
    summary:
      "Timing is only the first lens. We run the same return check on reach depth, frequency climb, hook decay, and internal audience collision so you know which ad set needs fresh creative next.",
  },
  {
    id: "action",
    step: "05",
    shortLabel: "Next Move",
    icon: "route",
    eyebrow: "Disciplined Change",
    title: "Ship one clean edit,",
    accent: "then let learning settle",
    summary:
      "Reallocate $290 out of weak overnight and midday slots into proven evening hours using scheduled pacing on a single ad set. Pause further tweaks until delivery stabilizes and judge results on qualified leads.",
  },
]

const DAYPART_ROWS = [
  { label: "Overnight", range: "12 AM–6 AM", share: 11.2, roas: "1.28x", delta: "−0.66 vs avg", positive: false },
  { label: "Morning", range: "6 AM–12 PM", share: 24.8, roas: "1.79x", delta: "−0.15 vs avg", positive: false },
  { label: "Midday", range: "12 PM–6 PM", share: 39.6, roas: "1.88x", delta: "−0.06 vs avg", positive: false },
  { label: "Prime Evening", range: "6 PM–12 AM", share: 24.4, roas: "2.46x", delta: "+0.52 vs avg", positive: true },
]

const HOURLY_BARS = [
  { h: 0, pct: 38, zone: "normal" },
  { h: 1, pct: 62, zone: "waste" },
  { h: 2, pct: 56, zone: "waste" },
  { h: 3, pct: 69, zone: "waste" },
  { h: 4, pct: 51, zone: "waste" },
  { h: 5, pct: 26, zone: "normal" },
  { h: 6, pct: 22, zone: "normal" },
  { h: 7, pct: 30, zone: "normal" },
  { h: 8, pct: 36, zone: "normal" },
  { h: 9, pct: 44, zone: "normal" },
  { h: 10, pct: 48, zone: "normal" },
  { h: 11, pct: 42, zone: "normal" },
  { h: 12, pct: 54, zone: "normal" },
  { h: 13, pct: 58, zone: "normal" },
  { h: 14, pct: 52, zone: "normal" },
  { h: 15, pct: 47, zone: "normal" },
  { h: 16, pct: 49, zone: "normal" },
  { h: 17, pct: 61, zone: "normal" },
  { h: 18, pct: 74, zone: "peak" },
  { h: 19, pct: 88, zone: "peak" },
  { h: 20, pct: 95, zone: "peak" },
  { h: 21, pct: 84, zone: "peak" },
  { h: 22, pct: 68, zone: "peak" },
  { h: 23, pct: 42, zone: "normal" },
]

const CONFIDENCE_ROWS = [
  { window: "Overnight (12 AM–6 AM)", leads: 4, spend: "$1,279", badge: "Thin sample", tone: "amber" },
  { window: "Morning (6 AM–12 PM)", leads: 14, spend: "$2,832", badge: "Building signal", tone: "blue" },
  { window: "Midday (12 PM–6 PM)", leads: 21, spend: "$4,522", badge: "Reliable", tone: "purple" },
  { window: "Prime Evening (6 PM–12 AM)", leads: 29, spend: "$2,787", badge: "Strongest proof", tone: "emerald" },
]

const HEALTH_METRICS = [
  { label: "Addressable Reach Pool", value: "840K vs 4.2M ideal", pct: 34, color: "bg-amber-500", text: "text-amber-700" },
  { label: "Frequency Pressure (7D)", value: "3.6x (watch above 2.5x)", pct: 82, color: "bg-rose-500", text: "text-rose-700" },
  { label: "3-Second Hook Hold", value: "19.4% (goal > 27%)", pct: 52, color: "bg-amber-500", text: "text-amber-700" },
  { label: "First-Time Viewer Share", value: "48% (goal > 72%)", pct: 48, color: "bg-rose-500", text: "text-rose-700" },
]

export function SampleAuditSection() {
  const [activeId, setActiveId] = React.useState<AuditTabId>("windows")
  const activeTab = AUDIT_TABS.find((t) => t.id === activeId) ?? AUDIT_TABS[0]

  return (
    <section
      id="sample-audit"
      className="relative scroll-mt-24 overflow-hidden bg-[#FBF9FE] py-20 sm:py-24 lg:py-28 border-y border-purple-100/70"
    >
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-purple-200/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-indigo-200/25 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center mb-10 sm:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-200/70 bg-white px-3.5 py-1.5 shadow-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-purple-800">
              Interactive Sample Audit
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1]">
            Walk through a real{" "}
            <span className="font-serif-accent italic font-normal text-[#A855F7]">
              five-step diagnostic
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
            Every figure below comes from an illustrative 30-day lead-generation account ($11,420 spent, 68 recorded leads) to show exactly how Growcin ranks problems before you touch live budgets.
          </p>
        </div>

        {/* Step Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8 sm:mb-10">
          {AUDIT_TABS.map((tab) => {
            const isActive = tab.id === activeId
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer border",
                  isActive
                    ? "bg-[#A855F7] text-white border-[#A855F7] shadow-md shadow-purple-500/20"
                    : "bg-white text-slate-700 border-purple-100 hover:border-purple-300"
                )}
              >
                <span className={cn("font-mono text-[10px]", isActive ? "text-purple-100" : "text-[#A855F7]")}>
                  {tab.step}
                </span>
                <span>{tab.shortLabel}</span>
              </button>
            )
          })}
        </div>

        {/* Main Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-[2rem] border border-purple-100 bg-white/90 p-5 sm:p-8 lg:p-10 shadow-[0_20px_60px_-30px_rgba(124,58,237,0.18)] backdrop-blur-sm"
          >
            {/* Copy Column */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-[#A855F7] border border-purple-100">
                  <span className="material-symbols-outlined text-xl">{activeTab.icon}</span>
                </span>
                <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#A855F7]">
                  Step {activeTab.step} &middot; {activeTab.eyebrow}
                </p>
              </div>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 leading-[1.15]">
                {activeTab.title}{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  {activeTab.accent}
                </span>
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeTab.summary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-md shadow-purple-500/20 hover:opacity-95 transition-opacity"
                >
                  <span>Run this check on my account</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </a>
                <span className="text-[11px] font-medium text-slate-400">
                  Read-only &middot; Zero ad edits
                </span>
              </div>
            </div>

            {/* Visual Data Column */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-purple-100/80 bg-gradient-to-br from-purple-50/60 via-white to-slate-50/60 p-4 sm:p-6">
                {/* Panel Header */}
                <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3 mb-4">
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-slate-900">
                      {activeTab.id === "windows" && "Budget Share vs Return by Daypart"}
                      {activeTab.id === "hours" && "24-Hour Spend & Conversion Distribution"}
                      {activeTab.id === "confidence" && "Lead Volume Behind Each Metric"}
                      {activeTab.id === "audience" && "Audience & Creative Health Check"}
                      {activeTab.id === "action" && "Recommended Single-Ad-Set Rebalance"}
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                      Last 30 days &middot; $11,420 spend &middot; 68 leads
                    </p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-full border border-purple-200/80 bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-purple-700">
                    Illustrative Sample
                  </span>
                </div>

                {/* 01: DAYPARTING */}
                {activeTab.id === "windows" && (
                  <div className="rounded-2xl border border-purple-100/70 bg-white p-3 sm:p-4 space-y-2.5 sm:space-y-3">
                    <div className="grid grid-cols-[80px_1fr_72px] sm:grid-cols-[110px_1fr_104px] gap-2 pb-2 border-b border-slate-100 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <span>Block</span>
                      <span>Spend share</span>
                      <span className="text-right">ROAS</span>
                    </div>
                    {DAYPART_ROWS.map((row) => (
                      <div
                        key={row.label}
                        className={cn(
                          "grid grid-cols-[80px_1fr_72px] sm:grid-cols-[110px_1fr_104px] items-center gap-2 rounded-xl px-1.5 sm:px-2 py-2.5",
                          row.positive ? "bg-purple-50/70 border border-purple-200/70" : "hover:bg-slate-50"
                        )}
                      >
                        <div className="min-w-0">
                          <p className={cn("text-[11px] sm:text-xs font-bold truncate", row.positive ? "text-purple-950" : "text-slate-800")}>
                            {row.label}
                          </p>
                          <p className="text-[9px] sm:text-[10px] text-slate-400 tabular-nums whitespace-nowrap">{row.range}</p>
                        </div>
                        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                          <div className="h-2.5 sm:h-3 flex-1 min-w-[36px] max-w-[180px] rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className={cn("h-full rounded-full", row.positive ? "bg-[#7C3AED]" : "bg-[#C4B5FD]")}
                              style={{ width: `${row.share * 2.1}%` }}
                            />
                          </div>
                          <span className="text-[10px] sm:text-[11px] font-mono font-semibold text-slate-600 tabular-nums shrink-0">
                            {row.share}%
                          </span>
                        </div>
                        <div className="text-right shrink-0">
                          <p className={cn("text-[11px] sm:text-xs font-bold tabular-nums", row.positive ? "text-purple-900" : "text-slate-900")}>
                            {row.roas}
                          </p>
                          <p className={cn("text-[9px] sm:text-[10px] font-semibold whitespace-nowrap", row.positive ? "text-emerald-600" : "text-rose-500")}>
                            {row.delta}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* 02: OFF-HOURS */}
                {activeTab.id === "hours" && (
                  <div className="rounded-2xl border border-purple-100/70 bg-white p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 text-[11px]">
                      <div className="flex items-center gap-4 text-slate-600 font-medium">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-xs bg-rose-500" />
                          Low-intent (4 hrs)
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-xs bg-[#7C3AED]" />
                          Peak return
                        </span>
                      </div>
                      <span className="rounded-md bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                        0 leads in 1 AM–5 AM
                      </span>
                    </div>

                    <div className="py-6 flex items-end justify-between gap-[2px] sm:gap-1 h-44">
                      {HOURLY_BARS.map((bar) => (
                        <div key={bar.h} className="flex-1 h-full flex flex-col justify-end items-center gap-1">
                          <div
                            className={cn(
                              "w-full rounded-t-xs transition-all",
                              bar.zone === "waste"
                                ? "bg-rose-400"
                                : bar.zone === "peak"
                                ? "bg-[#7C3AED]"
                                : "bg-slate-200"
                            )}
                            style={{ height: `${bar.pct}%` }}
                          />
                          <span className="text-[9px] font-mono text-slate-400">
                            {bar.h % 4 === 0 ? `${bar.h}h` : ""}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl border border-rose-100 bg-rose-50/70 p-3 flex flex-wrap items-center justify-between gap-2 text-xs text-rose-900">
                      <span className="font-medium">
                        1 AM–5 AM drained <strong>$318.40</strong> with no qualified leads logged.
                      </span>
                      <span className="font-bold text-rose-700">Candidate pause window</span>
                    </div>
                  </div>
                )}

                {/* 03: CONFIDENCE */}
                {activeTab.id === "confidence" && (
                  <div className="rounded-2xl border border-purple-100/70 bg-white p-4 space-y-3">
                    {CONFIDENCE_ROWS.map((row) => (
                      <div
                        key={row.window}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-3.5 py-3"
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-800">{row.window}</p>
                          <p className="text-[11px] text-slate-500">
                            {row.leads} recorded leads &middot; {row.spend} spend
                          </p>
                        </div>
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[10px] font-bold",
                            row.tone === "amber" && "bg-amber-100 text-amber-800",
                            row.tone === "blue" && "bg-blue-100 text-blue-800",
                            row.tone === "purple" && "bg-purple-100 text-purple-800",
                            row.tone === "emerald" && "bg-emerald-100 text-emerald-800"
                          )}
                        >
                          {row.badge} (n={row.leads})
                        </span>
                      </div>
                    ))}
                    <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 p-3 text-xs text-amber-950 leading-relaxed">
                      <strong>Watch-out flagged:</strong> Ages 55–64 on Feed delivered a 5.9% click rate across $384 spent with <strong>0 conversions</strong> — treated as a test hypothesis, not a scaling winner.
                    </div>
                  </div>
                )}

                {/* 04: AUDIENCE & CREATIVE */}
                {activeTab.id === "audience" && (
                  <div className="rounded-2xl border border-purple-100/70 bg-white p-4 space-y-4">
                    {HEALTH_METRICS.map((m) => (
                      <div key={m.label}>
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="font-semibold text-slate-700">{m.label}</span>
                          <span className={cn("font-mono font-bold", m.text)}>{m.value}</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                          <div className={cn("h-full rounded-full", m.color)} style={{ width: `${m.pct}%` }} />
                        </div>
                      </div>
                    ))}
                    <div className="rounded-xl border border-purple-100 bg-purple-50/70 p-3 text-xs text-purple-950 leading-relaxed">
                      <strong>Overlap detected:</strong> 26% auction overlap between Broad Prospecting and Warm Video Viewers. Exclude 30-day video engagers from prospecting before raising budget.
                    </div>
                  </div>
                )}

                {/* 05: NEXT MOVE */}
                {activeTab.id === "action" && (
                  <div className="rounded-2xl border border-purple-100/70 bg-white p-4 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-900">
                        Single-Edit Budget Shift &middot; Ad Set #2
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                        $0 Extra Budget
                      </span>
                    </div>

                    <div className="space-y-3 rounded-xl border border-purple-100 bg-purple-50/50 p-4">
                      <div>
                        <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                          <span>Reduce: 1 AM–5 AM &amp; low-ROAS midday</span>
                          <span className="font-mono text-rose-600">−$290 / day</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div className="h-full w-[38%] rounded-full bg-rose-400" />
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                          <span>Reassign: 6 PM–11 PM scheduled window</span>
                          <span className="font-mono text-emerald-600">+$290 / day</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div className="h-full w-[78%] rounded-full bg-emerald-500" />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Redirected Monthly
                        </p>
                        <p className="text-base sm:text-lg font-bold text-purple-800 font-mono">
                          $1,180–$1,520
                        </p>
                      </div>
                      <div className="rounded-xl bg-slate-50 p-3">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          Review Rule
                        </p>
                        <p className="text-base sm:text-lg font-bold text-slate-900">
                          After learning exits
                        </p>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Growcin recommends the edit with context; your team applies it in Meta Ads Manager (or enables opt-in CPA guardrails on Starter/Agency plans).
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom disclaimer */}
        <p className="mt-6 text-center text-[11px] text-slate-400">
          Sample figures are illustrative defaults built to demonstrate diagnostic logic, not promised customer outcomes.
        </p>
      </div>
    </section>
  )
}
