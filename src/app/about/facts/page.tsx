import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Growcin Fact Sheet",
  description:
    "Official product definition, published USD pricing, permission model, supported channels, and reference links for Growcin.",
  alternates: { canonical: "https://www.growcin.com/about/facts/" },
}

const PUBLISHED_PLANS = [
  { name: "Free Audit", monthly: "$0", annual: "—", accounts: "1 Meta ad account", scope: "Strictly read-only", seats: "1 seat" },
  { name: "Entry", monthly: "$89/mo", annual: "$1,068/yr (12 mo)", accounts: "1 Meta ad account", scope: "Strictly read-only", seats: "1 seat" },
  { name: "Starter", monthly: "$161/mo", annual: "$1,932/yr (12 mo)", accounts: "3 Meta ad accounts", scope: "Opt-in CPA pause", seats: "2 seats" },
  { name: "Agency", monthly: "$549/mo", annual: "$6,588/yr (12 mo)", accounts: "15 Meta ad accounts", scope: "Opt-in CPA pause + WhatsApp", seats: "10 seats" },
  { name: "Enterprise", monthly: "Custom", annual: "Custom", accounts: "Unlimited", scope: "Custom permissions & SSO", seats: "Unlimited / Custom" },
]

export default function FactSheetPage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* HERO */}
      <section className="relative overflow-hidden pt-36 pb-14 lg:pt-48 lg:pb-16 bg-[linear-gradient(180deg,#FBF9FF_0%,#FFFFFF_75%,#FFFFFF_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[700px] w-[1100px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0.04) 50%, rgba(168,85,247,0) 75%)",
          }}
        />
        <div className="container relative z-10 mx-auto px-6 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1.5 shadow-sm mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
              Canonical Reference
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1] mb-5">
            Growcin Fact Sheet
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            A concise, structured summary of what Growcin builds, how account permissions work, published pricing in USD, and official web channels.
          </p>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-12 pb-24 bg-white">
        <div className="container mx-auto px-6 max-w-4xl space-y-12">
          {/* Core Definition */}
          <div className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Core Product Definition</h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              <strong>Growcin</strong> is a Meta Ads monitoring and campaign diagnostics platform built for performance agencies, D2C brands, and service businesses. It connects read-only to Facebook and Instagram ad accounts to surface CPA drift, creative fatigue, off-hour spend waste, and audience overlap—ranked by budget exposure. Higher tiers optionally add opt-in CPA pause guardrails and AI lead qualification across WhatsApp, Instagram DMs, website chat, and email.
            </p>
          </div>

          {/* Core Capabilities vs Optional Modules */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Monitoring vs Optional Messaging Modules</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-6">
                <h3 className="font-bold text-slate-900 mb-2">Core (Read-Only on Free &amp; Entry)</h3>
                <ul className="space-y-2 text-slate-700">
                  <li>&bull; 30-day Meta ad account audit</li>
                  <li>&bull; Rolling CPA drift detection</li>
                  <li>&bull; Creative fatigue &amp; hook-hold scoring</li>
                  <li>&bull; Dayparting &amp; off-hour spend checks</li>
                  <li>&bull; Audience overlap warnings (Starter+)</li>
                  <li>&bull; Three-part decision briefs</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-purple-100 bg-purple-50/40 p-6">
                <h3 className="font-bold text-slate-900 mb-2">Optional Paid Modules</h3>
                <ul className="space-y-2 text-slate-700">
                  <li>&bull; Opt-in CPA auto-pause guardrails (Starter+)</li>
                  <li>&bull; Budget shift recommendations (Agency+)</li>
                  <li>&bull; Dedicated WhatsApp numbers &amp; AI chats (Agency+)</li>
                  <li>&bull; Instagram DM &amp; lead-form follow-up (Agency+)</li>
                  <li>&bull; Shared lead inbox, CRM sync &amp; API (Agency+)</li>
                  <li>&bull; White-label client reports (Agency+)</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Identity & Official Channels */}
          <div className="rounded-3xl border border-purple-100 bg-white overflow-hidden">
            <div className="bg-purple-50/60 px-6 py-4 border-b border-purple-100">
              <h2 className="text-xl font-bold text-slate-900">Identity &amp; Official Channels</h2>
            </div>
            {/* TODO: Add registered legal entity name, postal address, and founder bio once confirmed */}
            <dl className="divide-y divide-slate-100 text-sm">
              <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-semibold text-slate-500">Product Name</dt>
                <dd className="sm:col-span-2 text-slate-900 font-medium">Growcin</dd>
              </div>
              <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-semibold text-slate-500">Official Website</dt>
                <dd className="sm:col-span-2">
                  <Link href="/" className="text-[#A855F7] font-medium hover:underline">
                    https://www.growcin.com/
                  </Link>
                </dd>
              </div>
              <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-semibold text-slate-500">Support Email</dt>
                <dd className="sm:col-span-2">
                  <a href="mailto:support@growcin.com" className="text-[#A855F7] font-medium hover:underline">
                    support@growcin.com
                  </a>
                </dd>
              </div>
              <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-semibold text-slate-500">Service Regions</dt>
                <dd className="sm:col-span-2 text-slate-900">Gujarat, India &amp; Global</dd>
              </div>
              <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-semibold text-slate-500">Social Profiles</dt>
                <dd className="sm:col-span-2 flex flex-wrap gap-4">
                  <a href="https://www.instagram.com/growcin.ai/" target="_blank" rel="noopener noreferrer" className="text-[#A855F7] hover:underline">
                    Instagram (@growcin.ai)
                  </a>
                  <a href="https://www.linkedin.com/company/devora-tech-studio" target="_blank" rel="noopener noreferrer" className="text-[#A855F7] hover:underline">
                    LinkedIn
                  </a>
                </dd>
              </div>
              <div className="px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="font-semibold text-slate-500">Security &amp; Methodology</dt>
                <dd className="sm:col-span-2 flex flex-wrap gap-4">
                  <Link href="/security/" className="text-[#A855F7] hover:underline">Security &amp; Permissions</Link>
                  <Link href="/methodology/" className="text-[#A855F7] hover:underline">Methodology</Link>
                  <Link href="/legal/privacy/" className="text-[#A855F7] hover:underline">Privacy Policy</Link>
                </dd>
              </div>
            </dl>
          </div>

          {/* Published Pricing Table */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Published Plans &amp; Pricing (USD)</h2>
            <p className="text-sm text-slate-600 mb-4">
              Prices exclude applicable taxes or GST. Annual invoices bill 12 full monthly cycles upfront at the standard monthly rate (no promotional free months).
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left border-collapse bg-white rounded-2xl border border-purple-100 overflow-hidden text-xs sm:text-sm">
                <thead>
                  <tr className="bg-purple-50/60 border-b border-purple-100 font-bold text-slate-700">
                    <th className="py-3.5 px-4">Plan</th>
                    <th className="py-3.5 px-4">Monthly</th>
                    <th className="py-3.5 px-4">Annual Invoice</th>
                    <th className="py-3.5 px-4">Ad Accounts</th>
                    <th className="py-3.5 px-4">Access Scope</th>
                    <th className="py-3.5 px-4">Seats</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {PUBLISHED_PLANS.map((plan) => (
                    <tr key={plan.name}>
                      <td className="py-3.5 px-4 font-bold text-slate-900">{plan.name}</td>
                      <td className="py-3.5 px-4 font-mono">{plan.monthly}</td>
                      <td className="py-3.5 px-4 font-mono">{plan.annual}</td>
                      <td className="py-3.5 px-4">{plan.accounts}</td>
                      <td className="py-3.5 px-4">{plan.scope}</td>
                      <td className="py-3.5 px-4">{plan.seats}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs text-slate-400">
            Last reviewed: December 2026 &middot; Growcin
          </p>
        </div>
      </section>
    </div>
  )
}
