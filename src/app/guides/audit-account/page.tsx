import type { Metadata } from "next"
import Link from "next/link"
import { StackedSignalLayers } from "@/components/marketing/VisualIllustrations"

export const metadata: Metadata = {
  title: "Audit Account Guide — How to Audit Meta Ads Read-Only",
  description:
    "Complete 6-step guide to auditing a Meta Ads account safely: tracking verification, daypart waste, learning funding, creative fatigue, overlap, and red flags.",
  alternates: { canonical: "https://www.growcin.com/guides/audit-account/" },
}

const AUDIT_STEPS = [
  { num: "01", title: "Verify event tracking", desc: "Confirm pixel and Conversions API events match real leads and sales before trusting CPL trends." },
  { num: "02", title: "Map hourly spend vs results", desc: "Pull 30 days of hourly breakdowns to expose quiet overnight hours burning budget without conversions." },
  { num: "03", title: "Check learning-phase funding", desc: "Confirm active ad sets clear roughly 50 optimization events weekly instead of fragmenting small budgets." },
  { num: "04", title: "Audit creative decay", desc: "Review frequency, CTR trend, and 3-second hook hold side by side to rank which ads need fresh openings." },
  { num: "05", title: "Spot internal overlap", desc: "Exclude recent converters and warm video viewers from cold prospecting so campaigns stop competing." },
  { num: "06", title: "Rank one clean fix", desc: "Address the highest spend-at-risk leak first and hold other edits steady until delivery settles." },
]

const RED_FLAGS = [
  { flag: "Spend spread across 6+ tiny ad sets", impact: "Stuck in Learning Limited", fix: "Consolidate audiences so winners gather weekly signal." },
  { flag: "20%+ budget spent between 1 AM–5 AM", impact: "Zero-lead overnight drain", fix: "Move pacing to active buying hours on lifetime budget." },
  { flag: "High CTR, zero downstream sales", impact: "Curiosity clicks or broken form", fix: "Audit Events Manager and screen leads with WhatsApp." },
  { flag: "Frequent daily budget edits", impact: "Constant learning resets", fix: "Batch changes and judge results across multi-day windows." },
]

const FAQS = [
  { q: "How much history do I need for a meaningful Meta Ads audit?", a: "Thirty days of active spend gives enough hourly, creative, and rolling-baseline data to catch recurring waste patterns without cherry-picking one noisy week." },
  { q: "Is a read-only audit safe for client accounts?", a: "Yes. Read-only access cannot alter budgets, publish ads, or edit targeting—making it ideal for onboarding reviews and agency prospect audits." },
  { q: "What is the biggest mistake teams make after an audit?", a: "Changing five settings at once. Pick the single highest-impact leak first so results stay measurable." },
  { q: "How long does the Growcin free audit take?", a: "Once submitted, you receive a ranked 30-day diagnostic report highlighting waste, drift, and fatigue priorities within 24 hours." },
]

export default function AuditAccountGuidePage() {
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
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900 mb-6">
                Account Audit Guide
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-5">
                How to audit a Meta ad account{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  in six clean steps
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-7">
                Run a calm, read-only diagnostic on your last 30 days of spend—spotting structural leaks and red flags before touching a single live budget.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-semibold text-sm shadow-md"
                >
                  <span>Start Free Read-Only Audit</span>
                  <span className="material-symbols-outlined text-base">arrow_forward</span>
                </a>
                <Link href="/#sample-audit" className="px-6 py-3.5 rounded-full border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50">
                  See Sample Audit
                </Link>
              </div>
            </div>
            <StackedSignalLayers />
          </div>
        </div>
      </section>

      <section className="py-10 pb-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl space-y-16">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8">The 6-step read-only audit sequence</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {AUDIT_STEPS.map((s) => (
                <div key={s.num} className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-7">
                  <span className="font-mono text-xs font-bold text-[#A855F7] block mb-2">STEP {s.num}</span>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-5">Common red flags we catch immediately</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left border-collapse bg-white rounded-2xl border border-purple-100 overflow-hidden text-xs sm:text-sm">
                <thead>
                  <tr className="bg-purple-50/60 border-b border-purple-100 font-bold text-slate-700">
                    <th className="py-3.5 px-5">Red Flag</th>
                    <th className="py-3.5 px-5">Hidden Impact</th>
                    <th className="py-3.5 px-5">First Fix</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {RED_FLAGS.map((r) => (
                    <tr key={r.flag}>
                      <td className="py-3.5 px-5 font-semibold text-slate-900">{r.flag}</td>
                      <td className="py-3.5 px-5 text-rose-700 font-medium">{r.impact}</td>
                      <td className="py-3.5 px-5 text-slate-600">{r.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/meta-ads-budget-calculator/" className="px-4 py-2 rounded-full bg-purple-50 border border-purple-100 text-xs font-bold text-purple-800 hover:bg-purple-100">Budget Planner &rarr;</Link>
            <Link href="/guides/roi-calculator/" className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-purple-300">ROI Calculator</Link>
            <Link href="/guides/media-audit/" className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-purple-300">Media Audit Guide</Link>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">Audit Guide FAQs</h2>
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
