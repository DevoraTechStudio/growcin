"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface FeatureRow {
  label: string
  hint?: string
  values: (string | boolean)[]
}

interface FeatureSection {
  title: string
  rows: FeatureRow[]
}

const PRICING_FAQS = [
  {
    question: "Which plans are read-only, and which can pause ads?",
    answer:
      "The free audit and Entry plan ($89/mo) are strictly read-only — Growcin analyzes performance and reports risks with zero permission to edit campaigns. Starter ($161/mo) and Agency ($549/mo) unlock optional CPA pause guardrails that only run when you enable them yourself.",
  },
  {
    question: "Is there any setup fee or credit card needed for the free audit?",
    answer:
      "No setup fees and no credit card required. You can connect one Meta ad account in read-only mode to receive a 30-day diagnostic report before deciding on a paid tier.",
  },
  {
    question: "How does annual billing work? Are there free months?",
    answer:
      "Annual billing consolidates 12 full months onto one upfront invoice at the same published monthly rate — $1,068/yr (Entry), $1,932/yr (Starter), and $6,588/yr (Agency). We do not bundle free promotional months into annual plans.",
  },
  {
    question: "Are budget recommendations applied automatically?",
    answer:
      "No. Reallocation suggestions (like shifting spend out of weak overnight hours into peak evening slots) are always delivered as recommendations for your team to review and execute inside Meta Ads Manager.",
  },
  {
    question: "How do opt-in CPA guardrails work?",
    answer:
      "On Starter and Agency plans, you set a maximum acceptable cost per lead per ad set. If performance breaches that threshold, Growcin pauses the affected set and writes a full timestamped log. You retain complete override authority in Ads Manager.",
  },
  {
    question: "Can I upgrade, downgrade, or cancel at any time?",
    answer:
      "Yes. You can switch tiers or cancel prior to your next billing renewal. Upgrading mid-cycle adjusts billing on a prorated basis.",
  },
  {
    question: "Are WhatsApp or Instagram message fees included in Agency?",
    answer:
      "Agency ($549/mo) includes 1 WhatsApp number per connected ad account and up to 3,000 AI-qualified conversations per month. Official Meta Business Messaging conversation fees billed by Meta are separate.",
  },
  {
    question: "What happens if we need more accounts or chat volume?",
    answer:
      "We notify your team before you hit a plan cap — monitoring never stops unexpectedly. You can move up to Agency or request a custom Enterprise allocation for unlimited accounts and high-volume chats.",
  },
  {
    question: "Do published prices include taxes or GST?",
    answer:
      "All displayed prices are in USD and exclude applicable local taxes or GST, which are calculated on your invoice based on billing country.",
  },
]

const FEATURE_SECTIONS: FeatureSection[] = [
  {
    title: "Ad Account Monitoring & Protection",
    rows: [
      { label: "Meta ad accounts connected", values: ["1 account", "3 accounts", "15 accounts", "Unlimited"] },
      {
        label: "Account permission scope",
        values: ["Read-only only", "Opt-in CPA pause", "Opt-in CPA pause", "Custom scopes"],
      },
      {
        label: "CPA drift & creative fatigue alerts",
        hint: "Rolling window monitoring & decay tracking",
        values: [true, true, true, true],
      },
      {
        label: "Off-hour spend leakage checks",
        hint: "Identifies low-intent windows draining spend",
        values: [true, true, true, true],
      },
      {
        label: "Opt-in CPA guardrail auto-pause",
        hint: "Logged pause when ad set exceeds max CPA",
        values: [false, true, true, true],
      },
      {
        label: "Audience overlap detection",
        hint: "Flags internal ad sets bidding against each other",
        values: [false, true, true, true],
      },
      {
        label: "Creative scoring & refresh briefs",
        values: [false, true, true, true],
      },
      {
        label: "Budget shift recommendations",
        hint: "Human-reviewed reallocation suggestions",
        values: [false, false, true, true],
      },
    ],
  },
  {
    title: "Messaging & Lead Qualification",
    rows: [
      { label: "Dedicated WhatsApp numbers", values: ["—", "—", "1 per ad account", "Multiple / Custom"] },
      {
        label: "AI lead qualification chats",
        hint: "Automated pre-screening on WhatsApp & IG",
        values: ["—", "—", "3,000 / month", "Custom volume"],
      },
      { label: "Broadcasts & approved templates", values: [false, false, true, true] },
      { label: "Shared team lead inbox", values: [false, false, true, true] },
      { label: "Meta & Instagram lead-form inbox", values: [false, false, true, true] },
      { label: "AI follow-up on IG lead forms", values: [false, false, true, true] },
    ],
  },
  {
    title: "Integrations, Reporting & Team",
    rows: [
      { label: "Team seats included", values: ["1 seat", "2 seats", "10 seats", "Unlimited / Custom"] },
      { label: "Weekly email summary report", values: [true, true, true, true] },
      { label: "Google Sheets & CSV export", values: [false, true, true, true] },
      { label: "Automated workflows", values: ["—", "—", "10 workflows", "Unlimited"] },
      { label: "White-label client reports", values: [false, false, true, true] },
      { label: "CRM sync (HubSpot, Zoho, Salesforce)", values: [false, false, true, true] },
      { label: "API access & webhooks", values: [false, false, true, true] },
      { label: "Single sign-on (SSO / SAML)", values: [false, false, false, true] },
      { label: "Support channel", values: ["Email", "Email & chat", "Priority + onboarding", "Dedicated manager"] },
    ],
  },
]

const PLAN_PRICES = {
  entry: { monthly: "$89", annual: "$1,068" },
  starter: { monthly: "$161", annual: "$1,932" },
  agency: { monthly: "$549", annual: "$6,588" },
}

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = React.useState(false)

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* ========================================================================= */}
      {/* 1. HERO SECTION                                                           */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden pt-36 pb-12 lg:pt-48 lg:pb-14 bg-[linear-gradient(180deg,#FBF9FF_0%,#FFFFFF_70%,#FFFFFF_100%)]">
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
              Transparent Pricing
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
            Meta ads monitoring from{" "}
            <span className="font-serif-accent italic font-normal text-[#A855F7]">
              $89 a month
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-slate-600 leading-relaxed mb-8">
            Start with a free read-only audit of your Meta account. Upgrade only when you want continuous monitoring, opt-in guardrails, or multi-client agency tools.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-500 mb-9">
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm text-emerald-500">check_circle</span>
              No setup fee
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm text-emerald-500">check_circle</span>
              No card for free audit
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm text-emerald-500">check_circle</span>
              Prices in USD (excl. taxes / GST)
            </span>
          </div>

          {/* Billing Cycle Toggle (No Free Months) */}
          <div className="flex flex-col items-center gap-2">
            <div className="inline-flex items-center p-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setIsAnnual(false)}
                className={cn(
                  "px-5 py-1.5 rounded-full transition-all cursor-pointer",
                  !isAnnual ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-900"
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setIsAnnual(true)}
                className={cn(
                  "px-5 py-1.5 rounded-full transition-all cursor-pointer",
                  isAnnual ? "bg-purple-600 text-white shadow-sm" : "text-slate-500 hover:text-slate-900"
                )}
              >
                Annual Invoice (12 mo)
              </button>
            </div>
            <p className="text-[11px] text-slate-400">
              {isAnnual
                ? "Single upfront invoice for 12 full months at the same monthly rate."
                : "Flexible month-to-month billing. Cancel before your next renewal."}
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. PRICING TIERS                                                          */}
      {/* ========================================================================= */}
      <section className="pt-8 pb-24 bg-white">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {/* 1. Entry */}
            <div className="rounded-3xl p-7 bg-[#FAF8FD] border border-purple-100 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/10">
              <div>
                <div className="flex justify-between items-center gap-2 mb-3">
                  <h3 className="text-xl font-bold text-slate-900">Entry</h3>
                  <span className="shrink-0 whitespace-nowrap text-[9px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                    Read-only
                  </span>
                </div>

                <div className="mb-6">
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono">
                    {PLAN_PRICES.entry.monthly}
                    <span className="text-xs font-normal text-slate-500 font-sans ml-1">/mo</span>
                  </div>
                  <p className="text-xs text-purple-700 font-medium mt-1">
                    {isAnnual ? `Billed ${PLAN_PRICES.entry.annual} annually (12 mo)` : "Billed monthly"}
                  </p>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Continuous read-only monitoring and waste detection for one brand.
                  </p>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-700 mb-8 border-t border-purple-100/70 pt-5">
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">ads_click</span>
                    <span className="font-semibold text-slate-900">1 Meta Ad Account</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">warning</span>
                    <span>CPA drift &amp; fatigue alerts</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">schedule</span>
                    <span>Off-hour spend analytics</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">lock</span>
                    <span>Strictly read-only access</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">person</span>
                    <span>1 Team seat</span>
                  </li>
                  <li className="flex items-center gap-2.5 text-slate-400">
                    <span className="material-symbols-outlined text-base">remove</span>
                    <span>No WhatsApp or auto-pause</span>
                  </li>
                </ul>
              </div>

              <div>
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center py-3 rounded-full border border-purple-200 text-purple-900 font-bold text-xs uppercase tracking-widest hover:bg-purple-50 transition-colors"
                >
                  Choose Entry
                </a>
                <p className="text-[10px] text-center text-slate-400 mt-2">Excludes applicable taxes</p>
              </div>
            </div>

            {/* 2. Starter */}
            <div className="rounded-3xl p-7 bg-[#FAF8FD] border border-purple-100 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/10">
              <div>
                <div className="flex justify-between items-center gap-2 mb-3">
                  <h3 className="text-xl font-bold text-slate-900">Starter</h3>
                  <span className="shrink-0 whitespace-nowrap text-[9px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
                    Opt-in pause
                  </span>
                </div>

                <div className="mb-6">
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono">
                    {PLAN_PRICES.starter.monthly}
                    <span className="text-xs font-normal text-slate-500 font-sans ml-1">/mo</span>
                  </div>
                  <p className="text-xs text-purple-700 font-medium mt-1">
                    {isAnnual ? `Billed ${PLAN_PRICES.starter.annual} annually (12 mo)` : "Billed monthly"}
                  </p>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Adds opt-in CPA pause guardrails, creative scoring, and overlap alerts.
                  </p>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-700 mb-8 border-t border-purple-100/70 pt-5">
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">ads_click</span>
                    <span className="font-semibold text-slate-900">3 Meta Ad Accounts</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">pause_circle</span>
                    <span className="font-semibold text-purple-900">Opt-in CPA auto-pause</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">speed</span>
                    <span>Creative scores &amp; refresh briefs</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">join_inner</span>
                    <span>Audience overlap detection</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">table_view</span>
                    <span>Google Sheets &amp; CSV export</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">group</span>
                    <span>2 Team seats</span>
                  </li>
                </ul>
              </div>

              <div>
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center py-3 rounded-full border border-purple-200 text-purple-900 font-bold text-xs uppercase tracking-widest hover:bg-purple-50 transition-colors"
                >
                  Choose Starter
                </a>
                <p className="text-[10px] text-center text-slate-400 mt-2">Excludes applicable taxes</p>
              </div>
            </div>

            {/* 3. Agency (Featured) */}
            <div className="rounded-3xl p-7 bg-gradient-to-b from-purple-50/90 via-white to-purple-50/50 border-2 border-[#A855F7] flex flex-col justify-between shadow-xl shadow-purple-500/15 relative transition-all duration-300 hover:-translate-y-1">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-0.5 rounded-full bg-[#A855F7] text-white text-[9px] font-extrabold uppercase tracking-widest shadow-md">
                Most Popular
              </div>

              <div>
                <div className="flex justify-between items-center gap-2 mb-3 mt-1">
                  <h3 className="text-xl font-bold text-slate-900">Agency</h3>
                  <span className="shrink-0 whitespace-nowrap text-[9px] font-bold uppercase tracking-wider text-purple-800 bg-purple-100 px-2.5 py-1 rounded-full">
                    + WhatsApp
                  </span>
                </div>

                <div className="mb-6">
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono">
                    {PLAN_PRICES.agency.monthly}
                    <span className="text-xs font-normal text-slate-500 font-sans ml-1">/mo</span>
                  </div>
                  <p className="text-xs text-purple-700 font-bold mt-1">
                    {isAnnual ? `Billed ${PLAN_PRICES.agency.annual} annually (12 mo)` : "Billed monthly"}
                  </p>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Multi-client monitoring, white-label reports, and WhatsApp lead qualification.
                  </p>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-700 mb-8 border-t border-purple-200/70 pt-5">
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">ads_click</span>
                    <span className="font-semibold text-slate-900">15 Meta Ad Accounts</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">pause_circle</span>
                    <span className="font-semibold text-purple-900">Opt-in CPA guardrails</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">lightbulb</span>
                    <span>Budget shift recommendations</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">chat</span>
                    <span>1 WhatsApp number / account</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">smart_toy</span>
                    <span>3,000 AI chats / month</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">hub</span>
                    <span>10 seats, CRM sync, API &amp; white-label</span>
                  </li>
                </ul>
              </div>

              <div>
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center py-3 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs uppercase tracking-widest shadow-md shadow-purple-500/30 transition-all hover:scale-[1.02]"
                >
                  Choose Agency
                </a>
                <p className="text-[10px] text-center text-slate-400 mt-2">Excludes applicable taxes</p>
              </div>
            </div>

            {/* 4. Enterprise */}
            <div className="rounded-3xl p-7 bg-[#FAF8FD] border border-purple-100 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/10">
              <div>
                <div className="flex justify-between items-center gap-2 mb-3">
                  <h3 className="text-xl font-bold text-slate-900">Enterprise</h3>
                  <span className="shrink-0 whitespace-nowrap text-[9px] font-bold uppercase tracking-wider text-slate-600 bg-white px-2.5 py-1 rounded-full border border-purple-100">
                    Custom
                  </span>
                </div>

                <div className="mb-6">
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-900">Custom</div>
                  <p className="text-xs text-purple-700 font-medium mt-1">Tailored volume &amp; SLAs</p>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                    Dedicated infrastructure for holding groups and high-spend portfolios.
                  </p>
                </div>

                <ul className="space-y-3 text-xs sm:text-sm text-slate-700 mb-8 border-t border-purple-100/70 pt-5">
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">all_inclusive</span>
                    <span className="font-semibold text-slate-900">Unlimited Ad Accounts</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">mark_chat_read</span>
                    <span>Multiple WhatsApp numbers</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">forum</span>
                    <span>Custom AI conversation volume</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">admin_panel_settings</span>
                    <span>SSO, SAML &amp; audit logs</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">support_agent</span>
                    <span>Dedicated account manager</span>
                  </li>
                </ul>
              </div>

              <div>
                <a
                  href="https://wa.me/918866314513?text=Hi%20Growcin%2C%20I%20would%20like%20to%20discuss%20an%20Enterprise%20plan."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center py-3 rounded-full border border-purple-200 text-purple-900 font-bold text-xs uppercase tracking-widest hover:bg-purple-50 transition-colors"
                >
                  Talk To Us
                </a>
                <p className="text-[10px] text-center text-slate-500 mt-2">Custom agreement</p>
              </div>
            </div>
          </div>

          {/* FREE READ-ONLY AUDIT BANNER */}
          <div className="mt-16 rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-purple-900 via-indigo-950 to-slate-900 text-white shadow-2xl relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-mono text-purple-300 uppercase tracking-widest mb-4">
                  Zero risk to test
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold mb-3">
                  Start with a free read-only audit first
                </h3>
                <p className="text-purple-200 text-base max-w-2xl leading-relaxed mb-6">
                  <span className="text-2xl font-bold text-white font-mono mr-2">$0</span>
                  with no credit card required. Link one live Meta ad account in read-only mode to see creative fatigue, off-hour waste, and CPA drift findings within 24 hours.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-400 text-base">check_circle</span>
                    <span>1 Meta Account (Read-Only)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-400 text-base">check_circle</span>
                    <span>Ranked 30-Day Report</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-emerald-400 text-base">check_circle</span>
                    <span>Zero Write Permissions</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full bg-white text-slate-950 font-bold text-sm hover:bg-purple-50 transition-colors shadow-lg shadow-black/30 whitespace-nowrap block text-center"
                >
                  Start Free Audit &rarr;
                </a>
                <Link
                  href="/#sample-audit"
                  className="text-center text-xs font-semibold text-purple-200 hover:text-white underline-offset-4 hover:underline"
                >
                  View sample audit first
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. FEATURE MATRIX COMPARISON                                              */}
      {/* ========================================================================= */}
      <section className="py-20 bg-[#FAF8FD] border-t border-purple-100/60">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Plan Breakdown
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Every capability side by side
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Clear separation between read-only diagnostics, opt-in pause rules, and optional messaging automation.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse bg-white rounded-2xl shadow-sm border border-purple-100/80 overflow-hidden">
              <thead>
                <tr className="border-b border-purple-100/80 bg-purple-50/50">
                  <th className="py-4 px-6 text-sm font-bold text-slate-900 w-2/5">Feature</th>
                  <th className="py-4 px-4 text-xs font-bold text-slate-700 text-center">
                    Entry
                    <span className="block font-mono font-normal text-slate-500 mt-0.5">$89/mo</span>
                  </th>
                  <th className="py-4 px-4 text-xs font-bold text-slate-700 text-center">
                    Starter
                    <span className="block font-mono font-normal text-slate-500 mt-0.5">$161/mo</span>
                  </th>
                  <th className="py-4 px-4 text-xs font-bold text-purple-900 bg-purple-100/60 text-center">
                    Agency
                    <span className="block font-mono font-normal text-purple-700 mt-0.5">$549/mo</span>
                  </th>
                  <th className="py-4 px-4 text-xs font-bold text-slate-700 text-center">
                    Enterprise
                    <span className="block font-normal text-slate-500 mt-0.5">Custom</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {FEATURE_SECTIONS.map((section) => (
                  <React.Fragment key={section.title}>
                    <tr className="bg-slate-50/70">
                      <td colSpan={5} className="py-3 px-6 text-xs font-bold uppercase tracking-wider text-purple-900">
                        {section.title}
                      </td>
                    </tr>
                    {section.rows.map((row) => (
                      <tr key={row.label} className="hover:bg-purple-50/30 transition-colors">
                        <td className="py-3.5 px-6 font-medium text-slate-900">
                          {row.label}
                          {row.hint && (
                            <span className="block text-[11px] text-slate-400 font-normal">
                              {row.hint}
                            </span>
                          )}
                        </td>
                        {row.values.map((val, vIdx) => (
                          <td
                            key={vIdx}
                            className={cn(
                              "py-3.5 px-4 text-center",
                              vIdx === 2 ? "bg-purple-50/40 font-semibold text-purple-950" : "text-slate-700"
                            )}
                          >
                            {typeof val === "boolean" ? (
                              val ? (
                                <span className="material-symbols-outlined text-base text-emerald-600 inline-block align-middle">
                                  check_circle
                                </span>
                              ) : (
                                <span className="text-slate-300 font-bold">—</span>
                              )
                            ) : (
                              <span>{val}</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. WHY MONITORING PAYS FOR ITSELF                                         */}
      {/* ========================================================================= */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Cost Context
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              What unmonitored ad drift really costs
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Even one week of overlooked CPA creep or overnight dead spend typically exceeds an entire month of monitoring software.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 rounded-2xl bg-[#FAF8FD] border border-purple-100/60 shadow-xs">
              <span className="text-3xl font-extrabold text-rose-500 font-mono">Silent</span>
              <h3 className="font-bold text-slate-900 mt-2 mb-1">Gradual Cost Creep</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Small daily CPL increases compound quietly between weekly reporting cycles.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#FAF8FD] border border-purple-100/60 shadow-xs">
              <span className="text-3xl font-extrabold text-rose-500 font-mono">Manual</span>
              <h3 className="font-bold text-slate-900 mt-2 mb-1">Spreadsheet Slog</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Hours spent exporting tabs across client accounts instead of testing new offers.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-[#FAF8FD] border border-purple-100/60 shadow-xs">
              <span className="text-3xl font-extrabold text-emerald-600 font-mono">Ranked</span>
              <h3 className="font-bold text-slate-900 mt-2 mb-1">Faster Intervention</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Surface the highest-risk ad set first with supporting signals attached.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. PRICING FAQS (9 QUESTIONS)                                             */}
      {/* ========================================================================= */}
      <section className="py-20 bg-[#FAF8FD] border-t border-slate-100">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="text-center mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Common Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Pricing &amp; billing FAQs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PRICING_FAQS.map((faq, idx) => (
              <div
                key={faq.question}
                className={cn(
                  "p-6 rounded-2xl bg-white border border-purple-100/70",
                  idx === PRICING_FAQS.length - 1 && PRICING_FAQS.length % 2 === 1 && "md:col-span-2"
                )}
              >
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
