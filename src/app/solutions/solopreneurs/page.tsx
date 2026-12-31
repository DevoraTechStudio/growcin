import type { Metadata } from "next"
import Link from "next/link"
import { SoloCalmMonitorCard } from "@/components/marketing/VisualIllustrations"

export const metadata: Metadata = {
  title: "Meta Ads Monitoring for Solopreneurs",
  description:
    "24/7 read-only Meta Ads monitoring, off-hour waste alerts, and opt-in CPA guardrails built for solo founders and lean operators.",
  alternates: {
    canonical: "https://www.growcin.com/solutions/solopreneurs/",
  },
}

const SOLO_FAQS = [
  {
    question: "Which plan fits a single brand best?",
    answer:
      "Start with the free read-only audit, then move to Entry ($89/mo) for ongoing monitoring on 1 Meta ad account without write permissions.",
  },
  {
    question: "Do I need technical skills to connect my ad account?",
    answer:
      "No. Link your account with standard read-only access in a few minutes—Growcin handles scoring and surfaces plain-English recommendations.",
  },
  {
    question: "Can I protect my budget without turning on auto-pause?",
    answer:
      "Yes. On Entry you receive alerts and fix recommendations only, keeping 100% of execution manual inside Meta Ads Manager.",
  },
  {
    question: "When should I upgrade to Starter or Agency?",
    answer:
      "Choose Starter ($161/mo) when you want opt-in CPA auto-pause across up to 3 accounts, or Agency ($549/mo) when you also need WhatsApp lead qualification.",
  },
]

export default function SolopreneursPage() {
  return (
    <div className="flex flex-col w-full overflow-x-clip">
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
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-sm mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
                  For Founders &amp; Operators
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                Stop babysitting{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  Meta Ads Manager
                </span>{" "}
                all week
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Growcin watches your single ad account for rising lead costs, tired videos, and overnight waste—so you can run your business without hiring an expensive retainer just to check dashboards.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
                >
                  <span>Run Free Read-Only Audit</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
                </a>
                <Link
                  href="/pricing/"
                  className="px-6 py-4 rounded-full border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                >
                  Entry Plan ($89/mo)
                </Link>
              </div>
            </div>

            <SoloCalmMonitorCard />
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7] block mb-2">
              Calm Operations
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Built to interrupt you only when it matters
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100/80">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">
                bedtime
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Spot Dead Overnight Spend</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                See which quiet hours consume budget with zero leads so you can schedule delivery around real buying times.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100/80">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">
                trending_up
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Catch Drift Early</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Spot creeping CPL and fading video hooks days before your monthly budget gets eaten up.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100/80">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">
                visibility
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Zero Retainer Lock-In</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Keep full control over your ad account in read-only mode on Entry ($89/mo)—no contracts or hidden fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WEEKEND PROTECTION */}
      <section className="py-20 bg-[#FAF8FD] border-y border-purple-100/60">
        <div className="container mx-auto max-w-5xl px-6">
          <div className="rounded-3xl bg-white border border-purple-100 p-8 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                Clear summaries instead of ten confusing charts
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every alert tells you what moved, the supporting reason, and one focused next edit to apply when you open Ads Manager.
              </p>
            </div>
            <div className="rounded-2xl bg-[#FAF8FD] border border-purple-100 p-5 space-y-2 text-xs">
              <p className="font-mono font-bold text-[#A855F7]">WEEKLY BRIEF EXAMPLE</p>
              <p className="text-slate-800 font-semibold">1. Trim 1 AM–5 AM window ($0 leads logged)</p>
              <p className="text-slate-700">2. Rotate Reel #2 hook (frequency 3.6x, CTR falling)</p>
              <p className="text-slate-700">3. Hold changes on Search retargeting (healthy)</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-4xl px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Solopreneur FAQs</h2>
          </div>
          <div className="space-y-4">
            {SOLO_FAQS.map((faq) => (
              <div key={faq.question} className="p-6 rounded-2xl bg-[#FAF8FD] border border-purple-100/70">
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
