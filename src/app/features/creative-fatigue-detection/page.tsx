import type { Metadata } from "next"
import Link from "next/link"
import { FeatureOrbitGraphic } from "@/components/marketing/VisualIllustrations"

export const metadata: Metadata = {
  title: "Creative Fatigue Detection for Meta Ads",
  description:
    "Detect Meta ad creative fatigue early by reading frequency, CTR decline, 3-second hook hold, and first-time viewer share together—with refresh playbooks.",
  alternates: { canonical: "https://www.growcin.com/features/creative-fatigue-detection/" },
}

const SIGNALS = [
  { name: "Frequency Trend", desc: "Measures repeat exposure per user. Helpful as a watch signal—never proof of fatigue by itself without declining response." },
  { name: "CTR Movement", desc: "Tracks whether link click rate slides across consecutive days relative to each ad's own baseline." },
  { name: "3-Second Hook Hold", desc: "Catches viewers scrolling past your opening frame faster before total lead counts collapse." },
  { name: "First-Time Viewer Share", desc: "Shows how quickly your active audience runs out of fresh prospects who haven't seen the ad yet." },
]

const FORMAT_COMPARE = [
  { format: "Short-Form Video / Reels", earliest: "3-second hook hold falls first", refresh: "Swap opening 2–3 seconds & headline while keeping proven body offer." },
  { format: "Static Image / Carousel", earliest: "CTR slides + frequency climbs", refresh: "Test fresh visual contrast, new proof card, or updated angle." },
  { format: "Warm Retargeting", earliest: "CPL creeps past cap despite steady CTR", refresh: "Cap frequency, expand lookback window, or rotate social-proof asset." },
]

const DECISION_STATES = [
  { status: "Maintain", tone: "emerald", desc: "Frequency drifting slightly upward while CTR and CPA stay within target—leave untouched to keep learning steady." },
  { status: "Prepare Refresh", tone: "amber", desc: "Hook hold and first-time viewer share softening—brief fresh opening variants now before costs jump." },
  { status: "Rotate / Pause", tone: "rose", desc: "Rising frequency aligned with falling CTR and sustained CPL drift—rotate new creative cleanly." },
]

const FAQS = [
  {
    q: "What frequency number proves an ad is fatigued?",
    a: "There is no universal cutoff. Cold prospecting often softens past 2.5x–3.0x when paired with falling CTR, while tight warm retargeting audiences can convert profitably at higher exposure.",
  },
  {
    q: "Should I replace the entire video or just the opening hook?",
    a: "If 3-second hook hold drops while ThruPlay completion and conversion rate stay solid, producing 2–3 new opening hooks recovers efficiency faster than reshooting the entire ad.",
  },
  {
    q: "How do I avoid resetting Meta's learning phase during refreshes?",
    a: "Add fresh variations beside the weakening creative and phase budget gradually rather than deleting active ad sets overnight.",
  },
  {
    q: "Why does Growcin read four metrics instead of frequency alone?",
    a: "Single-metric alerts cause false alarms. Combining exposure, engagement, video hold, and fresh-viewer share ensures fatigue warnings reflect real audience burnout.",
  },
  {
    q: "Does Growcin swap my creatives automatically?",
    a: "No. Fatigue briefs explain the signal decay and recommend whether to maintain, prep refreshes, or rotate—your team applies edits inside Ads Manager.",
  },
]

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.growcin.com/" },
        { "@type": "ListItem", position: 2, name: "Features", item: "https://www.growcin.com/features/" },
        { "@type": "ListItem", position: 3, name: "Creative Fatigue Detection", item: "https://www.growcin.com/features/creative-fatigue-detection/" },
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

export default function CreativeFatigueDetectionPage() {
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
                Feature Deep Dive
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-5">
                Creative fatigue detection{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  before CPA climbs
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-7">
                Stop guessing off frequency alone. Growcin pairs exposure, click decay, 3-second hook hold, and fresh-viewer share to flag fading ads early.
              </p>
              <a
                href="https://forms.gle/36tzEAi9VzfcBD9EA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-semibold text-sm shadow-md shadow-purple-500/20"
              >
                <span>Scan Active Creatives Free</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
            </div>
            <FeatureOrbitGraphic />
          </div>
        </div>
      </section>

      {/* BODY */}
      <section className="py-10 pb-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl space-y-16">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Four signals read together</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {SIGNALS.map((s) => (
                <div key={s.name} className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-7">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{s.name}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Format Differences */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-5">How fatigue shows up across ad formats</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left border-collapse bg-white rounded-2xl border border-purple-100 overflow-hidden text-xs sm:text-sm">
                <thead>
                  <tr className="bg-purple-50/60 border-b border-purple-100 font-bold text-slate-700">
                    <th className="py-3.5 px-5">Format</th>
                    <th className="py-3.5 px-5">Earliest Warning Sign</th>
                    <th className="py-3.5 px-5">Fastest Refresh Move</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {FORMAT_COMPARE.map((r) => (
                    <tr key={r.format}>
                      <td className="py-3.5 px-5 font-bold text-slate-900">{r.format}</td>
                      <td className="py-3.5 px-5 text-slate-600">{r.earliest}</td>
                      <td className="py-3.5 px-5 text-slate-700">{r.refresh}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Decision Matrix */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Maintain, prepare refresh, or rotate</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DECISION_STATES.map((d) => (
                <div
                  key={d.status}
                  className={
                    d.tone === "emerald"
                      ? "rounded-3xl border border-emerald-200 bg-emerald-50/40 p-7"
                      : d.tone === "amber"
                      ? "rounded-3xl border border-amber-200 bg-amber-50/40 p-7"
                      : "rounded-3xl border border-rose-200 bg-rose-50/40 p-7"
                  }
                >
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{d.status}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/guides/media-audit/" className="px-4 py-2 rounded-full bg-purple-50 border border-purple-100 text-xs font-bold text-purple-800 hover:bg-purple-100">
              Media Audit Guide &rarr;
            </Link>
            <Link href="/meta-ads-cpa-calculator/" className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-purple-300">
              CPA Calculator
            </Link>
            <Link href="/features/" className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-purple-300">
              All Features
            </Link>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">Creative fatigue FAQs</h2>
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
