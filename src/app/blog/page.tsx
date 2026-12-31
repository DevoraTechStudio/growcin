import type { Metadata } from "next"
import Link from "next/link"
import { StackedSignalLayers } from "@/components/marketing/VisualIllustrations"

export const metadata: Metadata = {
  title: "Guides, Tools & Resources",
  description:
    "Practical Meta Ads guides, diagnostic checklists, free budget and CPA calculators, and platform walkthroughs from Growcin.",
  alternates: { canonical: "https://www.growcin.com/blog/" },
}

const GUIDES = [
  {
    tag: "Diagnostic Guide",
    title: "Where Meta ads lose money — and how to catch it early",
    desc: "Four structural leaks, a Monday 3-account triage example, and a 6-point diagnostic checklist.",
    href: "/meta-ads-diagnosis/",
    cta: "Read guide",
  },
  {
    tag: "Troubleshooting",
    title: "Why is my Meta ads CPA increasing?",
    desc: "Separate CPM, CTR, and conversion-rate shifts—plus how to handle sudden spikes vs gradual drift.",
    href: "/meta-ads-cpa-increasing/",
    cta: "Read guide",
  },
  {
    tag: "Feature Deep Dive",
    title: "Creative fatigue detection before CPA climbs",
    desc: "Read frequency, CTR decline, 3-second hook hold, and fresh-viewer share together as one signal.",
    href: "/features/creative-fatigue-detection/",
    cta: "Read deep dive",
  },
  {
    tag: "Tool Comparison",
    title: "Smartly.io alternatives compared honestly",
    desc: "Eight paid-social platforms mapped by primary focus, best fit, and monitoring vs creative automation.",
    href: "/smartly-alternative/",
    cta: "See comparison",
  },
  {
    tag: "Methodology",
    title: "How Growcin detects drift, fatigue & waste",
    desc: "Definitions, rolling 7-day vs 28-day baselines, alert gatekeeping, and worked calculations.",
    href: "/methodology/",
    cta: "Read methodology",
  },
  {
    tag: "Walkthroughs",
    title: "Four illustrative campaign rescue scenarios",
    desc: "Real estate tracking drops, agency queue triage, D2C fatigue, and WhatsApp lead screening.",
    href: "/case-studies/",
    cta: "Browse scenarios",
  },
]

const TOOLS = [
  {
    icon: "calculate",
    tag: "Free Calculator",
    title: "Meta Ads Budget Calculator",
    desc: "Check how many ad sets your weekly spend can support under the 50-event learning rule.",
    href: "/meta-ads-budget-calculator/",
  },
  {
    icon: "analytics",
    tag: "Free Calculator",
    title: "Meta Ads CPA Factor Calculator",
    desc: "Compare two windows side by side to isolate whether CPM, CTR, or CVR moved your cost per lead.",
    href: "/meta-ads-cpa-calculator/",
  },
]

export default function BlogPage() {
  return (
    <div className="flex flex-col w-full overflow-hidden">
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
                Resources &amp; Guides
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-5">
                Meta Ads guides,{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  playbooks &amp; tools
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Straightforward diagnostic guides, comparisons, and free calculators built for performance agencies and lean growth teams.
              </p>
            </div>
            <StackedSignalLayers />
          </div>
        </div>
      </section>

      {/* FREE TOOLS */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">Free interactive tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOOLS.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group rounded-3xl border border-purple-200/80 bg-gradient-to-br from-purple-50/60 via-white to-white p-7 sm:p-8 flex items-start gap-5 hover:border-[#A855F7] hover:shadow-lg hover:shadow-purple-500/10 transition-all"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-600 text-white shadow-md">
                  <span className="material-symbols-outlined text-2xl">{tool.icon}</span>
                </span>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#A855F7] block mb-1">
                    {tool.tag}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-[#A855F7] transition-colors mb-1.5">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{tool.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GUIDES GRID */}
      <section className="py-16 pb-24 bg-[#FAF8FD] border-t border-purple-100/60">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-8">Diagnostic guides &amp; comparisons</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GUIDES.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="group rounded-3xl border border-purple-100 bg-white p-7 flex flex-col justify-between hover:border-purple-300 hover:shadow-md transition-all"
              >
                <div>
                  <span className="inline-block rounded-full bg-purple-50 border border-purple-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#A855F7] mb-3">
                    {g.tag}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#A855F7] transition-colors mb-2 leading-snug">
                    {g.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{g.desc}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#A855F7] group-hover:translate-x-1 transition-transform">
                  {g.cta} <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
