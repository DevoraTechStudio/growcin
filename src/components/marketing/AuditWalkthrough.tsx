"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const DAYPART_ROWS = [
  { label: "Overnight", range: "12 AM–6 AM", share: 11.2, roas: "1.28x", delta: "−0.66 vs avg", strong: false },
  { label: "Morning", range: "6 AM–12 PM", share: 24.8, roas: "1.79x", delta: "−0.15 vs avg", strong: false },
  { label: "Midday", range: "12 PM–6 PM", share: 39.6, roas: "1.88x", delta: "−0.06 vs avg", strong: false },
  { label: "Prime Evening", range: "6 PM–12 AM", share: 24.4, roas: "2.46x", delta: "+0.52 vs avg", strong: true },
]

const HOURLY_PROFILE = [
  38, 62, 56, 69, 51, 26,
  22, 30, 36, 44, 48, 42,
  54, 58, 52, 47, 49, 61,
  74, 88, 95, 84, 68, 42,
]

const CONFIDENCE_ROWS = [
  { window: "Overnight (12 AM–6 AM)", detail: "4 recorded leads · $1,279 spend", badge: "Thin sample (n=4)", tone: "amber" },
  { window: "Morning (6 AM–12 PM)", detail: "14 recorded leads · $2,832 spend", badge: "Building signal (n=14)", tone: "blue" },
  { window: "Midday (12 PM–6 PM)", detail: "21 recorded leads · $4,522 spend", badge: "Reliable (n=21)", tone: "purple" },
  { window: "Prime Evening (6 PM–12 AM)", detail: "29 recorded leads · $2,787 spend", badge: "Strongest proof (n=29)", tone: "emerald" },
]

const AUDIENCE_METRICS = [
  { label: "Frequency Pressure (7D)", value: "3.6x (watch > 2.5x)", pct: 82, bar: "bg-rose-500", text: "text-rose-600" },
  { label: "3-Second Hook Hold", value: "19.4% (goal > 27%)", pct: 52, bar: "bg-amber-500", text: "text-amber-600" },
  { label: "ThruPlay Retention", value: "9.8% (goal > 15%)", pct: 44, bar: "bg-amber-500", text: "text-amber-600" },
  { label: "First-Time Viewer Share", value: "48% (goal > 72%)", pct: 48, bar: "bg-rose-500", text: "text-rose-600" },
]

export function AuditWalkthrough() {
  return (
    <section id="audit-walkthrough" className="relative scroll-mt-24 bg-[#FBF9FE] lg:scroll-mt-28">
      <div className="relative overflow-hidden py-16 sm:py-24">
        <div className="pointer-events-none absolute left-0 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-200/30 blur-3xl" />
        <div className="pointer-events-none absolute bottom-1/4 right-0 h-96 w-96 translate-x-1/3 rounded-full bg-indigo-200/30 blur-3xl" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-purple-200/70 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-purple-700 mb-4">
              Illustrative 30-Day Audit Walkthrough
            </span>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every visual below uses an illustrative sample account ($11,420 spend, 68 recorded leads) to demonstrate how Growcin structures diagnostic findings.
            </p>
          </div>

          <div className="space-y-16 sm:space-y-24">
            {/* STEP 1: Spend vs Return */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="space-y-5 lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A855F7]">
                  01 &middot; Daypart Efficiency
                </p>
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                  Delivery chases clicks,{" "}
                  <span className="font-serif-accent font-normal italic text-[#A855F7]">
                    not peak buyer hours
                  </span>
                </h2>
                <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                  Group the past 30 days into four time blocks and compare spend share beside return. Midday absorbs 39.6% of total spend at 1.88x ROAS, while evening converts at 2.46x on 24.4%. Your money isn&apos;t broken—it&apos;s simply clustered where competition is loudest.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-purple-100/70 bg-gradient-to-br from-purple-50/60 via-white to-purple-50/40 p-5 sm:p-6 shadow-[0_10px_40px_rgba(168,85,247,0.06)]">
                  <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3 mb-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-xs text-[#A855F7]">
                        <span className="material-symbols-outlined text-lg">schedule</span>
                      </span>
                      <div>
                        <p className="text-[13px] font-bold text-slate-900">Spend Share by Daypart</p>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                          Last 30 days &middot; Avg ROAS 1.94x
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-purple-700 border border-purple-100">
                      Illustrative Sample
                    </span>
                  </div>

                  <div className="rounded-2xl border border-purple-50 bg-white p-3 sm:p-4 space-y-2.5 shadow-xs">
                    <div className="grid grid-cols-[80px_1fr_72px] sm:grid-cols-[110px_1fr_104px] gap-2 px-1.5 sm:px-2 pb-2 border-b border-slate-100 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      <span>Block</span>
                      <span>Budget share</span>
                      <span className="text-right">ROAS</span>
                    </div>
                    {DAYPART_ROWS.map((row) => (
                      <div
                        key={row.label}
                        className={cn(
                          "grid grid-cols-[80px_1fr_72px] sm:grid-cols-[110px_1fr_104px] items-center gap-2 rounded-xl px-1.5 sm:px-2 py-2.5",
                          row.strong ? "bg-purple-50/70 border border-purple-200/60" : "hover:bg-slate-50"
                        )}
                      >
                        <div className="min-w-0">
                          <p className={cn("text-[11px] sm:text-xs font-bold truncate", row.strong ? "text-purple-900" : "text-slate-700")}>
                            {row.label}
                          </p>
                          <p className="text-[9px] sm:text-[10px] tabular-nums text-slate-400 whitespace-nowrap">{row.range}</p>
                        </div>
                        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                          <div className="h-2.5 sm:h-3 flex-1 min-w-[36px] max-w-[180px] rounded-full bg-slate-100 overflow-hidden">
                            <div
                              className={cn("h-full rounded-full", row.strong ? "bg-[#7C3AED]" : "bg-[#C4B5FD]")}
                              style={{ width: `${row.share * 2.1}%` }}
                            />
                          </div>
                          <span className="text-[10px] sm:text-[11px] font-mono font-semibold text-slate-500 shrink-0">{row.share}%</span>
                        </div>
                        <div className="text-right border-l border-slate-100 pl-2 shrink-0">
                          <p className={cn("text-[11px] sm:text-xs font-bold tabular-nums", row.strong ? "text-purple-900" : "text-slate-900")}>
                            {row.roas}
                          </p>
                          <p className={cn("text-[9px] sm:text-[10px] font-semibold whitespace-nowrap", row.strong ? "text-emerald-600" : "text-rose-500")}>
                            {row.delta}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span>$11,420 spend &middot; 68 recorded leads</span>
                      <span className="font-semibold text-purple-700">Strongest: Prime Evening</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 2: Quiet Hours */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="space-y-5 lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A855F7]">
                  02 &middot; Low-Intent Hours
                </p>
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                  Trim quiet hours{" "}
                  <span className="font-serif-accent font-normal italic text-[#A855F7]">
                    before adding budget
                  </span>
                </h2>
                <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                  In this sample window, $318.40 ran between 1 AM and 5 AM with zero qualified leads recorded. Reclaiming unproductive overnight delivery is the fastest efficiency win available—without touching your creative or increasing ad spend.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-purple-100/70 bg-gradient-to-br from-purple-50/60 via-white to-purple-50/40 p-5 sm:p-6 shadow-[0_10px_40px_rgba(168,85,247,0.06)]">
                  <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3 mb-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-xs text-[#A855F7]">
                        <span className="material-symbols-outlined text-lg">bedtime</span>
                      </span>
                      <div>
                        <p className="text-[13px] font-bold text-slate-900">Hourly Spend Distribution</p>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                          24-hour delivery curve &middot; Sample
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-purple-700 border border-purple-100">
                      Illustrative Sample
                    </span>
                  </div>

                  <div className="rounded-2xl border border-purple-50 bg-white p-4 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium text-slate-500 pb-3 border-b border-slate-100">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-xs bg-rose-400" />
                          Low-intent (4 hrs &middot; $318.40)
                        </span>
                        <span className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-xs bg-[#7C3AED]" />
                          Peak hours
                        </span>
                      </div>
                      <span className="text-rose-700 font-semibold bg-rose-50 px-2 py-0.5 rounded-md text-[10px]">
                        0 Leads Logged
                      </span>
                    </div>

                    <div className="py-6 flex items-end justify-between gap-[2px] sm:gap-1 h-44">
                      {HOURLY_PROFILE.map((height, h) => {
                        const isWaste = h >= 1 && h <= 4
                        const isPeak = h >= 18 && h <= 22
                        return (
                          <div key={h} className="flex-1 h-full flex flex-col justify-end items-center gap-1">
                            <div
                              className={cn(
                                "w-full rounded-t-xs",
                                isWaste ? "bg-rose-400" : isPeak ? "bg-[#7C3AED]" : "bg-slate-200"
                              )}
                              style={{ height: `${height}%` }}
                            />
                            <span className="text-[9px] font-mono text-slate-400">
                              {h % 4 === 0 ? `${h}h` : ""}
                            </span>
                          </div>
                        )
                      })}
                    </div>

                    <div className="p-3 bg-rose-50/70 border border-rose-100 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs text-rose-900">
                      <span className="font-medium">
                        1 AM–5 AM spent <strong>$318.40</strong> with no qualified leads.
                      </span>
                      <span className="font-bold text-rose-700">Suggested cut window</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 3: Sample Size */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="space-y-5 lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A855F7]">
                  03 &middot; Conversion Volume
                </p>
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                  Check lead count{" "}
                  <span className="font-serif-accent font-normal italic text-[#A855F7]">
                    before trusting rates
                  </span>
                </h2>
                <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                  Out of 68 recorded leads, overnight carries only 4 while prime evening delivers 29. One older feed cohort clicked at 5.9% on $384 spent with zero recorded conversions—a clear reminder to isolate click-heavy segments before funding them.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-purple-100/70 bg-gradient-to-br from-purple-50/60 via-white to-purple-50/40 p-5 sm:p-6 shadow-[0_10px_40px_rgba(168,85,247,0.06)]">
                  <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3 mb-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-xs text-[#A855F7]">
                        <span className="material-symbols-outlined text-lg">fact_check</span>
                      </span>
                      <div>
                        <p className="text-[13px] font-bold text-slate-900">Evidence Behind Every Split</p>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                          Conversion count vs click rate
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-purple-700 border border-purple-100">
                      Illustrative Sample
                    </span>
                  </div>

                  <div className="rounded-2xl border border-purple-50 bg-white p-4 space-y-3 shadow-xs">
                    {CONFIDENCE_ROWS.map((row) => (
                      <div key={row.window} className="p-3 bg-slate-50 rounded-xl flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-xs font-bold text-slate-800">{row.window}</span>
                          <p className="text-[10px] text-slate-500">{row.detail}</p>
                        </div>
                        <span
                          className={cn(
                            "px-2.5 py-1 rounded-full text-[10px] font-bold",
                            row.tone === "amber" && "bg-amber-100 text-amber-800",
                            row.tone === "blue" && "bg-blue-100 text-blue-800",
                            row.tone === "purple" && "bg-purple-100 text-purple-800",
                            row.tone === "emerald" && "bg-emerald-100 text-emerald-800"
                          )}
                        >
                          {row.badge}
                        </span>
                      </div>
                    ))}
                    <div className="p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl text-xs text-amber-950">
                      <strong>Watch-out:</strong> Ages 55–64 on Feed produced a 5.9% CTR on $384 spend with 0 leads—flagged as a hypothesis to isolate, not scale.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 4: Audience & Creative */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="space-y-5 lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A855F7]">
                  04 &middot; Reach &amp; Fatigue
                </p>
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                  Look beyond timing to{" "}
                  <span className="font-serif-accent font-normal italic text-[#A855F7]">
                    audience &amp; creative
                  </span>
                </h2>
                <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                  The same efficiency lens checks who sees your ads and how often. This sample reaches 840K people against a 4.2M recommended pool—creating rising frequency, falling hook hold, and 26% overlap with warm retargeting.
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-purple-100/70 bg-gradient-to-br from-purple-50/60 via-white to-purple-50/40 p-5 sm:p-6 shadow-[0_10px_40px_rgba(168,85,247,0.06)]">
                  <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3 mb-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-xs text-[#A855F7]">
                        <span className="material-symbols-outlined text-lg">groups</span>
                      </span>
                      <div>
                        <p className="text-[13px] font-bold text-slate-900">Audience &amp; Creative Health</p>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                          Pool: 840K vs 4.2M target
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-purple-700 border border-purple-100">
                      Illustrative Sample
                    </span>
                  </div>

                  <div className="rounded-2xl border border-purple-50 bg-white p-4 space-y-4 shadow-xs">
                    {AUDIENCE_METRICS.map((m) => (
                      <div key={m.label}>
                        <div className="flex justify-between text-xs font-medium mb-1">
                          <span className="text-slate-700 font-semibold">{m.label}</span>
                          <span className={cn("font-mono font-bold", m.text)}>{m.value}</span>
                        </div>
                        <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className={cn("h-full rounded-full", m.bar)} style={{ width: `${m.pct}%` }} />
                        </div>
                      </div>
                    ))}
                    <div className="p-3 bg-purple-50 border border-purple-100 rounded-xl text-xs text-purple-950 font-medium">
                      26% overlap detected with Warm Video Viewers. Exclude 30-day video engagers from prospecting before scaling spend.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 5: Single Edit */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="space-y-5 lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#A855F7]">
                  05 &middot; Disciplined Execution
                </p>
                <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                  Ship one measured edit,{" "}
                  <span className="font-serif-accent font-normal italic text-[#A855F7]">
                    then let it settle
                  </span>
                </h2>
                <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                  Instead of churning ten settings at once, shift $290/day from weak overnight and midday slots into scheduled 6 PM–11 PM pacing on one ad set. Wait until learning stabilizes, then review qualified lead volume.
                </p>
                <div className="pt-2">
                  <a
                    href="https://forms.gle/36tzEAi9VzfcBD9EA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-base font-semibold text-purple-600 transition-colors hover:text-purple-700"
                  >
                    <span>Get your free read-only audit</span>
                    <span className="material-symbols-outlined text-[20px] transition-transform group-hover:translate-x-1">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-purple-100/70 bg-gradient-to-br from-purple-50/60 via-white to-purple-50/40 p-5 sm:p-6 shadow-[0_10px_40px_rgba(168,85,247,0.06)]">
                  <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3 mb-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-xs text-[#A855F7]">
                        <span className="material-symbols-outlined text-lg">route</span>
                      </span>
                      <div>
                        <p className="text-[13px] font-bold text-slate-900">Recommended Rebalance</p>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400">
                          Human-approved &middot; One ad set
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-purple-700 border border-purple-100">
                      Illustrative Sample
                    </span>
                  </div>

                  <div className="rounded-2xl border border-purple-50 bg-white p-4 space-y-4 shadow-xs">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-900">Allocation Shift &middot; Ad Set #2</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        $0 Extra Spend
                      </span>
                    </div>

                    <div className="p-4 bg-purple-50/60 rounded-xl border border-purple-100 space-y-3">
                      <div>
                        <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                          <span>Trim: 1 AM–5 AM &amp; low-ROAS midday</span>
                          <span className="text-rose-600 font-mono">−$290 / day</span>
                        </div>
                        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full bg-rose-400 rounded-full w-[38%]" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                          <span>Focus: 6 PM–11 PM buyer window</span>
                          <span className="text-emerald-600 font-mono">+$290 / day</span>
                        </div>
                        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full w-[78%]" />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-center">
                      <div className="p-3 bg-slate-50 rounded-xl">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">Redirected Monthly</span>
                        <p className="text-base font-bold text-purple-700 font-mono">$1,180–$1,520</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">Review Timing</span>
                        <p className="text-base font-bold text-slate-900">Post-learning exit</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
