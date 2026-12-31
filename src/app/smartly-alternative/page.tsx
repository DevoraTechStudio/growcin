import type { Metadata } from "next"
import Link from "next/link"
import { AgencyQueueGraphic } from "@/components/marketing/VisualIllustrations"

export const metadata: Metadata = {
  title: "Smartly.io Alternatives Compared for Agencies & Brands",
  description:
    "In-depth, honest comparison of 8 Smartly.io alternatives covering creative automation, IF/THEN rule engines, catalog scaling, reporting pipes, and read-only Meta ads monitoring.",
  alternates: { canonical: "https://www.growcin.com/smartly-alternative/" },
}

const MATRIX = [
  { name: "Growcin", monitoring: "Yes (core)", rules: "Opt-in CPA pause", catalog: "No", leadQual: "WhatsApp / IG (Agency+)", setup: "Minutes" },
  { name: "Birch (Revealbot)", monitoring: "Rule-based", rules: "Yes (advanced)", catalog: "No", leadQual: "No", setup: "Hours" },
  { name: "Madgicx", monitoring: "Yes", rules: "Yes", catalog: "Partial", leadQual: "No", setup: "Hours" },
  { name: "AdEspresso", monitoring: "Basic", rules: "Limited", catalog: "No", leadQual: "No", setup: "Minutes" },
  { name: "Hunch", monitoring: "Basic", rules: "Limited", catalog: "Yes (core)", leadQual: "No", setup: "Days" },
  { name: "Marpipe", monitoring: "Testing focus", rules: "No", catalog: "Yes (testing)", leadQual: "No", setup: "Days" },
  { name: "Supermetrics", monitoring: "Reporting only", rules: "No", catalog: "No", leadQual: "No", setup: "Hours" },
  { name: "Native Meta Rules", monitoring: "Basic alerts", rules: "Basic IF/THEN", catalog: "Native", leadQual: "No", setup: "Minutes" },
]

const TOOLS = [
  {
    rank: "01",
    name: "Growcin",
    tag: "Monitoring & Triage",
    summary:
      "Built for performance agencies and brands that want calm, read-only Meta Ads monitoring without migrating creative production out of Ads Manager. Scores off-hour waste, rolling CPA drift, creative fatigue, and audience overlap—ranked by spend at risk.",
    strengths: ["Read-only Entry plan ($89/mo)", "Three-part briefs with supporting metrics", "Optional WhatsApp & IG lead qualification on Agency ($549/mo)"],
    tradeoffs: "Not designed for dynamic catalog video generation or bulk cross-network creative templating.",
    bestFor: "Agencies running 3–15+ Meta accounts and lean brands tired of spreadsheet checks.",
  },
  {
    rank: "02",
    name: "Birch (formerly Revealbot)",
    tag: "Rule Automation",
    summary:
      "A flexible automation layer centered on custom IF/THEN logic—pause, scale, notify, or duplicate ad sets when your exact multi-metric condition triggers across paid social channels.",
    strengths: ["Granular conditional rule builder", "Works across multiple ad platforms", "Slack & email alert actions"],
    tradeoffs: "Requires clear rule design up front; poorly tuned rules can pause healthy campaigns during volatile learning days.",
    bestFor: "Experienced media buyers who already know the exact formulas they want automated.",
  },
  {
    rank: "03",
    name: "Madgicx",
    tag: "Media Buying Suite",
    summary:
      "Positions itself as an all-in-one Meta workflow tool blending automation triggers, audience launcher presets, creative analytics, and reporting dashboards under one roof.",
    strengths: ["Broad Meta-focused feature set", "Audience launcher workflows", "Built-in creative performance views"],
    tradeoffs: "More menus and modules than teams need when they only want lightweight leak detection and ranked alerts.",
    bestFor: "In-house Meta teams looking to consolidate launching, rules, and analysis.",
  },
  {
    rank: "04",
    name: "AdEspresso",
    tag: "Campaign Building",
    summary:
      "Simplifies launching structured Facebook and Instagram split tests with guided wizards, making it accessible for smaller teams running straightforward A/B experiments.",
    strengths: ["Fast experiment creation", "Readable campaign-test summaries", "Approachable learning curve"],
    tradeoffs: "Lighter on deep diagnostic root-cause analysis and post-click lead qualification.",
    bestFor: "Small marketing teams focused on quick split-test setup.",
  },
  {
    rank: "05",
    name: "Hunch",
    tag: "Dynamic Catalog Creative",
    summary:
      "Tailored for product-feed advertisers that need automated, branded image and video templates generated directly from large ecommerce catalogs.",
    strengths: ["Automated catalog creative templates", "Localized product-feed variations", "Strong fit for retail promotions"],
    tradeoffs: "Overbuilt for lead-generation accounts selling services without SKU catalogs.",
    bestFor: "Retail & ecommerce brands updating hundreds of product ads weekly.",
  },
  {
    rank: "06",
    name: "Marpipe",
    tag: "Catalog Testing",
    summary:
      "Specializes in running disciplined multivariate experiments on dynamic product catalog ads to isolate which frame, badge, or layout lifts return.",
    strengths: ["Purpose-built catalog testing controls", "Clean creative-element comparison", "Useful for high-volume DPA budgets"],
    tradeoffs: "Narrower scope outside catalog-driven ecommerce accounts.",
    bestFor: "Performance ecommerce teams optimizing large DPA feeds.",
  },
  {
    rank: "07",
    name: "Supermetrics",
    tag: "Reporting Data Pipes",
    summary:
      "Moves marketing data reliably out of Meta, Google, and analytics platforms into Google Sheets, Looker Studio, or cloud warehouses for custom BI dashboards.",
    strengths: ["Broad connector ecosystem", "Reliable scheduled data refreshes", "Works seamlessly with agency BI templates"],
    tradeoffs: "Only pipes raw numbers—you still build the formulas, thresholds, and fatigue alerts yourself.",
    bestFor: "Data-savvy teams already maintaining custom reporting warehouses.",
  },
  {
    rank: "08",
    name: "Native Meta Automated Rules",
    tag: "Built-In Basic Rules",
    summary:
      "Available free inside Ads Manager. Covers simple single-metric conditions like pausing an ad set if cost per result crosses a chosen cap or sending a basic notification.",
    strengths: ["Zero extra subscription cost", "Direct native execution inside Meta", "Simple setup for basic safety caps"],
    tradeoffs: "No cross-account risk queue, no root-cause diagnosis, and no combined multi-signal fatigue scoring.",
    bestFor: "Early-stage advertisers testing simple guardrails before buying dedicated tooling.",
  },
]

const DECISION_GUIDE = [
  { need: "I want to spot wasted spend, drift & fatigue before client calls", pick: "Growcin" },
  { need: "I want custom multi-step IF/THEN automation scripts", pick: "Birch (Revealbot)" },
  { need: "I need dynamic templates for thousands of retail SKUs", pick: "Hunch or Marpipe" },
  { need: "I just want raw numbers exported into Looker Studio", pick: "Supermetrics" },
  { need: "I spend very little and only need basic zero-cost pause caps", pick: "Native Meta Rules" },
]

const FAQS = [
  {
    q: "Why do growing agencies move away from Smartly.io?",
    a: "Enterprise creative-automation suites shine when global advertisers push massive dynamic catalog volume across many networks. Smaller agencies often pay for template engines they never touch when their real pain is daily monitoring, late alerts, and client reporting.",
  },
  {
    q: "Is Growcin a 1:1 replacement for Smartly's creative templates?",
    a: "No. If generating hundreds of feed-based product videos is your main bottleneck, choose a catalog-template tool like Hunch or Marpipe. Growcin focuses on monitoring live Meta performance, catching waste early, and qualifying inbound ad leads.",
  },
  {
    q: "How should I evaluate pricing across these alternatives?",
    a: "Always check live vendor pricing directly—many platforms tie fees to percentage of ad spend, seat count, or enterprise annual contracts. Growcin publishes flat USD tiers ($89 Entry, $161 Starter, $549 Agency) with no percentage-of-spend tax.",
  },
  {
    q: "Can I combine Growcin with Supermetrics or native Meta tools?",
    a: "Yes. Growcin connects alongside Ads Manager and existing BI dashboards without replacing them, focusing strictly on risk triage, alerts, and optional guardrails.",
  },
  {
    q: "What is the safest way to test Growcin first?",
    a: "Request a read-only Meta Ads walkthrough or start on the Entry plan ($89/mo) for one account. Growcin requests zero write permissions in read-only mode so your current stack stays untouched.",
  },
]

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: "Smartly.io Alternatives Compared for Agencies & Brands",
      url: "https://www.growcin.com/smartly-alternative/",
      author: { "@type": "Organization", name: "Growcin" },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.growcin.com/" },
        { "@type": "ListItem", position: 2, name: "Smartly.io Alternatives", item: "https://www.growcin.com/smartly-alternative/" },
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

export default function SmartlyAlternativePage() {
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
                Tool Comparison
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-5">
                Smartly.io alternatives:{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  8 tools compared honestly
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-7">
                Pick the platform that solves your real bottleneck—bulk catalog templates, custom rule scripts, BI reporting pipes, or calm read-only Meta Ads monitoring.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                <a
                  href="#matrix"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white font-semibold text-sm shadow-md shadow-purple-500/20"
                >
                  <span>Jump to Comparison Matrix</span>
                  <span className="material-symbols-outlined text-base">arrow_downward</span>
                </a>
                <Link href="/pricing/" className="px-6 py-3.5 rounded-full border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50">
                  Growcin Pricing
                </Link>
              </div>
            </div>
            <AgencyQueueGraphic />
          </div>
        </div>
      </section>

      {/* BODY */}
      <section className="py-10 pb-24 bg-white">
        <div className="container mx-auto px-6 max-w-5xl space-y-16">
          {/* Why Teams Look Elsewhere */}
          <div className="rounded-3xl bg-[#FAF8FD] border border-purple-100 p-8 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Why agencies look for a Smartly.io alternative</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Smartly.io excels for enterprise advertisers coordinating huge product feeds and creative production across global teams. For lead-generation agencies and mid-market brands, that scope often translates into heavy onboarding, higher minimums, and complex template tools they never need.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Below is a neutral breakdown of eight options grouped by what they genuinely do best—without fabricated third-party pricing.
            </p>
          </div>

          {/* Feature Matrix */}
          <div id="matrix" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Feature-by-feature comparison</h2>
            <p className="text-sm text-slate-500 mb-6">
              Verify current rates and platform integrations directly with each vendor before committing.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left border-collapse bg-white rounded-2xl border border-purple-100 overflow-hidden text-xs sm:text-sm">
                <thead>
                  <tr className="bg-purple-50/60 border-b border-purple-100 font-bold text-slate-700">
                    <th className="py-3.5 px-4">Platform</th>
                    <th className="py-3.5 px-3">Monitoring</th>
                    <th className="py-3.5 px-3">Rules / Guardrails</th>
                    <th className="py-3.5 px-3">Catalog Templates</th>
                    <th className="py-3.5 px-3">Lead Qual.</th>
                    <th className="py-3.5 px-3">Setup Effort</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {MATRIX.map((row) => (
                    <tr key={row.name} className={row.name === "Growcin" ? "bg-purple-50/40" : ""}>
                      <td className="py-3.5 px-4 font-bold text-slate-900">{row.name}</td>
                      <td className="py-3.5 px-3 text-slate-700">{row.monitoring}</td>
                      <td className="py-3.5 px-3 text-slate-700">{row.rules}</td>
                      <td className="py-3.5 px-3 text-slate-700">{row.catalog}</td>
                      <td className="py-3.5 px-3 text-slate-700">{row.leadQual}</td>
                      <td className="py-3.5 px-3 font-mono text-xs text-slate-600">{row.setup}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detailed Tool Breakdowns */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-8">Detailed breakdown of all 8 options</h2>
            <div className="space-y-6">
              {TOOLS.map((tool) => (
                <div
                  key={tool.name}
                  className={
                    tool.name === "Growcin"
                      ? "rounded-3xl border-2 border-[#A855F7] bg-purple-50/30 p-7 sm:p-8"
                      : "rounded-3xl border border-purple-100 bg-[#FAF8FD] p-7 sm:p-8"
                  }
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-[#A855F7] bg-white border border-purple-200 px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap">
                        {tool.rank}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{tool.name}</h3>
                    </div>
                    <span className="shrink-0 whitespace-nowrap rounded-full bg-white border border-purple-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-purple-800">
                      {tool.tag}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">{tool.summary}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                    <div className="rounded-2xl bg-white border border-emerald-100 p-4">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-2">Strengths</p>
                      <ul className="space-y-1.5 text-slate-700">
                        {tool.strengths.map((st) => (
                          <li key={st}>&bull; {st}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl bg-white border border-slate-100 p-4 space-y-2">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Trade-off</p>
                        <p className="text-slate-600">{tool.tradeoffs}</p>
                      </div>
                      <div className="pt-2 border-t border-slate-100">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#A855F7] mb-1">Best Fit</p>
                        <p className="text-slate-800 font-medium">{tool.bestFor}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Decision Cheatsheet */}
          <div className="rounded-3xl bg-slate-900 text-white p-8">
            <h2 className="text-2xl font-bold mb-5">Which alternative should you choose?</h2>
            <div className="space-y-3 text-sm">
              {DECISION_GUIDE.map((item) => (
                <div key={item.need} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/10 px-4 py-3">
                  <span className="text-slate-200">{item.need}</span>
                  <span className="shrink-0 whitespace-nowrap font-bold text-purple-300">{item.pick}</span>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">Comparison FAQs</h2>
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
