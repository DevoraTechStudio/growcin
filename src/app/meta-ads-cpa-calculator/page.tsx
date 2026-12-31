"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

function pctDelta(before: number, after: number) {
  if (!before) return 0
  return ((after - before) / before) * 100
}

export default function MetaAdsCpaCalculatorPage() {
  const [spendA, setSpendA] = React.useState(2000)
  const [impA, setImpA] = React.useState(125000)
  const [clicksA, setClicksA] = React.useState(2250)
  const [leadsA, setLeadsA] = React.useState(125)

  const [spendB, setSpendB] = React.useState(2100)
  const [impB, setImpB] = React.useState(118000)
  const [clicksB, setClicksB] = React.useState(1650)
  const [leadsB, setLeadsB] = React.useState(95)

  const calc = (spend: number, imp: number, clicks: number, leads: number) => ({
    cpm: imp > 0 ? (spend / imp) * 1000 : 0,
    ctr: imp > 0 ? (clicks / imp) * 100 : 0,
    cvr: clicks > 0 ? (leads / clicks) * 100 : 0,
    cpa: leads > 0 ? spend / leads : 0,
  })

  const a = calc(spendA, impA, clicksA, leadsA)
  const b = calc(spendB, impB, clicksB, leadsB)

  const deltas = [
    { label: "CPM (Auction Cost)", before: `$${a.cpm.toFixed(2)}`, after: `$${b.cpm.toFixed(2)}`, change: pctDelta(a.cpm, b.cpm), badIfUp: true, hint: "Higher CPM signals auction pressure or overlap." },
    { label: "CTR (Click Rate)", before: `${a.ctr.toFixed(2)}%`, after: `${b.ctr.toFixed(2)}%`, change: pctDelta(a.ctr, b.ctr), badIfUp: false, hint: "Falling CTR points toward creative fatigue." },
    { label: "CVR (Click → Lead)", before: `${a.cvr.toFixed(2)}%`, after: `${b.cvr.toFixed(2)}%`, change: pctDelta(a.cvr, b.cvr), badIfUp: false, hint: "Lower CVR points to landing page, form, or offer friction." },
    { label: "CPA / CPL", before: `$${a.cpa.toFixed(2)}`, after: `$${b.cpa.toFixed(2)}`, change: pctDelta(a.cpa, b.cpa), badIfUp: true, hint: "Combined outcome of CPM, CTR, and CVR." },
  ]

  const primaryDriver = (() => {
    const score = [
      { name: "CPM (auction cost or audience overlap)", mag: pctDelta(a.cpm, b.cpm) },
      { name: "CTR (creative fatigue or weaker hook)", mag: -pctDelta(a.ctr, b.ctr) },
      { name: "CVR (landing page, offer, or form drop)", mag: -pctDelta(a.cvr, b.cvr) },
    ].sort((x, y) => y.mag - x.mag)[0]
    return score.mag > 0 ? score.name : "No worsening factor detected"
  })()

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* HERO */}
      <section className="relative overflow-hidden pt-36 pb-12 lg:pt-44 lg:pb-14 bg-[linear-gradient(180deg,#FBF9FF_0%,#FFFFFF_75%,#FFFFFF_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[650px] w-[1000px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0.04) 50%, rgba(168,85,247,0) 75%)",
          }}
        />
        <div className="container relative z-10 mx-auto px-6 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1.5 shadow-sm mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
              Free Diagnostic Tool
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-5">
            Meta Ads{" "}
            <span className="font-serif-accent italic font-normal text-[#A855F7]">
              CPA Calculator
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Compare two reporting windows side by side to isolate whether rising CPM, falling CTR, or landing-page conversion drop caused your cost per lead to move.
          </p>
        </div>
      </section>

      {/* CALCULATOR */}
      <section className="py-8 pb-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Baseline */}
            <div className="rounded-3xl border border-purple-100 bg-[#FAF8FD] p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Baseline Period (Before)</h2>
              {[
                ["Spend (USD)", spendA, setSpendA],
                ["Impressions", impA, setImpA],
                ["Link Clicks", clicksA, setClicksA],
                ["Leads / Results", leadsA, setLeadsA],
              ].map(([label, val, setter]) => (
                <div key={label as string}>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    {label as string}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={val as number}
                    onChange={(e) => (setter as (n: number) => void)(Number(e.target.value))}
                    className="w-full rounded-xl border border-purple-200 bg-white px-3.5 py-2.5 font-mono font-bold text-slate-900 focus:outline-none focus:border-[#A855F7]"
                  />
                </div>
              ))}
            </div>

            {/* Current */}
            <div className="rounded-3xl border border-purple-200 bg-purple-50/40 p-6 sm:p-8 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Recent Period (After)</h2>
              {[
                ["Spend (USD)", spendB, setSpendB],
                ["Impressions", impB, setImpB],
                ["Link Clicks", clicksB, setClicksB],
                ["Leads / Results", leadsB, setLeadsB],
              ].map(([label, val, setter]) => (
                <div key={label as string}>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    {label as string}
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={val as number}
                    onChange={(e) => (setter as (n: number) => void)(Number(e.target.value))}
                    className="w-full rounded-xl border border-purple-200 bg-white px-3.5 py-2.5 font-mono font-bold text-slate-900 focus:outline-none focus:border-[#A855F7]"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Primary Driver Banner */}
          <div className="rounded-2xl bg-slate-900 text-white p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-purple-300 mb-1">
                Biggest Driver Identified
              </p>
              <p className="text-lg sm:text-xl font-bold">{primaryDriver}</p>
            </div>
            <a
              href="https://forms.gle/36tzEAi9VzfcBD9EA"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-[#A855F7] text-white text-xs font-bold uppercase tracking-wider hover:bg-purple-600 transition-colors"
            >
              Audit Live Account
            </a>
          </div>

          {/* Factor Breakdown Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse bg-white rounded-2xl border border-purple-100 overflow-hidden text-xs sm:text-sm">
              <thead>
                <tr className="bg-purple-50/60 border-b border-purple-100 font-bold text-slate-700">
                  <th className="py-3.5 px-5">Metric</th>
                  <th className="py-3.5 px-4 text-center font-mono">Before</th>
                  <th className="py-3.5 px-4 text-center font-mono">After</th>
                  <th className="py-3.5 px-4 text-center font-mono">Change</th>
                  <th className="py-3.5 px-5">What It Suggests</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {deltas.map((row) => {
                  const isWorse = row.badIfUp ? row.change > 0 : row.change < 0
                  return (
                    <tr key={row.label}>
                      <td className="py-4 px-5 font-bold text-slate-900">{row.label}</td>
                      <td className="py-4 px-4 text-center font-mono text-slate-600">{row.before}</td>
                      <td className="py-4 px-4 text-center font-mono font-bold text-slate-900">{row.after}</td>
                      <td className="py-4 px-4 text-center font-mono">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-xs font-bold",
                            Math.abs(row.change) < 0.5
                              ? "bg-slate-100 text-slate-600"
                              : isWorse
                              ? "bg-rose-50 text-rose-700"
                              : "bg-emerald-50 text-emerald-700"
                          )}
                        >
                          {row.change >= 0 ? "+" : ""}
                          {row.change.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-4 px-5 text-slate-600">{row.hint}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <div className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-7 text-sm text-slate-700 leading-relaxed">
            <h2 className="text-xl font-bold text-slate-900 mb-2">How Meta Ads CPA breaks down</h2>
            <p className="font-mono text-xs sm:text-sm bg-white border border-purple-100 rounded-xl p-4 my-3 text-purple-900">
              CPA = CPM ÷ (1,000 × CTR × Conversion Rate)
            </p>
            <p>
              Because three separate ratios multiply into one cost per lead, jumping straight to new ad copy when landing-page CVR broke—or rewriting a landing page when CPM spiked from audience overlap—wastes another week of spend.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/meta-ads-cpa-increasing/" className="px-4 py-2 rounded-full bg-purple-50 border border-purple-100 text-xs font-bold text-purple-800 hover:bg-purple-100">
              Read: Why is my CPA increasing? &rarr;
            </Link>
            <Link href="/meta-ads-budget-calculator/" className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-purple-300">
              Budget Calculator
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
