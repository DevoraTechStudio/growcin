"use client"

import * as React from "react"
import Link from "next/link"

const HELP_TOPICS = [
  {
    category: "Getting Started",
    q: "How do I start a free Meta Ads audit?",
    a: "Click Free Audit anywhere on the site to share your details. Audits are strictly read-only with no credit card required and zero edits to live campaigns.",
  },
  {
    category: "Getting Started",
    q: "Can a media buyer link a client account?",
    a: "Yes. Any team member with standard view/analyst access inside Meta Business Manager can connect an account for read-only diagnostics.",
  },
  {
    category: "Permissions & Safety",
    q: "Can Growcin pause or edit ads automatically?",
    a: "Free audits and Entry ($89/mo) are strictly read-only. Optional CPA pause guardrails exist on Starter ($161/mo) and Agency ($549/mo) and only trigger if you enable them yourself.",
  },
  {
    category: "Permissions & Safety",
    q: "How do I revoke Growcin access?",
    a: "Open Meta Business Settings → Business Integrations / Apps and remove Growcin. Syncing stops immediately.",
  },
  {
    category: "Billing & Plans",
    q: "How does annual billing work?",
    a: "Annual invoices cover 12 full monthly cycles upfront at the standard published monthly rate ($1,068 Entry, $1,932 Starter, $6,588 Agency), excluding taxes/GST.",
  },
  {
    category: "Billing & Plans",
    q: "Are Meta WhatsApp conversation fees included?",
    a: "No. Agency covers software and up to 3,000 AI qualification chats/mo; official Meta conversation charges are billed directly by Meta.",
  },
]

export default function HelpCenterPage() {
  const [query, setQuery] = React.useState("")
  const filtered = HELP_TOPICS.filter((item) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      item.q.toLowerCase().includes(q) ||
      item.a.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    )
  })

  return (
    <div className="flex flex-col w-full overflow-hidden">
      <section className="relative overflow-hidden pt-36 pb-12 lg:pt-44 lg:pb-14 bg-[linear-gradient(180deg,#FBF9FF_0%,#FFFFFF_75%,#FFFFFF_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[650px] w-[1000px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0.04) 50%, rgba(168,85,247,0) 75%)",
          }}
        />
        <div className="container relative z-10 mx-auto px-6 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900 mb-6">
            Help Center
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-5">
            How can we help?
          </h1>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search audits, guardrails, billing, permissions..."
            className="w-full max-w-xl mx-auto rounded-full border border-purple-200 bg-white px-6 py-3.5 text-sm text-slate-900 placeholder-slate-400 shadow-sm focus:outline-none focus:border-[#A855F7]"
          />
        </div>
      </section>

      <section className="py-10 pb-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl space-y-10">
          <div className="space-y-4">
            {filtered.length > 0 ? (
              filtered.map((item) => (
                <div key={item.q} className="rounded-2xl border border-purple-100 bg-[#FAF8FD] p-6">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#A855F7] block mb-1">
                    {item.category}
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-2">{item.q}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
                </div>
              ))
            ) : (
              <p className="text-center text-sm text-slate-500 py-8">
                No matching answers found. Reach out directly below.
              </p>
            )}
          </div>

          <div className="rounded-3xl bg-slate-900 text-white p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-xl font-bold mb-1">Still need a hand?</h2>
              <p className="text-sm text-slate-300">Message us on WhatsApp or email support@growcin.com.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/918866314513?text=Hi%20Growcin%20Support%2C%20I%20need%20help."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 text-white text-xs font-bold hover:bg-emerald-600"
              >
                <span className="material-symbols-outlined text-base">chat</span>
                <span>WhatsApp Support</span>
              </a>
              <Link
                href="/docs/"
                className="px-5 py-2.5 rounded-full border border-white/25 text-white text-xs font-bold hover:bg-white/10"
              >
                Browse Docs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
