import type { Metadata } from "next"
import Link from "next/link"
import { LayeredGlassBadge } from "@/components/marketing/VisualIllustrations"

export const metadata: Metadata = {
  title: "Ad Sentinel Guide — Continuous Meta Ads Monitoring & Guardrails",
  description:
    "How continuous Meta Ads surveillance protects budgets from CPA spikes, tracking failures, overnight waste, and low-intent lead leaks—read-only by default.",
  alternates: { canonical: "https://www.growcin.com/guides/ad-sentinel/" },
}

const WATCH_LIST = [
  { icon: "trending_up", title: "CPA & CPL Drift", desc: "Flags consecutive multi-day climbs past your rolling baseline before budgets compound waste." },
  { icon: "sensors_off", title: "Zero-Lead Tracking Drops", desc: "Alerts when clicks and spend keep flowing while recorded conversions suddenly flatten." },
  { icon: "bedtime", title: "Overnight Dead Spend", desc: "Spots recurring low-intent windows consuming daily budget with zero inquiries." },
  { icon: "pause_circle", title: "Opt-In Pause Guardrails", desc: "Starter & Agency plans let you switch on logged threshold pauses when you want automated stops." },
]

const SCOPES = [
  { mode: "Free Audit & Entry", scope: "Strictly Read-Only", detail: "Monitors anomalies, scores risks, and delivers three-part briefs. Cannot edit budgets, copy, or targeting." },
  { mode: "Starter & Agency", scope: "Opt-In CPA Pause", detail: "Optionally pauses an ad set breaching your chosen max CPA cap—every action is logged with timestamp." },
  { mode: "Agency Lead Screening", scope: "WhatsApp / IG Module", detail: "Screens inbound inquiries before sales calls so teams stop paying for empty clicks and unqualified forms." },
]

const FAQS = [
  { q: "Does continuous monitoring spam my inbox with minor dips?", a: "No. Growcin checks rolling baseline divergence, multi-day persistence, and minimum lead volume before surfacing an alert." },
  { q: "How does monitoring help prevent junk leads?", a: "When paired with WhatsApp or Instagram qualification on Agency plans, teams see which ad sets generate qualified conversations versus unresponsive form submissions." },
  { q: "Can I keep Ad Sentinel purely read-only forever?", a: "Yes. Opt-in pause guardrails remain off unless you intentionally switch them on." },
  { q: "What happens if an opt-in guardrail pauses an ad set?", a: "Growcin writes a clear timestamped log showing the rule name, threshold crossed, and affected campaign ID, and you retain full override control in Ads Manager." },
]

export default function AdSentinelGuidePage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <section className="relative overflow-hidden pt-36 pb-14 lg:pt-44 lg:pb-16 bg-[linear-gradient(180deg,#FBF9FF_0%,#FFFFFF_75%,#FFFFFF_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[650px] w-[1000px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0.04) 50%, rgba(168,85,247,0) 75%)",
          }}
        />
        <div className="container relative z-10 mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-900 mb-6">
                Continuous Surveillance
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-5">
                Ad Sentinel:{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  catch campaign leaks early
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-7">
                Protect ad spend from silent tracking failures, overnight waste, creeping CPA, and low-intent leads—read-only by default with opt-in guardrails when you want them.
              </p>
              <Link
                href="/platform/#pipeline"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-semibold text-sm shadow-md"
              >
                <span>View 8-Stage Pipeline</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
            <LayeredGlassBadge icon="shield" accent="emerald" label="24/7 Watch" />
          </div>
        </div>
      </section>

      <section className="py-10 pb-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl space-y-16">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8">What continuous monitoring watches for you</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {WATCH_LIST.map((item) => (
                <div key={item.title} className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-7">
                  <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-3">{item.icon}</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Permission scopes stay crystal clear</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SCOPES.map((s) => (
                <div key={s.mode} className="rounded-3xl bg-white border border-purple-100 p-6 shadow-xs">
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-purple-50 border border-purple-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-purple-800 inline-block mb-3">
                    {s.scope}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{s.mode}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/security/" className="px-4 py-2 rounded-full bg-purple-50 border border-purple-100 text-xs font-bold text-purple-800 hover:bg-purple-100">Security &amp; Permissions &rarr;</Link>
            <Link href="/guides/roi-calculator/" className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-purple-300">ROI Calculator</Link>
            <Link href="/platform/whatsapp-integration/" className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-purple-300">WhatsApp Screening</Link>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">Ad Sentinel FAQs</h2>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <div key={f.q} className="rounded-2xl bg-[#FAF8FD] border border-purple-100/70 p-6">
                  <h3 className="text-base font-bold text-slate-900 mb-2">{f.q}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
