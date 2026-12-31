"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const BUDGET_ROWS = [500, 1000, 2000, 3500, 5000]
const CPA_COLS = [10, 20, 35, 50]

const FAQS = [
  {
    q: "Why does the calculator divide by 50 conversions per week?",
    a: "Meta's delivery optimization typically needs roughly 50 optimization events inside seven days per ad set to stabilize learning. Splitting budget past that capacity often leads to volatile costs.",
  },
  {
    q: "What if my weekly budget only supports one ad set?",
    a: "Consolidate audiences into a single broader ad set and test creative variations inside it rather than fragmenting spend across three underfunded sets.",
  },
  {
    q: "Can I optimize for a higher-funnel event if lead volume is low?",
    a: "Yes—temporarily optimizing for an event closer to the click can build signal volume, though you should still track real qualified leads downstream so budgets follow actual buyers.",
  },
  {
    q: "Does Growcin adjust my budget automatically?",
    a: "No. Budget planning and reallocation stay under human control inside Ads Manager. Growcin monitors spend read-only and highlights which ad sets are stretched too thin.",
  },
]

export default function MetaAdsBudgetCalculatorPage() {
  const [weeklyBudget, setWeeklyBudget] = React.useState(2400)
  const [targetCpa, setTargetCpa] = React.useState(24)

  const [leadGoal, setLeadGoal] = React.useState(120)
  const [expectedCpl, setExpectedCpl] = React.useState(22)

  const safeBudget = Math.max(0, Number.isFinite(weeklyBudget) ? weeklyBudget : 0)
  const safeCpa = Math.max(1, Number.isFinite(targetCpa) ? targetCpa : 1)
  const expectedEvents = safeBudget / safeCpa
  const supportedAdSets = Math.floor(expectedEvents / 50)
  const budgetPerAdSet = safeCpa * 50

  const requiredMonthlyBudget = Math.max(0, leadGoal) * Math.max(0, expectedCpl)
  const requiredDailyBudget = requiredMonthlyBudget / 30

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
              Free Planning Tool
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-5">
            Meta Ads{" "}
            <span className="font-serif-accent italic font-normal text-[#A855F7]">
              Budget Calculator
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Find how many ad sets your weekly spend can safely feed without trapping campaigns in limited learning—or reverse-plan monthly spend from a target lead count.
          </p>
        </div>
      </section>

      {/* INTERACTIVE CALCULATOR */}
      <section className="py-8 pb-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl space-y-10">
          {/* Card 1: Learning Phase Capacity */}
          <div className="rounded-[2rem] border border-purple-100 bg-[#FAF8FD] p-6 sm:p-10 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h2 className="text-2xl font-bold text-slate-900">1. Ad Set Capacity Checker</h2>
              <span className="rounded-full bg-white border border-purple-200 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-purple-700">
                50 Events / Week Rule
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label htmlFor="weekly-budget" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Weekly Ad Budget (USD)
                </label>
                <input
                  id="weekly-budget"
                  type="number"
                  min={0}
                  step={100}
                  value={weeklyBudget}
                  onChange={(e) => setWeeklyBudget(Number(e.target.value))}
                  className="w-full rounded-2xl border border-purple-200 bg-white px-4 py-3.5 text-lg font-mono font-bold text-slate-900 focus:outline-none focus:border-[#A855F7]"
                />
              </div>
              <div>
                <label htmlFor="target-cpa" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Target Cost Per Result / CPL (USD)
                </label>
                <input
                  id="target-cpa"
                  type="number"
                  min={1}
                  step={1}
                  value={targetCpa}
                  onChange={(e) => setTargetCpa(Number(e.target.value))}
                  className="w-full rounded-2xl border border-purple-200 bg-white px-4 py-3.5 text-lg font-mono font-bold text-slate-900 focus:outline-none focus:border-[#A855F7]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white border border-purple-100 p-5 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Expected Weekly Results</p>
                <p className="text-3xl font-extrabold font-mono text-slate-900 mt-1">
                  {Math.round(expectedEvents)}
                </p>
              </div>
              <div className="rounded-2xl bg-purple-600 text-white p-5 text-center shadow-md shadow-purple-500/20">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-purple-100">Recommended Max Ad Sets</p>
                <p className="text-3xl font-extrabold font-mono mt-1">
                  {supportedAdSets === 0 ? "1 (consolidate)" : supportedAdSets}
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-purple-100 p-5 text-center">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Weekly Spend / Ad Set</p>
                <p className="text-3xl font-extrabold font-mono text-purple-800 mt-1">
                  ${budgetPerAdSet.toLocaleString()}
                </p>
              </div>
            </div>

            <p
              className={cn(
                "mt-5 rounded-xl px-4 py-3 text-xs sm:text-sm font-medium border",
                supportedAdSets >= 1
                  ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                  : "bg-amber-50 border-amber-200 text-amber-900"
              )}
            >
              {supportedAdSets >= 1
                ? `Your $${safeBudget.toLocaleString()}/week budget can fund up to ${supportedAdSets} active ad set${supportedAdSets > 1 ? "s" : ""} at $${safeCpa} target cost per result. Avoid spreading it thinner.`
                : `Below 50 events/week at $${safeCpa} CPL. Consolidate into a single broad ad set so delivery collects signal faster.`}
            </p>
          </div>

          {/* Card 2: Reverse Goal Planner */}
          <div className="rounded-[2rem] border border-purple-100 bg-white p-6 sm:p-10 shadow-xs">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">2. Monthly Lead-Goal Budget Planner</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="lead-goal" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Monthly Lead / Result Goal
                </label>
                <input
                  id="lead-goal"
                  type="number"
                  min={1}
                  step={10}
                  value={leadGoal}
                  onChange={(e) => setLeadGoal(Number(e.target.value))}
                  className="w-full rounded-2xl border border-slate-200 bg-[#FAF8FD] px-4 py-3 text-lg font-mono font-bold text-slate-900 focus:outline-none focus:border-[#A855F7]"
                />
              </div>
              <div>
                <label htmlFor="expected-cpl" className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Expected Cost Per Lead (USD)
                </label>
                <input
                  id="expected-cpl"
                  type="number"
                  min={1}
                  step={1}
                  value={expectedCpl}
                  onChange={(e) => setExpectedCpl(Number(e.target.value))}
                  className="w-full rounded-2xl border border-slate-200 bg-[#FAF8FD] px-4 py-3 text-lg font-mono font-bold text-slate-900 focus:outline-none focus:border-[#A855F7]"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#FAF8FD] border border-purple-100 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Estimated Monthly Budget</p>
                <p className="text-2xl font-extrabold font-mono text-slate-900 mt-1">
                  ${requiredMonthlyBudget.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF8FD] border border-purple-100 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Estimated Daily Budget</p>
                <p className="text-2xl font-extrabold font-mono text-purple-800 mt-1">
                  ${Math.round(requiredDailyBudget).toLocaleString()} / day
                </p>
              </div>
            </div>
          </div>

          {/* Reference Matrix */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Quick Reference: Supported Ad Sets</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-left border-collapse bg-white rounded-2xl border border-purple-100 overflow-hidden text-xs sm:text-sm">
                <thead>
                  <tr className="bg-purple-50/60 border-b border-purple-100 font-bold text-slate-700">
                    <th className="py-3.5 px-5">Weekly Budget</th>
                    {CPA_COLS.map((c) => (
                      <th key={c} className="py-3.5 px-4 text-center font-mono">${c} CPL</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {BUDGET_ROWS.map((b) => (
                    <tr key={b}>
                      <td className="py-3.5 px-5 font-mono font-bold text-slate-900">${b.toLocaleString()}</td>
                      {CPA_COLS.map((c) => {
                        const sets = Math.floor(b / (c * 50))
                        return (
                          <td key={c} className="py-3.5 px-4 text-center font-mono text-slate-700">
                            {sets < 1 ? "Consolidate (1)" : `${sets} ad set${sets > 1 ? "s" : ""}`}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Related Tools */}
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/meta-ads-cpa-calculator/" className="px-4 py-2 rounded-full bg-purple-50 border border-purple-100 text-xs font-bold text-purple-800 hover:bg-purple-100">
              Try CPA Drift Calculator &rarr;
            </Link>
            <Link href="/meta-ads-diagnosis/" className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-purple-300">
              Meta Ads Diagnosis Guide
            </Link>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-20 bg-[#FAF8FD] border-t border-purple-100/60">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Budget calculator FAQs</h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl bg-white border border-purple-100/70 p-6">
                <h3 className="text-base font-bold text-slate-900 mb-2">{f.q}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
