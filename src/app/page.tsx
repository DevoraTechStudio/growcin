"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { LogoMarquee } from "@/components/marketing/LogoMarquee"
import { HeroIntelligenceShowcase } from "@/components/marketing/DashboardCard"
import { SampleAuditSection } from "@/components/marketing/SampleAuditSection"
import { LiveSimulator } from "@/components/marketing/LiveSimulator"
import { ComparisonTable } from "@/components/marketing/ComparisonTable"
import { ProductDashboard } from "@/components/marketing/ProductDashboard"
import { PLATFORMS } from "@/components/marketing/PlatformLogos"
import { TestimonialCard } from "@/components/ui/TestimonialCard"
import { cn } from "@/lib/utils"

const HERO_ACCENT_WORDS = ["before calls.", "days earlier.", "without stress.", "before it burns."]

const AUDIT_CHECKLIST = [
  {
    icon: "schedule",
    title: "Dayparting & off-hour waste",
    desc: "Spots hours consuming budget while generating zero or below-target inquiries.",
  },
  {
    icon: "trending_up",
    title: "Rising cost per lead (CPA drift)",
    desc: "Flags gradual cost creep across 7-day and 28-day rolling windows before averages hide it.",
  },
  {
    icon: "auto_awesome_motion",
    title: "Creative burnout signals",
    desc: "Reads frequency climb, falling click rates, and shrinking 3-second hook hold together.",
  },
  {
    icon: "join_inner",
    title: "Internal audience overlap",
    desc: "Catches active ad sets bidding against each other for the exact same prospects.",
  },
  {
    icon: "science",
    title: "Learning-phase instability",
    desc: "Highlights ad sets split too thin to collect steady weekly conversion signals.",
  },
  {
    icon: "priority_high",
    title: "Ranked fix queue",
    desc: "Orders every issue by spend at risk so your team opens the highest-impact account first.",
  },
]

const ONBOARDING_STEPS = [
  {
    step: "01",
    title: "Connect in read-only mode",
    desc: "Grant read-only visibility to your Meta ad account in under two minutes. No card needed, and Growcin cannot edit live ads.",
  },
  {
    step: "02",
    title: "Review ranked diagnostics",
    desc: "Our engine scores your recent 30 days of spend across timing, creatives, audiences, and conversion volume—putting waste at the top.",
  },
  {
    step: "03",
    title: "Execute in Ads Manager",
    desc: "Your media buyer applies the recommended fix directly inside Ads Manager—or turns on optional CPA pause guardrails on paid tiers.",
  },
]

const BENCHMARK_NUMBERS = [
  {
    value: "~50",
    label: "Weekly conversions per ad set",
    detail:
      "When budgets scatter across too many ad sets, delivery struggles to gather reliable learning data—pushing costs up unpredictably.",
  },
  {
    value: "2.5–3x",
    label: "Frequency watchpoint",
    detail:
      "Prospecting ads often show fatigue once frequency climbs past this zone and first-time viewer share falls below 70%.",
  },
  {
    value: "1–5 AM",
    label: "Common dead-spend window",
    detail:
      "Many local and lead-gen accounts continue paying for overnight clicks long after buyers and sales reps have logged off.",
  },
]

const DIAGNOSTIC_GUIDES = [
  {
    tag: "Sample Diagnostic",
    title: "Where Meta ad budgets silently leak during the week",
    desc: "Walk through dayparting gaps, quiet overnight spend, overlap risk, and weak sample sizes inside our interactive five-step sample audit.",
    href: "/#sample-audit",
    cta: "Open sample audit",
  },
  {
    tag: "Detection Logic",
    title: "How we separate real CPA drift from daily noise",
    desc: "Why reacting to a single expensive afternoon resets learning, and how rolling windows confirm genuine performance decline.",
    href: "/methodology/",
    cta: "Read methodology",
  },
  {
    tag: "Platform Architecture",
    title: "Turning raw Ads Manager tables into ranked decisions",
    desc: "See how data ingestion, risk scoring, recommendation packages, and opt-in guardrails work together across multiple accounts.",
    href: "/platform/",
    cta: "Explore platform",
  },
  {
    tag: "Feature Breakdown",
    title: "CPA guardrails, fatigue scoring & lead qualification",
    desc: "Understand what runs strictly read-only, what requires opt-in permission, and how Agency teams layer WhatsApp filtering on top.",
    href: "/features/",
    cta: "See all features",
  },
]

const FAQS = [
  {
    title: "What do I actually receive in the free Meta ads audit?",
    content:
      "You get a prioritized diagnostic covering your last 30 days of campaign data—highlighting wasted off-hour spend, rising cost-per-lead drift, tired creatives, audience overlap, and thin conversion samples, ranked by budget exposure.",
  },
  {
    title: "Is the initial audit strictly read-only?",
    content:
      "Yes. Both the free audit and the Entry plan run strictly read-only. Growcin analyzes performance data and surfaces recommendations, with zero ability to modify budgets, swap creatives, edit targeting, or publish ads.",
  },
  {
    title: "Can Growcin pause underperforming ads automatically?",
    content:
      "Only if you turn it on. Optional CPA pause guardrails are available on Starter and Agency plans. You choose the maximum cost threshold, every automated pause is logged, and you always keep full override control in Ads Manager.",
  },
  {
    title: "Does this replace Meta Ads Manager?",
    content:
      "No. You continue launching campaigns, managing billing, and making final edits in Ads Manager. Growcin sits beside it as a dedicated monitoring and triage layer so problems surface before they turn into expensive reports.",
  },
  {
    title: "How is Growcin different from native Meta notifications?",
    content:
      "Native notifications tell you that a metric moved or delivery shifted. Growcin links the symptom to its likely cause—comparing frequency, click decay, overlap, and timing—so your buyer knows what to check next without digging through ten tabs.",
  },
  {
    title: "What exactly is CPA drift?",
    content:
      "CPA drift is a steady upward climb in cost per lead or acquisition over several days while spend stays roughly flat. Because daily numbers look normal, it often slips past weekly reviews until a campaign has already overspent its target.",
  },
  {
    title: "Which ad channels and messaging apps are supported?",
    content:
      "Core monitoring focuses on Meta Ads (Facebook and Instagram). On Agency and Enterprise plans, teams can also layer AI lead qualification across WhatsApp, Instagram DMs, website chat, and email follow-up.",
  },
  {
    title: "How does Growcin pricing work?",
    content:
      "Connecting an account for your read-only audit is free with no card required. Paid plans start at $89/month for one brand (Entry), $161/month for three ad accounts with opt-in guardrails (Starter), and $549/month for up to 15 accounts with WhatsApp qualification (Agency).",
  },
  {
    title: "Can my agency media buyer connect a client account for me?",
    content:
      "Yes. Anyone who already holds standard view/analyst access to the Meta Business Manager account can link it for a read-only audit without needing full admin billing rights.",
  },
]

export default function Home() {
  const [wordIndex, setWordIndex] = React.useState(0)
  const [dashView, setDashView] = React.useState<"dashboard" | "analytics" | "writer" | "campaigns">(
    "dashboard"
  )

  React.useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_ACCENT_WORDS.length)
    }, 2800)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Homepage-only structured data (Organization & WebSite remain global in layout.tsx) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "SoftwareApplication",
                "@id": "https://www.growcin.com/#software",
                name: "Growcin",
                applicationCategory: "BusinessApplication",
                applicationSubCategory: "MarketingAutomation",
                operatingSystem: "Web",
                url: "https://www.growcin.com/",
                description:
                  "Meta Ads monitoring platform that detects CPA drift, creative fatigue, off-hour spend waste, and audience overlap—read-only by default, with optional opt-in CPA guardrails and lead qualification.",
                publisher: { "@id": "https://www.growcin.com/about/facts/#organization" },
                offers: [
                  { "@type": "Offer", name: "Free Audit", price: "0", priceCurrency: "USD" },
                  { "@type": "Offer", name: "Entry", price: "89", priceCurrency: "USD" },
                  { "@type": "Offer", name: "Starter", price: "161", priceCurrency: "USD" },
                  { "@type": "Offer", name: "Agency", price: "549", priceCurrency: "USD" },
                ],
              },
              {
                "@type": "FAQPage",
                "@id": "https://www.growcin.com/#faq",
                mainEntity: FAQS.map((faq) => ({
                  "@type": "Question",
                  name: faq.title,
                  acceptedAnswer: { "@type": "Answer", text: faq.content },
                })),
              },
            ],
          }),
        }}
      />
      {/* ========================================================================= */}
      {/* 1. HERO SECTION — CLEAR META ADS MONITORING POSITIONING                   */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden pt-24 sm:pt-36 lg:pt-44 pb-12 sm:pb-16 lg:pb-24">
        <div className="absolute inset-0 hero-grid-pattern pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-purple-50/60 via-white to-white pointer-events-none" />
        <div className="absolute top-20 left-[10%] w-[400px] h-[400px] bg-gradient-to-br from-purple-200/30 to-violet-300/20 rounded-full blur-[100px] animate-orb-1 pointer-events-none" />
        <div className="absolute top-40 right-[5%] w-[350px] h-[350px] bg-gradient-to-bl from-fuchsia-200/25 to-purple-200/15 rounded-full blur-[90px] animate-orb-2 pointer-events-none" />

        <div className="relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-[1.05fr_0.9fr] gap-12 lg:gap-16 items-center">
            {/* Left Column */}
            <div className="space-y-7 lg:text-left text-center">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500" />
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-purple-700">
                  Meta Ads Monitoring &amp; Diagnostics
                </span>
              </div>

              <h1 className="text-[30px] sm:text-[42px] md:text-[50px] lg:text-[54px] xl:text-[60px] font-bold leading-[1.08] tracking-tight text-slate-900">
                Meta ads monitoring
                <br />
                that catches waste
                <br />
                <span
                  className="inline-block overflow-hidden align-bottom"
                  style={{ height: "1.22em", verticalAlign: "bottom" }}
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={HERO_ACCENT_WORDS[wordIndex]}
                      initial={{ y: 32, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -32, opacity: 0 }}
                      transition={{ duration: 0.35, ease: "easeInOut" }}
                      className="inline-block font-serif-accent italic font-normal text-[#A855F7]"
                      style={{ fontSize: "1.1em" }}
                    >
                      {HERO_ACCENT_WORDS[wordIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h1>

              <p className="text-base md:text-lg text-slate-600 max-w-xl leading-relaxed lg:mx-0 mx-auto">
                Growcin watches your Facebook and Instagram campaigns around the clock—flagging rising lead costs, tired creatives, and unproductive hours with clear next steps before budget drains away.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-center lg:justify-start justify-center gap-4 pt-1">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative pl-7 pr-2 py-2 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white text-base font-semibold rounded-full shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/35 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-3 overflow-hidden cursor-pointer"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer pointer-events-none" />
                  <span className="relative z-10">Get Free Read-Only Audit</span>
                  <div className="relative z-10 w-9 h-9 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 group-hover:rotate-45 transition-all duration-300">
                    <span className="material-symbols-outlined text-[18px]">arrow_outward</span>
                  </div>
                </a>

                <Link
                  href="#sample-audit"
                  className="group flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-purple-600 transition-colors duration-300"
                >
                  <span className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center group-hover:border-purple-300 group-hover:bg-purple-50 transition-all duration-300">
                    <span className="material-symbols-outlined text-[16px] text-purple-500">visibility</span>
                  </span>
                  View sample audit
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center lg:justify-start justify-center gap-x-4 gap-y-2 text-xs text-slate-500 font-medium pt-1">
                <div className="flex items-center">
                  <span className="material-symbols-outlined text-sm align-middle mr-1 text-emerald-500">check_circle</span>
                  Read-only audit
                </div>
                <div className="hidden sm:block text-slate-200">|</div>
                <div className="flex items-center">
                  <span className="material-symbols-outlined text-sm align-middle mr-1 text-emerald-500">check_circle</span>
                  No card required
                </div>
                <div className="hidden sm:block text-slate-200">|</div>
                <div className="flex items-center">
                  <span className="material-symbols-outlined text-sm align-middle mr-1 text-emerald-500">check_circle</span>
                  Zero changes to live ads
                </div>
              </div>

              <p className="text-[13px] text-slate-400 lg:text-left text-center">
                Built for performance agencies &amp; growing brands &middot; Diagnostics in 24 hours
              </p>
            </div>

            {/* Right Visual Showcase */}
            <div className="relative mt-6 lg:mt-0">
              <HeroIntelligenceShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. BRAND LOGO MARQUEE                                                     */}
      {/* ========================================================================= */}
      <LogoMarquee />

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE 5-STEP SAMPLE AUDIT (ORIGINAL GROWCIN DATA)                */}
      {/* ========================================================================= */}
      <SampleAuditSection />

      {/* ========================================================================= */}
      {/* 4. THREE SILENT BUDGET DRAINS                                             */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden bg-white py-20 lg:py-28">
        <div className="relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14 sm:mb-16 max-w-4xl mx-auto">
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#A855F7] block mb-4">
              Why Manual Reviews Fall Behind
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-5 text-slate-900 leading-[1.1]">
              Most ad losses hide between{" "}
              <span className="font-serif-accent italic font-normal text-[#A855F7]">
                weekly check-ins
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
              By the time a spreadsheet report arrives on Monday morning, weak ad sets have already spent days compounding higher lead costs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Leak 1 */}
            <div className="bg-[#FDFBFF] rounded-[2rem] p-6 sm:p-8 border border-purple-100/80 hover:border-[#A855F7]/50 transition-all duration-300 shadow-xs">
              <div className="flex justify-between items-start mb-8">
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 tracking-tight text-lg">Gradual Cost Creep</h3>
                  <p className="text-slate-400 text-[10px] font-mono uppercase tracking-[0.18em]">
                    Signal: CPA Drift
                  </p>
                </div>
                <span className="text-[10px] font-bold px-3 py-1 bg-purple-50 text-[#A855F7] rounded-full border border-purple-100 font-mono">
                  +6.4% / DAY
                </span>
              </div>
              <div className="relative h-20 mb-6 w-full flex items-end pb-1">
                <div className="w-full flex items-end gap-2">
                  <div className="flex-1 bg-slate-200/70 h-[20px] rounded-xs" />
                  <div className="flex-1 bg-slate-200/80 h-[30px] rounded-xs" />
                  <div className="flex-1 bg-purple-200 h-[40px] rounded-xs" />
                  <div className="flex-1 bg-purple-300 h-[52px] rounded-xs" />
                  <div className="flex-1 bg-[#A855F7] h-[64px] rounded-xs" />
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Small day-to-day increases rarely trigger panic on their own—yet two weeks later your cost per lead sits 40% above goal.
              </p>
            </div>

            {/* Leak 2 */}
            <div className="bg-[#FDFBFF] rounded-[2rem] p-6 sm:p-8 border border-purple-100/80 hover:border-[#A855F7]/50 transition-all duration-300 shadow-xs">
              <div className="flex justify-between items-start mb-8">
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 tracking-tight text-lg">Silent Creative Burnout</h3>
                  <p className="text-slate-400 text-[10px] font-mono uppercase tracking-[0.18em]">
                    Signal: Fatigue Curve
                  </p>
                </div>
                <span className="text-[10px] font-bold px-3 py-1 bg-purple-50 text-[#A855F7] rounded-full border border-purple-100 font-mono">
                  FREQ &gt; 3.5
                </span>
              </div>
              <div className="h-20 mb-6 flex items-center justify-center">
                <svg className="w-full h-12" viewBox="0 0 100 24" preserveAspectRatio="none">
                  <path
                    d="M0 4 Q 28 6, 52 13 T 100 21"
                    fill="none"
                    stroke="#A855F7"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="2 5"
                  />
                </svg>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                When the same audience sees one video repeatedly, click-through slides and hook hold fades while spend keeps flowing unchanged.
              </p>
            </div>

            {/* Leak 3 */}
            <div className="bg-[#FDFBFF] rounded-[2rem] p-6 sm:p-8 border border-purple-100/80 hover:border-[#A855F7]/50 transition-all duration-300 shadow-xs">
              <div className="flex justify-between items-start mb-8">
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 tracking-tight text-lg">Tracking &amp; Auction Breaks</h3>
                  <p className="text-slate-400 text-[10px] font-mono uppercase tracking-[0.18em]">
                    Signal: Event Drop
                  </p>
                </div>
                <span className="text-[10px] font-bold px-3 py-1 bg-purple-50 text-[#A855F7] rounded-full border border-purple-100 font-mono">
                  LOW SIGNAL
                </span>
              </div>
              <div className="h-20 mb-6 flex flex-col justify-center gap-3">
                <div className="w-full h-1.5 bg-slate-200 rounded-full" />
                <div className="w-2/3 h-1.5 bg-purple-200 rounded-full" />
                <div className="w-1/3 h-1.5 bg-rose-300 rounded-full" />
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                A broken pixel or misfiring lead event pushes optimization toward empty clicks—burning real budget over a single weekend.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. WORKED ALERT EXAMPLE (ORIGINAL SCENARIO)                               */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden bg-[#FDFBFF] py-20 lg:py-28 border-t border-purple-100/60">
        <div className="relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mx-auto mb-12 sm:mb-16 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white border border-purple-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-purple-700 mb-4">
              Illustrative Alert Walkthrough
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.12] text-slate-900">
              How a lead-gen account slipped from{" "}
              <span className="font-serif-accent italic font-normal text-[#A855F7]">
                $14 to $21 CPL
              </span>{" "}
              in two weeks
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              An illustrative agency portfolio managing 18 active Meta ad sets—showing why early context beats finding out on a client call.
            </p>
          </div>

          <div className="rounded-[2rem] border border-purple-100 bg-white p-6 sm:p-10 shadow-[0_18px_50px_-24px_rgba(15,23,42,0.2)] mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">What looked fine on the surface</p>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Daily spend stayed steady. Landing-page speed did not drop. Audience settings stayed untouched. Yet over 14 days, frequency crept from <strong className="text-slate-900">1.7 to 3.9</strong> while 3-second hook hold declined <strong className="text-slate-900">27%</strong>.
                </p>
              </div>
              <div className="space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#A855F7]">How the monitoring layer responded</p>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Growcin surfaced the drift on day three with the root cause attached. The buyer rotated in a fresh hook and shifted spend into the two healthier ad sets well before monthly reporting.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-16">
            <div className="rounded-2xl border border-purple-100 bg-white p-6 text-center shadow-xs">
              <div className="inline-flex rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold text-[#A855F7] font-mono mb-3">
                Day 3
              </div>
              <p className="font-bold text-slate-900 mb-1">Early warning surfaced</p>
              <p className="text-xs text-slate-500">Caught days ahead of the weekly client review.</p>
            </div>
            <div className="rounded-2xl border border-purple-100 bg-white p-6 text-center shadow-xs">
              <div className="inline-flex rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold text-[#A855F7] font-mono mb-3">
                $6,400/mo
              </div>
              <p className="font-bold text-slate-900 mb-1">Illustrative spend protected</p>
              <p className="text-xs text-slate-500">Kept out of a deteriorating ad set once rotated.</p>
            </div>
            <div className="rounded-2xl border border-purple-100 bg-white p-6 text-center shadow-xs">
              <div className="inline-flex rounded-full bg-purple-100 px-3.5 py-1 text-xs font-bold text-[#A855F7] font-mono mb-3">
                1 queue
              </div>
              <p className="font-bold text-slate-900 mb-1">Ranked by budget exposure</p>
              <p className="text-xs text-slate-500">No tab-hopping across 18 separate ad sets.</p>
            </div>
          </div>

          {/* 3-Part Alert Anatomy */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Every alert arrives as a{" "}
              <span className="font-serif-accent italic font-normal text-[#A855F7]">
                three-part brief
              </span>
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <div className="text-[#A855F7] font-mono text-xs mb-2 font-bold">01 &middot; WHAT SHIFTED</div>
              <h4 className="font-bold text-lg mb-2 text-slate-900">Metric &amp; timeframe</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                CPL moved from $14 to $21 on Broad Prospecting over 14 days while daily budget stayed nearly flat.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-slate-200">
              <div className="text-[#A855F7] font-mono text-xs mb-2 font-bold">02 &middot; LIKELY DRIVER</div>
              <h4 className="font-bold text-lg mb-2 text-slate-900">Supporting signals</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Frequency rose from 1.7 to 3.9 and 3-second hook hold dropped 27%—landing-page conversion rate remained normal.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border-2 border-[#A855F7] shadow-lg shadow-purple-500/10">
              <div className="text-[#A855F7] font-mono text-xs mb-2 font-bold">03 &middot; RECOMMENDED MOVE</div>
              <h4 className="font-bold text-lg mb-2 text-slate-900">Clear next step</h4>
              <p className="text-slate-800 text-sm font-medium leading-relaxed">
                Retire the fatigued hook, test a fresh opening frame, and shift daily pacing toward the lower-frequency winning set.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. LIVE ANOMALY SIMULATOR (INTERACTIVE DEMO)                              */}
      {/* ========================================================================= */}
      <section id="simulator" className="py-20 sm:py-24 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-purple-700 mb-4">
              Interactive Simulation
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-3 leading-[1.1]">
              Watch an alert{" "}
              <span className="font-serif-accent italic font-normal text-[#A855F7]">play out</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Preview how Growcin flags an anomaly, surfaces the likely cause, and logs an opt-in guardrail trigger. (Simulated data for demonstration.)
            </p>
          </div>
          <LiveSimulator />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. COMPARISON TABLE                                                       */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden bg-[#FBFBFF] px-4 py-16 sm:px-8 md:px-12 lg:px-24 sm:py-24">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <div className="mb-5 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-[#A855F7]/40" />
              <span className="text-xs font-extrabold uppercase tracking-[0.32em] text-[#A855F7]">
                Side-by-Side
              </span>
              <span className="h-px w-12 bg-[#A855F7]/40" />
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-slate-900">
              Ads Manager shows the numbers.{" "}
              <span className="font-serif-accent italic font-normal text-[#A855F7]">
                Growcin ranks what matters.
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
              Compare manual campaign checks against continuous monitoring across the tasks that actually protect client retention.
            </p>
          </div>
          <ComparisonTable />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. PERMISSIONS & CONTROL MODEL (READ-ONLY VS OPT-IN)                      */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 bg-white border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#A855F7] block mb-3">
              Clear Control Boundaries
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
              You stay in charge of{" "}
              <span className="font-serif-accent italic font-normal text-[#A855F7]">
                every account change
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              We separate diagnosis from automation so there is never guesswork about what Growcin can touch inside your Meta account.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-emerald-200/70 bg-emerald-50/40 p-7">
              <div className="flex items-center justify-between mb-4">
                <span className="material-symbols-outlined text-2xl text-emerald-600">visibility</span>
                <span className="rounded-full bg-white border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                  Free &amp; Entry
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Read-Only Monitoring</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Observes metrics, scores creative health, ranks risk, and delivers diagnostic briefs. Zero permission to change budgets, copy, or targeting.
              </p>
            </div>

            <div className="rounded-3xl border border-purple-200/80 bg-purple-50/40 p-7">
              <div className="flex items-center justify-between mb-4">
                <span className="material-symbols-outlined text-2xl text-[#A855F7]">pause_circle</span>
                <span className="rounded-full bg-white border border-purple-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-purple-800">
                  Starter &amp; Agency
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Opt-In CPA Guardrails</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Optional safety rule you switch on yourself: if an ad set breaches your chosen max CPA, Growcin pauses it and logs the exact action and timestamp.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-7">
              <div className="flex items-center justify-between mb-4">
                <span className="material-symbols-outlined text-2xl text-slate-700">admin_panel_settings</span>
                <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700">
                  Every Plan
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Human Strategic Approval</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Budget reallocations, new creatives, and audience edits are delivered as recommendations. Your team reviews and executes every strategic move.
              </p>
            </div>
          </div>

          {/* WhatsApp Lead Qualification Add-On Box */}
          <div className="mt-12 bg-purple-50/50 border border-purple-100 rounded-3xl p-6 sm:p-10">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white border border-purple-200 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A855F7] mb-3">
                  Agency &amp; Enterprise Module
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                  Optional WhatsApp &amp; IG Lead Qualification
                </h3>
                <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed">
                  Clicks only tell half the story. Agencies on higher plans can also connect WhatsApp and Instagram DMs so incoming leads answer quick qualifying questions before reaching sales reps.
                </p>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-[#A855F7]">check_circle</span>
                    Captures buyer timeline and project fit immediately
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-[#A855F7]">check_circle</span>
                    Filters low-intent inquiries before sales calls
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm text-[#A855F7]">check_circle</span>
                    Tags objections directly inside your shared lead inbox
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-xs border border-purple-100">
                <div className="flex items-center gap-3 mb-4 border-b border-slate-100 pb-3">
                  <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                    WA
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Lead Qualification Flow</p>
                    <p className="text-[11px] text-purple-600 font-medium">Illustrative chat preview</p>
                  </div>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-slate-100 rounded-2xl rounded-tl-xs text-slate-800 max-w-[90%]">
                    Hi! Roughly how much do you spend on Meta ads each month?
                  </div>
                  <div className="p-3 bg-purple-100 text-slate-900 rounded-2xl rounded-tr-xs ml-auto max-w-[85%] font-medium">
                    Around $15,000/month across 4 local campaigns.
                  </div>
                  <div className="p-3 bg-slate-100 rounded-2xl rounded-tl-xs text-slate-800 max-w-[90%]">
                    Got it—tagged as <strong className="text-emerald-700">Qualified Inquiry (High Fit)</strong> and routed to your account strategist.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. FREE AUDIT CHECKLIST & 3-STEP ONBOARDING                               */}
      {/* ========================================================================= */}
      <section className="py-20 sm:py-24 bg-[#FAF8FD] border-y border-purple-100/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#A855F7] block mb-3">
              Inside Your Free Audit
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
              What gets checked{" "}
              <span className="font-serif-accent italic font-normal text-[#A855F7]">
                in the first scan
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {AUDIT_CHECKLIST.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-purple-100 bg-white p-6 shadow-xs"
              >
                <span className="material-symbols-outlined text-2xl text-[#A855F7] mb-3">
                  {item.icon}
                </span>
                <h3 className="text-base font-bold text-slate-900 mb-1.5">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* 3-Step Flow */}
          <div className="rounded-3xl bg-white border border-purple-100 p-6 sm:p-10 shadow-xs">
            <div className="text-center mb-10">
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                How the free audit works
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {ONBOARDING_STEPS.map((s) => (
                <div key={s.step} className="space-y-2.5">
                  <span className="font-mono text-xs font-bold text-[#A855F7] bg-purple-50 border border-purple-100 px-2.5 py-1 rounded-full inline-block">
                    STEP {s.step}
                  </span>
                  <h4 className="text-lg font-bold text-slate-900">{s.title}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10. EXPLORE THE WORKSPACE (ILLUSTRATIVE PREVIEW)                          */}
      {/* ========================================================================= */}
      <section id="product" className="py-20 sm:py-24 bg-white border-b border-slate-100">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-2 rounded-full bg-purple-50 border border-purple-100 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-purple-700 mb-4">
              Illustrative Workspace Preview
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-900 mb-3">
              Explore the interface
            </h2>
            <p className="text-slate-600 text-sm md:text-base">
              Switch between campaign health, attribution views, content drafts, and active status monitoring.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {(
              [
                ["dashboard", "Overview Dashboard"],
                ["analytics", "Attribution Analytics"],
                ["writer", "AI Content Studio"],
                ["campaigns", "Active Campaigns"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setDashView(key)}
                className={cn(
                  "text-xs font-semibold px-4 py-2 rounded-full transition-all cursor-pointer",
                  dashView === key
                    ? "bg-[#A855F7] text-white shadow-md shadow-purple-500/20"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-purple-300"
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <ProductDashboard activeView={dashView} />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 11. THREE BENCHMARK NUMBERS                                               */}
      {/* ========================================================================= */}
      <section className="py-16 sm:py-20 bg-[#FAF8FD] border-b border-purple-100/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#A855F7] block mb-3">
              Account Benchmarks
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Three Meta benchmarks every buyer should watch
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BENCHMARK_NUMBERS.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl bg-white border border-purple-100 p-7 shadow-xs"
              >
                <p className="text-3xl sm:text-4xl font-extrabold font-mono text-[#A855F7] mb-2">
                  {item.value}
                </p>
                <h3 className="text-base font-bold text-slate-900 mb-2">{item.label}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 12. SOCIAL PROOF & VIDEO TESTIMONIALS                                     */}
      {/* ========================================================================= */}
      <section className="relative overflow-hidden bg-[#fafafa] py-20 sm:py-24 lg:py-28">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 md:mb-20">
            <div className="mb-6 inline-flex items-center gap-3 sm:gap-4">
              <span className="h-px w-8 sm:w-10 bg-[#0668E1]" />
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/70 shadow-sm">
                <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
                  <path
                    fill="#0668E1"
                    d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"
                  />
                </svg>
                <span className="text-[11px] font-black uppercase tracking-[0.22em] text-[#0668E1]">
                  Client Video Feedback
                </span>
              </div>
              <span className="h-px w-8 sm:w-10 bg-[#0668E1]" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold leading-[1.1] tracking-tight text-slate-900">
              Trusted by operators who want
              <br />
              <span className="font-serif-accent italic font-normal text-[#A855F7]">
                fewer surprises in Ads Manager.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <TestimonialCard
              image="/partners/manish-manna-ai.jpg"
              videoSrc="/videos/manish-manna-swastik-decor.mp4"
              quote="Growcin completely transformed our customer response system. Inquiries across our Instagram and Meta accounts get instant auto-replies and qualification. We save countless hours of manual work and can stay 100% focused on business growth. Highly recommended!"
              name="Manish Manna"
              title="Owner, Swastik Decor • Meta Verified Client"
            />
            <TestimonialCard
              image="/partners/vasu-patel-ai.jpg"
              videoSrc="/videos/vasu-patel-royal-crown.mp4"
              quote="Integrating Growcin with our Meta and Instagram handles was one of the best marketing decisions we've made. From AI auto-replies to complete campaign management, it runs smoothly and consistently delivers qualified leads while drastically cutting down manual effort."
              name="Vasu Patel"
              title="Founder, Royal Crown Laminates • Meta Campaign Client"
            />
          </div>

          <div className="border-t border-slate-200/70 pt-12 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-8">
              Connected across the channels your buyers actually use
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-14">
              {PLATFORMS.map((platform) => (
                <div
                  key={platform.name}
                  className="flex flex-col items-center gap-2.5 text-slate-500 hover:text-slate-900 transition-all duration-300 group cursor-default"
                >
                  <div className="w-8 h-8 flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                    {platform.logo}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-slate-400 group-hover:text-slate-800 transition-colors">
                    {platform.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 13. PRICING PREVIEW                                                       */}
      {/* ========================================================================= */}
      <section id="pricing" className="py-24 sm:py-28 bg-[#FAF8FD] border-t border-purple-100/60">
        <div className="container mx-auto max-w-5xl px-6 text-center">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#A855F7]/50" />
            <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#A855F7]">
              Straightforward Pricing
            </span>
            <span className="h-px w-8 bg-[#A855F7]/50" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-slate-900 mb-5">
            Free read-only audit.{" "}
            <span className="font-serif-accent italic font-normal text-[#A855F7]">
              Plans from $89/month.
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 mb-12">
            Start with zero-risk diagnostics. Upgrade only when you want ongoing alerts, opt-in CPA guardrails, or multi-account agency tooling.
          </p>

          <div className="grid gap-6 sm:grid-cols-3 text-left items-stretch">
            {/* Entry */}
            <div className="rounded-3xl border border-purple-100 bg-white p-7 shadow-xs flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A855F7]">Entry</p>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-50 border border-emerald-100 px-2 py-0.5 text-[9px] font-bold uppercase text-emerald-700">
                    Read-only
                  </span>
                </div>
                <p className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-mono">
                  $89<span className="ml-1 text-sm font-normal text-slate-500 font-sans">/month</span>
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  For a single brand needing daily waste and fatigue monitoring.
                </p>
                <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">ads_click</span>
                    <span className="font-semibold text-slate-900">1 Meta Ad Account</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">warning</span>
                    <span>CPA drift &amp; fatigue alerts</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">schedule</span>
                    <span>Off-hour spend analysis</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">person</span>
                    <span>1 Team seat</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center py-3 rounded-full border border-purple-200 text-purple-900 font-bold text-xs uppercase tracking-widest hover:bg-purple-50 transition-colors"
                >
                  Choose Entry
                </a>
              </div>
            </div>

            {/* Starter */}
            <div className="rounded-3xl border border-purple-100 bg-white p-7 shadow-xs flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A855F7]">Starter</p>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-purple-50 border border-purple-100 px-2 py-0.5 text-[9px] font-bold uppercase text-purple-700">
                    Opt-in pause
                  </span>
                </div>
                <p className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-mono">
                  $161<span className="ml-1 text-sm font-normal text-slate-500 font-sans">/month</span>
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  For small teams managing multiple campaigns with guardrails.
                </p>
                <ul className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">ads_click</span>
                    <span className="font-semibold text-slate-900">3 Meta Ad Accounts</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">pause_circle</span>
                    <span className="font-semibold text-purple-900">Opt-in CPA auto-pause</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">speed</span>
                    <span>Creative scores &amp; suggested fixes</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">group</span>
                    <span>2 Team seats</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center py-3 rounded-full border border-purple-200 text-purple-900 font-bold text-xs uppercase tracking-widest hover:bg-purple-50 transition-colors"
                >
                  Choose Starter
                </a>
              </div>
            </div>

            {/* Agency */}
            <div className="rounded-3xl border-2 border-[#A855F7] bg-gradient-to-b from-purple-50/70 via-white to-white p-7 shadow-xl shadow-purple-500/10 flex flex-col justify-between relative transition-all duration-300 hover:-translate-y-1">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[#A855F7] text-white text-[9px] font-extrabold uppercase tracking-widest shadow-md">
                Most Popular
              </div>
              <div>
                <div className="flex items-center justify-between gap-2 mt-1">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-700">Agency</p>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-purple-100 px-2 py-0.5 text-[9px] font-bold uppercase text-purple-800">
                    + WhatsApp
                  </span>
                </div>
                <p className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-mono">
                  $549<span className="ml-1 text-sm font-normal text-slate-500 font-sans">/month</span>
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  For agencies running multi-client accounts and lead qualification.
                </p>
                <ul className="mt-6 space-y-3 border-t border-purple-100 pt-5 text-xs sm:text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">ads_click</span>
                    <span className="font-semibold text-slate-900">15 Meta Ad Accounts</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">pause_circle</span>
                    <span className="font-semibold text-purple-900">Opt-in CPA guardrails</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">chat</span>
                    <span>1 WhatsApp number / account</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">smart_toy</span>
                    <span>3,000 AI chats / month</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-base text-[#A855F7]">hub</span>
                    <span>10 Team seats, CRM sync &amp; API</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full block text-center py-3 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-bold text-xs uppercase tracking-widest shadow-md transition-all hover:scale-[1.02]"
                >
                  Choose Agency
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/pricing/"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#A855F7] hover:text-purple-800 transition-colors"
            >
              <span>Compare all features &amp; Enterprise options</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 14. WHO BUILT THIS                                                        */}
      {/* ========================================================================= */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-3xl border border-purple-100 bg-[#FBF9FE] p-8 sm:p-10 shadow-xs">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
              <span
                aria-hidden="true"
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] text-xl font-bold text-white shadow-md"
              >
                GC
              </span>
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.28em] text-[#A855F7]">
                  Behind Growcin
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold leading-[1.15] tracking-tight text-slate-900">
                  Built by performance marketers tired of{" "}
                  <span className="font-serif-accent italic font-normal text-[#A855F7]">
                    manual firefighting
                  </span>
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
                  Managing active Meta budgets across real estate, D2C, and service brands taught us one painful pattern: problems rarely show up in a weekly summary until spend is already wasted. We built Growcin to watch the unglamorous daily signals—dead hours, rising CPL, creative fatigue, and slow lead follow-up—so teams spend their energy on strategy and offers instead of refreshing Ads Manager.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-700">
                  <Link
                    href="/about/"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-purple-100 hover:border-purple-300 transition-colors"
                  >
                    <span>Read our story</span>
                    <span className="material-symbols-outlined text-sm text-[#A855F7]">arrow_forward</span>
                  </Link>
                  <Link
                    href="/security/"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-purple-100 hover:border-purple-300 transition-colors"
                  >
                    <span>Security &amp; permissions</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 15. DIAGNOSTIC GUIDES (NO DEAD /blog/ LINKS)                              */}
      {/* ========================================================================= */}
      <section className="py-20 lg:py-24 bg-[#FAF8FD] border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[#A855F7]/50" />
              <span className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#A855F7]">
                Learn the System
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-slate-900">
              Explore how we diagnose{" "}
              <span className="font-serif-accent italic font-normal text-[#A855F7]">
                campaign waste
              </span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
              Go deeper into our monitoring methodology, sample diagnostic report, and guardrail rules.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {DIAGNOSTIC_GUIDES.map((guide) => (
              <Link
                key={guide.title}
                href={guide.href}
                className="group flex flex-col justify-between rounded-3xl border border-purple-100 bg-white p-7 sm:p-8 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-md"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#A855F7] bg-purple-50 px-2.5 py-1 rounded-full border border-purple-100">
                    {guide.tag}
                  </span>
                  <h3 className="mt-4 text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#A855F7] transition-colors leading-snug">
                    {guide.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {guide.desc}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-xs font-bold text-[#A855F7] group-hover:translate-x-1 transition-transform">
                  <span>{guide.cta}</span>
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 16. EXPANDED FAQS (9 QUESTIONS)                                           */}
      {/* ========================================================================= */}
      <section
        id="faq"
        className="relative py-20 lg:py-28 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:4rem_4rem]"
      >
        <div className="container mx-auto max-w-5xl px-4 sm:px-6">
          <div className="mb-14 sm:mb-16">
            <div className="mb-5 inline-flex items-center gap-2">
              <span className="h-px w-8 bg-purple-500" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-purple-600">
                Common Questions
              </span>
            </div>
            <h2 className="mb-4 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-slate-950">
              Frequently asked{" "}
              <span className="font-serif-accent italic font-normal text-[#A855F7]">
                questions
              </span>
            </h2>
            <p className="text-slate-600 text-base md:text-lg max-w-2xl leading-relaxed">
              Straight answers on permissions, read-only audits, automation rules, and pricing.
            </p>
          </div>

          <div className="rounded-[2.5rem] bg-white/95 backdrop-blur-xl border border-slate-100 p-5 sm:p-8 md:p-12 shadow-[0_20px_50px_-20px_rgba(168,85,247,0.08)]">
            <div className="grid md:grid-cols-2 gap-8 md:gap-10">
              {FAQS.map((faq, i) => (
                <div
                  key={faq.title}
                  className={cn(
                    "border-l-2 border-purple-300/80 pl-5 py-1 hover:border-[#A855F7] transition-colors",
                    i === FAQS.length - 1 && FAQS.length % 2 === 1 && "md:col-span-2"
                  )}
                >
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {faq.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{faq.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 17. REGIONAL PRESENCE                                                     */}
      {/* ========================================================================= */}
      <section id="cities" className="py-16 sm:py-20 bg-[#FAF8FD] border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-px w-6 bg-purple-400" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#A855F7]">
              Regional Presence
            </span>
            <span className="h-px w-6 bg-purple-400" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight mb-3">
            Supporting Performance Teams Across Gujarat &amp; India
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto mb-8">
            Helping D2C, B2B, and real estate advertisers spot wasted Meta spend early and qualify leads faster.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-4xl mx-auto">
            {["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Gandhinagar", "Bhavnagar", "Jamnagar"].map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-purple-100 text-xs font-semibold text-slate-700 shadow-xs hover:border-[#A855F7] hover:text-[#A855F7] transition-all cursor-default"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#A855F7]" />
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
