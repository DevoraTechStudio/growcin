"use client"

import * as React from "react"
import Link from "next/link"
import { LayeredGlassBadge } from "@/components/marketing/VisualIllustrations"

const PERMISSIONS_ROWS = [
  {
    action: "Read campaign, ad set & ad performance metrics",
    readonly: "Allowed",
    guardrail: "Allowed",
    notes: "Hourly spend, clicks, CTR, frequency, and recorded conversions",
  },
  {
    action: "Score creative fatigue & daypart efficiency",
    readonly: "Allowed",
    guardrail: "Allowed",
    notes: "Computed inside Growcin without touching live ad assets",
  },
  {
    action: "Pause an ad set breaching your max CPA rule",
    readonly: "Not possible",
    guardrail: "Opt-in only",
    notes: "Runs strictly when you turn on a CPA guardrail rule yourself",
  },
  {
    action: "Change daily/lifetime budgets or bids",
    readonly: "Not possible",
    guardrail: "Not possible",
    notes: "Delivered solely as human-reviewed recommendations",
  },
  {
    action: "Edit ad copy, creatives, or targeting",
    readonly: "Not possible",
    guardrail: "Not possible",
    notes: "Your team keeps full control inside Meta Ads Manager",
  },
  {
    action: "Access billing cards or spend money directly",
    readonly: "Not possible",
    guardrail: "Not possible",
    notes: "Growcin never requests payment or ad-spend publishing rights",
  },
]

const SECURITY_FAQS = [
  {
    question: "Can Growcin make edits during the free audit or Entry plan?",
    answer:
      "No. Both the free read-only audit and the Entry plan ($89/mo) are limited strictly to observation and reporting. No write actions can run on your campaigns.",
  },
  {
    question: "How do I revoke Growcin's access?",
    answer:
      "You can disconnect at any time straight from Meta Business Settings under Integrations / Business Apps. Once revoked, Growcin immediately loses access to pull new data.",
  },
  {
    question: "Is Growcin SOC 2 certified?",
    answer:
      "We do not display an unverified SOC 2 badge. Our architecture relies on least-privilege permissions, encrypted connections, and logged opt-in actions. Email support@growcin.com for current security documentation or vendor questionnaire requests.",
  },
  {
    question: "How long is campaign telemetry retained?",
    answer:
      "Historical performance metrics remain available while your workspace is active so rolling 7-day and 28-day comparisons work. If you cancel and request deletion, stored account data and tokens are removed upon verification.",
  },
  {
    question: "Does Growcin store my end-customers' payment data?",
    answer:
      "No. Growcin does not read card numbers or checkout billing credentials from your Meta account. Optional WhatsApp and Instagram modules process inquiry messages solely for lead qualification.",
  },
]

export default function SecurityPage() {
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
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-white/90 px-3.5 py-1.5 shadow-sm backdrop-blur-sm mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-900">
                  Security &amp; Permissions
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                Read-only by default.{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  Actions only
                </span>{" "}
                when enabled.
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Clear boundaries around what Growcin can view, what stays locked unless you opt in, how tokens are revoked, and how your account data is handled.
              </p>

              <a
                href="https://forms.gle/36tzEAi9VzfcBD9EA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
              >
                <span>Start Read-Only Audit</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
            </div>

            <div className="flex justify-center">
              <LayeredGlassBadge icon="verified_user" accent="emerald" label="Read-Only Default" />
            </div>
          </div>
        </div>
      </section>

      {/* CORE PILLARS */}
      <section className="py-12 pb-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-emerald-600 mb-4">visibility</span>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Least-Privilege Audits</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Free audits and Entry plans operate read-only. You never hand over budget-editing or publishing authority to run diagnostics.
              </p>
            </div>
            <div className="p-7 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4">enhanced_encryption</span>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Encrypted Transport &amp; Storage</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Data moves over TLS/HTTPS in transit and access tokens are stored encrypted at rest, isolated per connected workspace.
              </p>
            </div>
            <div className="p-7 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-slate-700 mb-4">link_off</span>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Instant Revocation</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Remove access in seconds directly from Meta Business Settings without waiting on Growcin support or filing a cancellation ticket.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PERMISSIONS TABLE */}
      <section className="py-20 bg-[#FAF8FD] border-y border-purple-100/60">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="max-w-3xl mb-12">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Permission Matrix
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              What Growcin can and cannot do inside your Meta account
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Every action is separated by plan tier so teams always know where read-only visibility ends and opt-in guardrails begin.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse bg-white rounded-2xl border border-purple-100 overflow-hidden shadow-xs">
              <thead>
                <tr className="bg-purple-50/60 border-b border-purple-100 text-xs font-bold text-slate-700">
                  <th className="py-4 px-6 w-[38%]">Capability</th>
                  <th className="py-4 px-4 text-center">Free Audit &amp; Entry</th>
                  <th className="py-4 px-4 text-center">Starter &amp; Agency</th>
                  <th className="py-4 px-6">Scope Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {PERMISSIONS_ROWS.map((row) => (
                  <tr key={row.action} className="hover:bg-purple-50/20">
                    <td className="py-4 px-6 font-semibold text-slate-900">{row.action}</td>
                    <td className="py-4 px-4 text-center">
                      <span
                        className={
                          row.readonly === "Allowed"
                            ? "rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700"
                            : "rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-500"
                        }
                      >
                        {row.readonly}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span
                        className={
                          row.guardrail === "Allowed"
                            ? "rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700"
                            : row.guardrail === "Opt-in only"
                            ? "rounded-full bg-purple-50 border border-purple-200 px-2.5 py-0.5 text-[11px] font-bold text-purple-700"
                            : "rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-500"
                        }
                      >
                        {row.guardrail}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-600">{row.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* DATA HANDLING & LOGGING */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-3xl border border-emerald-100 bg-emerald-50/40 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Data we collect</h2>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-base text-emerald-600 mt-0.5">check_circle</span>
                  <span>Campaign, ad set, creative, placement, and hourly spend metrics.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-base text-emerald-600 mt-0.5">check_circle</span>
                  <span>Conversion counts, frequency, CTR, and video hook/retention ratios.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-base text-emerald-600 mt-0.5">check_circle</span>
                  <span>Alert rules, CPA threshold settings, and action timestamps you configure.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-base text-emerald-600 mt-0.5">check_circle</span>
                  <span>Inquiry messages strictly on workspaces that opt into WhatsApp/IG qualification.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Data we never request</h2>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-base text-slate-500 mt-0.5">block</span>
                  <span>Meta account passwords or personal Facebook profile login credentials.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-base text-slate-500 mt-0.5">block</span>
                  <span>Credit card numbers, bank details, or billing-admin payment permissions.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-base text-slate-500 mt-0.5">block</span>
                  <span>Authority to publish new ads, alter creative assets, or raise spend caps.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-base text-slate-500 mt-0.5">block</span>
                  <span>Unrelated business pages or personal messages outside connected channels.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-purple-100 bg-[#FAF8FD] p-6">
              <h3 className="font-bold text-slate-900 mb-2">How to revoke access</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Open Meta Business Settings → Business Integrations / Apps → remove Growcin. Data syncing halts immediately on the next request cycle.
              </p>
            </div>
            <div className="rounded-2xl border border-purple-100 bg-[#FAF8FD] p-6">
              <h3 className="font-bold text-slate-900 mb-2">Action &amp; guardrail logs</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                When an opt-in CPA guardrail pauses an ad set, Growcin records the rule name, threshold breached, timestamp, and affected campaign ID for audit review.
              </p>
            </div>
            <div className="rounded-2xl border border-purple-100 bg-[#FAF8FD] p-6">
              <h3 className="font-bold text-slate-900 mb-2">Security contact &amp; deletion</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To report a vulnerability, request a data export, or permanently delete workspace records, write to{" "}
                <a href="mailto:support@growcin.com" className="text-[#A855F7] font-semibold hover:underline">
                  support@growcin.com
                </a>
                . See also our{" "}
                <Link href="/legal/privacy/" className="text-[#A855F7] font-semibold hover:underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECURITY FAQS */}
      <section className="py-20 bg-[#FAF8FD] border-t border-purple-100/60">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="text-center mb-14">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Security FAQs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
              Questions about access &amp; data safety
            </h2>
          </div>

          <div className="space-y-4">
            {SECURITY_FAQS.map((faq) => (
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
