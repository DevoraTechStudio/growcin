import type { Metadata } from "next"
import Link from "next/link"
import { FeatureOrbitGraphic } from "@/components/marketing/VisualIllustrations"

export const metadata: Metadata = {
  title: "Media Audit Guide — Score Meta Ad Creatives Before Scaling",
  description:
    "Practical media audit rubric for Meta Ads: evaluate 3-second hook hold, ThruPlay retention, CTR trend, fresh-viewer share, and creative refresh priority.",
  alternates: { canonical: "https://www.growcin.com/guides/media-audit/" },
}

const RUBRIC = [
  { metric: "3-Second Hook Hold", goal: "25%–30%+", note: "Measures whether opening visuals earn immediate attention while scrolling." },
  { metric: "ThruPlay Retention", goal: "12%–18%+", note: "Shows whether viewers stay engaged past the opening promise into the offer." },
  { metric: "Link CTR Trend", goal: "Steady vs baseline", note: "Compare multi-day rolling averages rather than judging one quiet afternoon." },
  { metric: "First-Time Viewer Share", goal: "70%+ (cold)", note: "Flags when an audience pool runs out of fresh prospects who haven't seen the ad." },
]

const DIAGNOSTIC_MATRIX = [
  { pattern: "Low hook hold + strong conversion rate", diagnosis: "Great offer, weak opening frame", action: "Test 3 new first-3-second hooks; keep body & CTA intact." },
  { pattern: "Strong hook hold + weak CTR", diagnosis: "Scroll-stopping visual, unclear promise", action: "Clarify value proposition and match headline to buyer pain." },
  { pattern: "High CTR + low lead completion", diagnosis: "Ad-to-page mismatch or form friction", action: "Tighten landing-page headline speed and trim form fields." },
  { pattern: "All metrics strong + rising frequency", diagnosis: "Early saturation building", action: "Queue backup creatives now before CPA spikes." },
]

const FAQS = [
  { q: "Are these video retention benchmarks universal?", a: "No—use them as illustrative starting targets. Always judge each new creative against your own historical winners inside the same vertical and placement." },
  { q: "How many creatives should I test inside one ad set?", a: "Most lean budgets perform best with 3–5 distinct concepts or hook variations rather than 15 nearly identical edits that dilute learning spend." },
  { q: "Can static images still outperform video?", a: "Yes. Clear offer-led statics and comparison cards frequently convert cold B2B and local buyers efficiently alongside Reels." },
  { q: "How often should an agency run a media audit?", a: "Check hook/fatigue signals weekly on active accounts and run a full 30-day creative scorecard before scaling monthly budgets." },
]

export default function MediaAuditGuidePage() {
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
                Creative &amp; Media Audit
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-5">
                Audit ad creatives{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  before scaling spend
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-7">
                Combine hook hold, retention, click trend, and fresh-viewer reach into one scorecard so your team doubles down on winners instead of guessing.
              </p>
              <Link
                href="/features/creative-fatigue-detection/"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-semibold text-sm shadow-md"
              >
                <span>See Fatigue Detection</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
            <FeatureOrbitGraphic />
          </div>
        </div>
      </section>

      <section className="py-10 pb-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl space-y-16">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Core creative audit benchmarks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {RUBRIC.map((item) => (
                <div key={item.metric} className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-slate-900">{item.metric}</h3>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-white border border-purple-200 px-2.5 py-0.5 text-[10px] font-bold text-purple-700">
                      {item.goal}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Ranges are illustrative starting points—always compare creatives against your own historical account averages.
            </p>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-5">Creative diagnostic matrix</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left border-collapse bg-white rounded-2xl border border-purple-100 overflow-hidden text-xs sm:text-sm">
                <thead>
                  <tr className="bg-purple-50/60 border-b border-purple-100 font-bold text-slate-700">
                    <th className="py-3.5 px-5">Pattern Observed</th>
                    <th className="py-3.5 px-5">Diagnosis</th>
                    <th className="py-3.5 px-5">Recommended Edit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {DIAGNOSTIC_MATRIX.map((row) => (
                    <tr key={row.pattern}>
                      <td className="py-3.5 px-5 font-semibold text-slate-900">{row.pattern}</td>
                      <td className="py-3.5 px-5 text-slate-600">{row.diagnosis}</td>
                      <td className="py-3.5 px-5 text-purple-900 font-medium">{row.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">Media Audit FAQs</h2>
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
