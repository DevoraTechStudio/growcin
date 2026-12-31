import type { Metadata } from "next"
import Link from "next/link"
import { ReactiveVsStructuredVisual } from "@/components/marketing/VisualIllustrations"

export const metadata: Metadata = {
  title: "Why Meta Ads Lose Money — Complete Diagnosis Guide",
  description:
    "In-depth diagnostic guide to find silent Meta ad spend leaks: off-hour waste, CPA drift, creative fatigue, Ads Manager statuses, overlap, and triage cadence.",
  alternates: { canonical: "https://www.growcin.com/meta-ads-diagnosis/" },
}

const LEAK_CAUSES = [
  { num: "01", title: "Overnight & low-intent hours", desc: "Campaigns continue serving between 1 AM and 5 AM when buyers and sales reps are offline—quietly burning budget without conversions." },
  { num: "02", title: "Gradual CPA drift", desc: "A 5% daily creep stays invisible inside weekly snapshots until cost per lead finishes 30%–45% past target." },
  { num: "03", title: "Creative fatigue across narrow pools", desc: "High frequency paired with falling CTR and weaker 3-second video hold tells you prospects have tuned out the hook." },
  { num: "04", title: "Fragmented learning & overlap", desc: "Too many ad sets splitting a modest budget—or broad prospecting competing against warm retargeting—raises auction cost." },
]

const EARLY_SIGNALS = [
  { symptom: "Clicks steady, conversions drop to zero", likely: "Broken pixel, CAPI error, or landing-page form issue", urgency: "Immediate" },
  { symptom: "Frequency climbing + hook hold falling", likely: "Creative fatigue building inside current audience pool", urgency: "This week" },
  { symptom: "CPM rising sharply without offer changes", likely: "Seasonal competition or internal audience overlap", urgency: "Review soon" },
  { symptom: "High CTR on older segment, zero leads", likely: "Click-curious cohort wasting budget (needs isolation)", urgency: "Test / monitor" },
]

const META_STATUSES = [
  { status: "Learning Limited", meaning: "Not reaching ~50 optimization events/week inside 7 days. Consolidate ad sets or widen targeting." },
  { status: "Bid / Cost Cap Limited", meaning: "Delivery stalled because target caps sit too tight for current auction competition." },
  { status: "Creative Limited / Fatigue", meaning: "Cost per result drifting as audience sees the same creative too frequently." },
  { status: "Active (Healthy Spend, Low Quality)", meaning: "Status looks green, yet sales calls stall—requires downstream lead screening check." },
]

const CADENCE = [
  { tier: "Under $3,000 / mo", freq: "2× per week", focus: "Verify pixel tracking, trim dead hours, keep 1–2 consolidated ad sets." },
  { tier: "$3,000 – $15,000 / mo", freq: "Daily scan + weekly review", focus: "Watch 7d vs 28d CPA drift, queue fresh video hooks early, audit overlap." },
  { tier: "$15,000+ / mo or Agencies", freq: "Continuous queue + daily triage", focus: "Rank client accounts by spend at risk so buyers check highest-exposure sets first." },
]

const CHECKLIST = [
  "Verify pixel / Conversions API events match real leads and sales before editing ads",
  "Check hourly spend vs recorded conversions over the past 30 days",
  "Compare rolling 7-day CPL against your 28-day baseline",
  "Review frequency beside CTR and 3-second hook hold on every active video",
  "Confirm each ad set clears roughly 50 optimization events per week",
  "Exclude recent converters and warm video engagers from cold prospecting",
]

const FAQS = [
  {
    q: "How often should an agency audit client Meta accounts?",
    a: "Active client accounts benefit from daily automated anomaly checks for tracking drops and cost drift, paired with deeper creative and daypart reviews once or twice per week.",
  },
  {
    q: "Which metric should I inspect first when performance drops?",
    a: "Always verify conversion tracking and sample volume first—otherwise you risk rewriting creative when a broken form or tag caused the dip.",
  },
  {
    q: "Why do campaigns look healthy on Monday and fail by Friday?",
    a: "Because early warning signs like rising frequency, declining hook hold, and small daily CPL climbs accumulate silently between weekly snapshots.",
  },
  {
    q: "Can a read-only audit uncover wasted spend safely?",
    a: "Yes. Growcin reads 30 days of historical telemetry without requesting write access to edit budgets, copy, or targeting.",
  },
  {
    q: "What should I do after spotting three problems at once?",
    a: "Fix the largest spend-at-risk issue cleanly (for example, broken tracking or overnight zero-lead waste), then wait before adjusting creative or bids so learning remains readable.",
  },
]

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Why Meta Ads Lose Money — Complete Diagnosis Guide",
      url: "https://www.growcin.com/meta-ads-diagnosis/",
      author: { "@type": "Organization", name: "Growcin" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.growcin.com/" },
        { "@type": "ListItem", position: 2, name: "Meta Ads Diagnosis Guide", item: "https://www.growcin.com/meta-ads-diagnosis/" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
}

export default function MetaAdsDiagnosisPage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* HERO */}
      <section className="relative overflow-hidden pt-36 pb-14 lg:pt-44 lg:pb-16 bg-[linear-gradient(180deg,#FBF9FF_0%,#FFFFFF_75%,#FFFFFF_100%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 h-[650px] w-[1000px] -translate-x-1/2"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgba(168,85,247,0.14) 0%, rgba(168,85,247,0.04) 50%, rgba(168,85,247,0) 75%)",
          }}
        />
        <div className="container relative z-10 mx-auto px-6 max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900 mb-6">
            Diagnostic Guide
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-5">
            Where Meta ads lose money —{" "}
            <span className="font-serif-accent italic font-normal text-[#A855F7]">
              and how to catch it early
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            A repeatable framework for reading warning signals, verifying Ads Manager statuses, prioritizing accounts, and stopping budget leaks before the monthly client report arrives.
          </p>
        </div>
      </section>

      {/* BODY */}
      <section className="py-10 pb-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl space-y-16">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Four structural reasons Meta campaigns leak spend</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {LEAK_CAUSES.map((item) => (
                <div key={item.num} className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-7">
                  <span className="font-mono text-xs font-bold text-[#A855F7] block mb-2">LEAK {item.num}</span>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <ReactiveVsStructuredVisual />

          {/* Early Warning Matrix */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-5">Early warning signs &amp; urgency</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left border-collapse bg-white rounded-2xl border border-purple-100 overflow-hidden text-xs sm:text-sm">
                <thead>
                  <tr className="bg-purple-50/60 border-b border-purple-100 font-bold text-slate-700">
                    <th className="py-3.5 px-5">Symptom Seen</th>
                    <th className="py-3.5 px-5">Likely Cause</th>
                    <th className="py-3.5 px-4 text-center">Urgency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {EARLY_SIGNALS.map((row) => (
                    <tr key={row.symptom}>
                      <td className="py-3.5 px-5 font-semibold text-slate-900">{row.symptom}</td>
                      <td className="py-3.5 px-5 text-slate-600">{row.likely}</td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="shrink-0 whitespace-nowrap rounded-full bg-purple-50 border border-purple-100 px-2.5 py-0.5 text-[10px] font-bold text-purple-800">
                          {row.urgency}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Ads Manager Statuses */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Which Ads Manager statuses to check first</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {META_STATUSES.map((s) => (
                <div key={s.status} className="rounded-2xl border border-purple-100 bg-[#FAF8FD] p-6">
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">{s.status}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.meaning}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Review Cadence */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-5">How often to review each client account</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {CADENCE.map((c) => (
                <div key={c.tier} className="rounded-3xl bg-white border border-purple-100 p-6 shadow-xs">
                  <p className="font-mono text-xs font-bold text-[#A855F7] mb-1">{c.tier}</p>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{c.freq}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{c.focus}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Checklist */}
          <div className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-5">Six-point diagnosis checklist</h2>
            <ul className="space-y-3 text-sm sm:text-base text-slate-700">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-emerald-600 text-xl shrink-0 mt-0.5">check_circle</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/meta-ads-budget-calculator/" className="px-4 py-2 rounded-full bg-white border border-purple-200 text-xs font-bold text-purple-800 hover:bg-purple-50">
                Budget Calculator
              </Link>
              <Link href="/meta-ads-cpa-calculator/" className="px-4 py-2 rounded-full bg-white border border-purple-200 text-xs font-bold text-purple-800 hover:bg-purple-50">
                CPA Calculator
              </Link>
              <Link href="/guides/roi-calculator/" className="px-4 py-2 rounded-full bg-white border border-purple-200 text-xs font-bold text-purple-800 hover:bg-purple-50">
                ROI Calculator
              </Link>
              <Link href="/features/creative-fatigue-detection/" className="px-4 py-2 rounded-full bg-white border border-purple-200 text-xs font-bold text-purple-800 hover:bg-purple-50">
                Creative Fatigue Guide
              </Link>
            </div>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">Diagnosis FAQs</h2>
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
