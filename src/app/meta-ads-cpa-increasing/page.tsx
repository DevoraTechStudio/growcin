import type { Metadata } from "next"
import Link from "next/link"
import { StackedSignalLayers } from "@/components/marketing/VisualIllustrations"

export const metadata: Metadata = {
  title: "Why Is My Meta Ads CPA Increasing? Troubleshooting Guide",
  description:
    "Diagnose rising Meta Ads CPA by separating CPM, CTR, and conversion-rate shifts—with worked examples for sudden spikes vs gradual drift.",
  alternates: { canonical: "https://www.growcin.com/meta-ads-cpa-increasing/" },
}

const FACTORS = [
  { label: "Higher CPM", symptom: "Fewer impressions per dollar", causes: "Seasonal competition, narrower audiences, or internal overlap across active sets.", action: "Inspect overlap and confirm reach pool stays broad enough." },
  { label: "Lower CTR", symptom: "Viewers scroll past without clicking", causes: "Creative fatigue, stale opening hooks, or high frequency on cold audiences.", action: "Check frequency and 3-second hook hold together before rotating." },
  { label: "Lower CVR", symptom: "Clicks arrive, fewer become leads", causes: "Slow mobile pages, broken lead tags, form friction, or promise mismatch.", action: "Test mobile funnel live and verify pixel / CAPI event firing." },
]

const STEPS = [
  { n: "01", t: "Confirm tracking & attribution window", d: "Ensure Conversions API, pixel events, and attribution settings match the comparison period." },
  { n: "02", t: "Split CPM vs CTR vs CVR", d: "Run the two-period CPA calculator to pinpoint which multiplier moved furthest against you." },
  { n: "03", t: "Separate external vs account factors", d: "Holiday auctions and industry seasonality raise CPM broadly; falling CTR inside one ad set points to fatigue." },
  { n: "04", t: "Check hourly waste windows", d: "Verify whether rising spend shifted into zero-lead overnight hours." },
  { n: "05", t: "Inspect overlap & learning volume", d: "Check whether new ad sets started competing against winners or fell below 50 events/week." },
  { n: "06", t: "Apply one clean adjustment", d: "Fix the biggest driver only, then allow delivery to settle before judging the outcome." },
]

const FAQS = [
  {
    q: "Should I pause an ad set after one expensive day?",
    a: "Usually not. Compare rolling 7-day performance against your 28-day baseline and confirm sufficient lead volume before pausing—unless tracking broke or spend exceeded your guardrail cap.",
  },
  {
    q: "What distinguishes sudden spikes from CPA drift?",
    a: "Sudden spikes often signal tracking failures, page outages, or auction shocks. Gradual drift over 7–14 days usually reflects creative fatigue, audience saturation, or creeping overnight spend.",
  },
  {
    q: "Can external competition raise CPA even when ads stay healthy?",
    a: "Yes. Seasonal events, competitor promotions, and holidays temporarily lift CPM across an entire category. Separate CPM moves from CTR and CVR before scrapping winning creative.",
  },
  {
    q: "What is an acceptable CPL variance before taking action?",
    a: "That depends on your break-even CPL and volume. Small high-ticket accounts swing more daily than high-volume ecommerce—check your break-even cap inside our ROI calculator.",
  },
  {
    q: "How does Growcin catch rising CPA earlier?",
    a: "Growcin tracks rolling baselines continuously, confirms multi-day persistence, attaches the likely factor (CPM, CTR, or CVR), and ranks affected sets in one calm queue.",
  },
]

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Why Is My Meta Ads CPA Increasing? Troubleshooting Guide",
      url: "https://www.growcin.com/meta-ads-cpa-increasing/",
      author: { "@type": "Organization", name: "Growcin" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.growcin.com/" },
        { "@type": "ListItem", position: 2, name: "Why Is My CPA Increasing?", item: "https://www.growcin.com/meta-ads-cpa-increasing/" },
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

export default function MetaAdsCpaIncreasingPage() {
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
        <div className="container relative z-10 mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900 mb-6">
                CPA Troubleshooting
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-5">
                Why is my Meta ads{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  CPA increasing?
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-7">
                Rising cost per lead is always driven by one of three multipliers—CPM, CTR, or conversion rate. Separate the right cause before touching live ads.
              </p>
              <Link
                href="/meta-ads-cpa-calculator/"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-semibold text-sm shadow-md shadow-purple-500/20"
              >
                <span>Open CPA Factor Calculator</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
            <StackedSignalLayers />
          </div>
        </div>
      </section>

      {/* BODY */}
      <section className="py-10 pb-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl space-y-16">
          {/* Formula */}
          <div className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">The three multipliers behind CPA</h2>
            <p className="font-mono text-xs sm:text-sm bg-white border border-purple-100 rounded-xl p-4 my-4 text-purple-900">
              CPA = CPM ÷ (1,000 × CTR × Conversion Rate)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              {FACTORS.map((f) => (
                <div key={f.label} className="rounded-2xl bg-white border border-purple-100 p-6 flex flex-col gap-2.5">
                  <h3 className="text-lg font-bold text-slate-900">{f.label}</h3>
                  <p className="text-xs font-semibold text-[#A855F7] uppercase tracking-wider">{f.symptom}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{f.causes}</p>
                  <div className="mt-auto pt-3 border-t border-slate-100 text-xs font-semibold text-slate-800">
                    Next check: {f.action}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Worked Example */}
          <div className="rounded-3xl border border-purple-200/70 bg-gradient-to-br from-purple-50/60 via-white to-slate-50/60 p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <h2 className="text-2xl font-bold text-slate-900">Worked example: $15 → $22 CPL over two weeks</h2>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-white border border-purple-200 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-purple-700">
                Illustrative Example
              </span>
            </div>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
              A local services campaign holds a target max CPL of <strong>$18</strong>. Over 14 days, actual CPL slides from <strong>$15</strong> to <strong>$22</strong> (+46.7%). Checking each factor isolates the culprit:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <div className="rounded-2xl bg-white border border-slate-100 p-5">
                <p className="text-[11px] font-semibold uppercase text-slate-400">CPM Shift</p>
                <p className="text-2xl font-mono font-bold text-slate-900 mt-1">+4%</p>
                <p className="text-xs text-slate-500 mt-1">Normal auction wobble</p>
              </div>
              <div className="rounded-2xl bg-rose-50 border border-rose-200 p-5">
                <p className="text-[11px] font-semibold uppercase text-rose-600">CTR Shift</p>
                <p className="text-2xl font-mono font-bold text-rose-700 mt-1">−29%</p>
                <p className="text-xs text-rose-700 mt-1">Primary driver (fatigue)</p>
              </div>
              <div className="rounded-2xl bg-white border border-slate-100 p-5">
                <p className="text-[11px] font-semibold uppercase text-slate-400">CVR Shift</p>
                <p className="text-2xl font-mono font-bold text-slate-900 mt-1">−2%</p>
                <p className="text-xs text-slate-500 mt-1">Landing page still healthy</p>
              </div>
            </div>
          </div>

          {/* Overnight vs Drift */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-7">
              <h2 className="text-xl font-bold text-slate-900 mb-3">If CPA jumped overnight</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Check Events Manager, landing-page speed/uptime, recent site pushes, and policy flags first. Sudden vertical jumps rarely stem from creative fatigue alone.
              </p>
            </div>
            <div className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-7">
              <h2 className="text-xl font-bold text-slate-900 mb-3">If CPA climbed gradually</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Review rolling frequency, 3-second hook hold, internal overlap, and off-hour delivery share. Slow upward drift points toward compounding fatigue or saturation.
              </p>
            </div>
          </div>

          {/* 6 Steps */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Step-by-step triage order</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {STEPS.map((s) => (
                <div key={s.n} className="rounded-2xl bg-[#FAF8FD] border border-purple-100 p-6">
                  <span className="font-mono text-xs font-bold text-[#A855F7] block mb-2">STEP {s.n}</span>
                  <h3 className="text-base font-bold text-slate-900 mb-1.5">{s.t}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">Rising CPA FAQs</h2>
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
