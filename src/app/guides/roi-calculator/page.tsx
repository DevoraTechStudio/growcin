"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const FAQS = [
  {
    q: "Why can a 3x ROAS still lose money?",
    a: "ROAS divides top-line revenue by ad spend—ignoring cost of goods, fulfillment, refunds, payment fees, and sales-team commissions. Whenever gross margin drops below 33%, a 3x ROAS falls short of breaking even.",
  },
  {
    q: "What is the difference between break-even ROAS and break-even CPL?",
    a: "Break-even ROAS tells you the minimum revenue multiple needed per dollar spent (100 ÷ gross margin %). Break-even CPL translates that number into the maximum cost per lead your sales close rate and order value can afford.",
  },
  {
    q: "Should I pause campaigns with a higher CPL?",
    a: "Not automatically. An ad set with a slightly higher CPL often wins on net profit when its leads answer WhatsApp follow-ups faster and close at a stronger rate.",
  },
  {
    q: "How does Growcin connect monitoring to real profit?",
    a: "Growcin flags creeping CPL, fatigued creatives, and off-hour waste before they erode margins, while optional WhatsApp/IG qualification tracks real inquiry quality beyond cheap form clicks.",
  },
]

export default function RoiCalculatorPage() {
  const [adSpend, setAdSpend] = React.useState(10000)
  const [cpl, setCpl] = React.useState(25)
  const [closeRatePct, setCloseRatePct] = React.useState(12)
  const [aov, setAov] = React.useState(650)
  const [marginPct, setMarginPct] = React.useState(45)
  const [refundPct, setRefundPct] = React.useState(6)

  const safeSpend = Math.max(1, Number.isFinite(adSpend) ? adSpend : 1)
  const safeCpl = Math.max(1, Number.isFinite(cpl) ? cpl : 1)
  const safeClose = Math.min(100, Math.max(0.1, Number.isFinite(closeRatePct) ? closeRatePct : 0.1))
  const safeAov = Math.max(0, Number.isFinite(aov) ? aov : 0)
  const safeMargin = Math.min(100, Math.max(1, Number.isFinite(marginPct) ? marginPct : 1))
  const safeRefund = Math.min(90, Math.max(0, Number.isFinite(refundPct) ? refundPct : 0))

  const leads = safeSpend / safeCpl
  const customers = leads * (safeClose / 100)
  const grossRevenue = customers * safeAov
  const netRevenue = grossRevenue * (1 - safeRefund / 100)
  const grossProfit = netRevenue * (safeMargin / 100)
  const netProfit = grossProfit - safeSpend
  const roas = netRevenue / safeSpend
  const breakEvenRoas = 100 / safeMargin
  const breakEvenCpl = safeAov * (1 - safeRefund / 100) * (safeMargin / 100) * (safeClose / 100)
  const trueRoiPct = (netProfit / safeSpend) * 100
  const isProfitable = netProfit >= 0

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
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900 mb-6">
            ROI Guide &amp; Calculator
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-5">
            3x ROAS and still losing cash?{" "}
            <span className="font-serif-accent italic font-normal text-[#A855F7]">
              Model your real profit
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Surface-level ad metrics can look healthy while margins quietly shrink. Use the full-funnel ROI calculator and profit breakdown below before raising spend.
          </p>
        </div>
      </section>

      {/* INTERACTIVE FULL-FUNNEL CALCULATOR */}
      <section className="py-8 pb-16 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="rounded-[2rem] border border-purple-100 bg-[#FAF8FD] p-5 sm:p-9 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">Full-Funnel ROI Calculator</h2>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-white border border-purple-200 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-purple-700">
                Interactive Model
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {[
                { id: "roi-spend", label: "Monthly Ad Spend ($)", val: adSpend, set: setAdSpend, step: 500 },
                { id: "roi-cpl", label: "Cost Per Lead / CPL ($)", val: cpl, set: setCpl, step: 1 },
                { id: "roi-close", label: "Lead → Sale Close Rate (%)", val: closeRatePct, set: setCloseRatePct, step: 0.5 },
                { id: "roi-aov", label: "Avg Order / Deal Value ($)", val: aov, set: setAov, step: 25 },
                { id: "roi-margin", label: "Gross Margin (%)", val: marginPct, set: setMarginPct, step: 1 },
                { id: "roi-refund", label: "Refund / Cancel Rate (%)", val: refundPct, set: setRefundPct, step: 1 },
              ].map((field) => (
                <div key={field.id}>
                  <label htmlFor={field.id} className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type="number"
                    min={0}
                    step={field.step}
                    value={field.val}
                    onChange={(e) => field.set(Number(e.target.value))}
                    className="w-full rounded-xl border border-purple-200 bg-white px-4 py-2.5 text-base font-mono font-bold text-slate-900 focus:outline-none focus:border-[#A855F7]"
                  />
                </div>
              ))}
            </div>

            {/* Key Outputs */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
              <div className="rounded-2xl bg-white border border-purple-100 p-4 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Net ROAS</p>
                <p className="text-2xl sm:text-3xl font-extrabold font-mono text-slate-900 mt-1">{roas.toFixed(2)}x</p>
              </div>
              <div className="rounded-2xl bg-white border border-purple-100 p-4 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Break-Even ROAS</p>
                <p className="text-2xl sm:text-3xl font-extrabold font-mono text-purple-800 mt-1">{breakEvenRoas.toFixed(2)}x</p>
              </div>
              <div className="rounded-2xl bg-white border border-purple-100 p-4 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Break-Even CPL</p>
                <p className="text-2xl sm:text-3xl font-extrabold font-mono text-purple-800 mt-1">${breakEvenCpl.toFixed(2)}</p>
              </div>
              <div
                className={cn(
                  "rounded-2xl p-4 text-center text-white",
                  isProfitable ? "bg-emerald-600" : "bg-rose-600"
                )}
              >
                <p className="text-[10px] font-semibold uppercase tracking-wider text-white/85">Net Profit After Ads</p>
                <p className="text-2xl sm:text-3xl font-extrabold font-mono mt-1">
                  {netProfit < 0 ? "−" : ""}${Math.abs(Math.round(netProfit)).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Funnel Summary Line */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs bg-white border border-purple-100 rounded-2xl p-4 mb-6">
              <div>
                <p className="text-slate-400 uppercase text-[10px] font-semibold">Est. Leads</p>
                <p className="font-mono font-bold text-slate-900 mt-0.5">{Math.round(leads)}</p>
              </div>
              <div>
                <p className="text-slate-400 uppercase text-[10px] font-semibold">Est. Customers</p>
                <p className="font-mono font-bold text-slate-900 mt-0.5">{customers.toFixed(1)}</p>
              </div>
              <div>
                <p className="text-slate-400 uppercase text-[10px] font-semibold">Net Revenue</p>
                <p className="font-mono font-bold text-slate-900 mt-0.5">${Math.round(netRevenue).toLocaleString()}</p>
              </div>
              <div>
                <p className="text-slate-400 uppercase text-[10px] font-semibold">True ROI %</p>
                <p className={cn("font-mono font-bold mt-0.5", isProfitable ? "text-emerald-700" : "text-rose-700")}>
                  {trueRoiPct >= 0 ? "+" : ""}
                  {trueRoiPct.toFixed(1)}%
                </p>
              </div>
            </div>

            {/* Scaling Simulation */}
            <div className="rounded-2xl bg-slate-900 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-purple-300 mb-1">
                  Simple Spend Scaling Check (At Same Rates)
                </p>
                <p className="text-xs sm:text-sm text-slate-200">
                  At <strong>1.5× spend</strong> (${Math.round(safeSpend * 1.5).toLocaleString()}): projected profit{" "}
                  <strong>{netProfit * 1.5 < 0 ? "−" : ""}${Math.abs(Math.round(netProfit * 1.5)).toLocaleString()}</strong> &middot; At{" "}
                  <strong>2× spend</strong> (${Math.round(safeSpend * 2).toLocaleString()}):{" "}
                  <strong>{netProfit * 2 < 0 ? "−" : ""}${Math.abs(Math.round(netProfit * 2)).toLocaleString()}</strong>
                </p>
              </div>
              <a
                href="https://forms.gle/36tzEAi9VzfcBD9EA"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 whitespace-nowrap px-5 py-2.5 rounded-full bg-[#A855F7] text-white text-xs font-bold hover:bg-purple-600 transition-colors text-center"
              >
                Audit My Account
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL GUIDE */}
      <section className="py-12 pb-24 bg-[#FAF8FD] border-t border-purple-100/60">
        <div className="container mx-auto px-6 max-w-4xl space-y-12 text-slate-700 text-sm sm:text-base leading-relaxed">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              ROAS measures ad revenue — not take-home profit
            </h2>
            <p className="mb-4">
              Suppose a store spends <strong>$10,000</strong> and records <strong>$30,000</strong> in gross revenue. The ad platform reports a <strong>3.0x ROAS</strong>. On a <strong>28% gross margin</strong>, that revenue only yields <strong>$8,400</strong> in gross profit—leaving a <strong>−$1,600 deficit</strong> before shipping, software, or team payroll.
            </p>
            <p>
              Real scaling starts with break-even math: know how much margin remains after refunds, delivery costs, and sales commissions before increasing daily budgets.
            </p>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              Why basic ROI tools miss lead quality
            </h2>
            <p className="mb-5">
              Dividing revenue by spend treats every lead identically. In practice, two campaigns with opposite CPLs often swap places once sales teams report close rates:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left border-collapse bg-white rounded-2xl border border-purple-100 overflow-hidden text-xs sm:text-sm">
                <thead>
                  <tr className="bg-purple-50/60 border-b border-purple-100 font-bold text-slate-700">
                    <th className="py-3.5 px-5">Metric (Illustrative)</th>
                    <th className="py-3.5 px-4 text-center">Campaign A (Cheap CPL)</th>
                    <th className="py-3.5 px-4 text-center bg-purple-100/50 text-purple-900">Campaign B (Higher Intent)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr><td className="py-3 px-5 font-semibold text-slate-900">Ad Spend</td><td className="py-3 px-4 text-center font-mono">$2,000</td><td className="py-3 px-4 text-center font-mono bg-purple-50/30">$2,000</td></tr>
                  <tr><td className="py-3 px-5 font-semibold text-slate-900">Cost Per Lead</td><td className="py-3 px-4 text-center font-mono">$10</td><td className="py-3 px-4 text-center font-mono bg-purple-50/30">$25</td></tr>
                  <tr><td className="py-3 px-5 font-semibold text-slate-900">Leads Generated</td><td className="py-3 px-4 text-center font-mono">200</td><td className="py-3 px-4 text-center font-mono bg-purple-50/30">80</td></tr>
                  <tr><td className="py-3 px-5 font-semibold text-slate-900">Sales Close Rate</td><td className="py-3 px-4 text-center font-mono">2.5%</td><td className="py-3 px-4 text-center font-mono font-bold text-emerald-700 bg-purple-50/30">12.5%</td></tr>
                  <tr><td className="py-3 px-5 font-semibold text-slate-900">Closed Customers</td><td className="py-3 px-4 text-center font-mono">5</td><td className="py-3 px-4 text-center font-mono font-bold text-emerald-700 bg-purple-50/30">10</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-purple-100 p-7">
              <h2 className="text-xl font-bold text-slate-900 mb-3">Retargeting multiplies blended ROI</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Cold prospecting introduces buyers; warm retargeting and prompt WhatsApp/IG follow-up capture people who needed a second touch. Always model blended funnel conversion rather than isolating first-click ads alone.
              </p>
            </div>
            <div className="rounded-3xl bg-white border border-purple-100 p-7">
              <h2 className="text-xl font-bold text-slate-900 mb-3">Safe scaling thresholds</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Scale gradually only while actual CPL stays safely below break-even CPL across multiple days. Doubling budget overnight often drives CPM up and pushes acquisition costs past margin limits.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-8">ROI Calculator FAQs</h2>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <div key={f.q} className="rounded-2xl bg-white border border-purple-100/70 p-6">
                  <h3 className="text-base font-bold text-slate-900 mb-2">{f.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/meta-ads-budget-calculator/" className="px-4 py-2 rounded-full bg-white border border-purple-200 text-xs font-bold text-purple-800 hover:bg-purple-50">
              Budget Planner &rarr;
            </Link>
            <Link href="/meta-ads-cpa-calculator/" className="px-4 py-2 rounded-full bg-white border border-purple-200 text-xs font-bold text-purple-800 hover:bg-purple-50">
              CPA Factor Calculator &rarr;
            </Link>
            <Link href="/guides/audit-account/" className="px-4 py-2 rounded-full bg-white border border-purple-200 text-xs font-bold text-purple-800 hover:bg-purple-50">
              Audit Account Guide &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
