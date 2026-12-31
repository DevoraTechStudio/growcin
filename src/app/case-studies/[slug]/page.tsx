import type { Metadata } from "next"
import * as React from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/Button"

interface CaseStudyData {
  slug: string
  category: string
  client: string
  readTime: string
  title: string
  subtitle: string
  spend: string
  duration: string
  baseline: string
  stats: { label: string; value: string; accent?: string }[]
  sections: { title: string; body: string }[]
}

const CASE_STUDY_MAP: Record<string, CaseStudyData> = {
  "techcorp-tracking-disaster": {
    slug: "techcorp-tracking-disaster",
    category: "Real Estate • Tracking",
    client: "Northstar Homes",
    readTime: "3 min read",
    title: "Catching a broken lead event over a busy weekend",
    subtitle:
      "How anomaly monitoring spotted a sudden disconnect between landing-page clicks and recorded form leads before Monday morning.",
    spend: "$14,200 / mo",
    duration: "4-hour detection window",
    baseline: "28-day CPL $14.60 • ~19 leads/day",
    stats: [
      { label: "Time to Flag", value: "4 hrs" },
      { label: "Spend Protected", value: "$3,850", accent: "text-emerald-600" },
      { label: "Client Escalations", value: "0" },
    ],
    sections: [
      {
        title: "The situation",
        body: "After a Friday evening landing-page update, the thank-you event stopped firing on mobile browsers. Meta kept reporting healthy link clicks and strong spend velocity, masking the drop in real lead tracking.",
      },
      {
        title: "What Growcin detected",
        body: "Within four hours, Growcin flagged a sharp gap between steady outbound click volume and zero logged conversions—far outside the account's normal 28-day hourly pattern.",
      },
      {
        title: "Action taken",
        body: "The media buyer reviewed the brief, verified the broken event inside Events Manager, and temporarily held the affected ad set while engineering restored the tag.",
      },
      {
        title: "Outcome",
        body: "Tracking returned Saturday morning. Roughly $3,850 in projected weekend spend stayed protected from optimizing toward empty clicks, and the client never experienced a surprise Monday report.",
      },
    ],
  },
  "agencyx-efficiency": {
    slug: "agencyx-efficiency",
    category: "Agency • Multi-Account",
    client: "Apex Digital Collective",
    readTime: "3 min read",
    title: "Replacing 12 daily tab checks with one ranked queue",
    subtitle:
      "How a lean performance agency standardized morning checks across client accounts without hiring an extra reporting analyst.",
    spend: "$68,000 / mo combined",
    duration: "6-week rollout",
    baseline: "Manual Monday spreadsheets • 12 active accounts",
    stats: [
      { label: "Accounts Queued", value: "12" },
      { label: "Morning Triage", value: "−42%", accent: "text-purple-700" },
      { label: "Drift Warning", value: "Day 3" },
    ],
    sections: [
      {
        title: "The situation",
        body: "Every morning, buyers opened 12 Ads Manager accounts alphabetically—spending the same time checking healthy campaigns as accounts quietly sliding above target CPL.",
      },
      {
        title: "What Growcin changed",
        body: "All 12 accounts connected read-only into a single risk-ranked queue. Accounts showing consecutive CPL drift or rising frequency surfaced at the top automatically.",
      },
      {
        title: "Action taken",
        body: "Strategists shifted morning reviews to the top three flagged accounts first and reused Growcin's three-part decision briefs inside weekly client updates.",
      },
      {
        title: "Outcome",
        body: "Morning triage time dropped roughly 42% in the illustrative six-week period, and creeping cost increases were discussed proactively before clients asked.",
      },
    ],
  },
  "ecommerce-fatigue": {
    slug: "ecommerce-fatigue",
    category: "D2C • Creative Fatigue",
    client: "Bloom Skincare",
    readTime: "3 min read",
    title: "Spotting video fatigue and trimming dead overnight hours",
    subtitle:
      "How pairing frequency curves with hourly spend tables reclaimed wasted budget without increasing total ad spend.",
    spend: "$11,420 / 30 days",
    duration: "30-day diagnostic cycle",
    baseline: "Avg ROAS 1.94x • 68 recorded leads/orders",
    stats: [
      { label: "Overnight Cut", value: "$318/mo", accent: "text-emerald-600" },
      { label: "Peak Frequency", value: "3.6x" },
      { label: "Evening ROAS", value: "2.46x", accent: "text-purple-700" },
    ],
    sections: [
      {
        title: "The situation",
        body: "A flagship Reels campaign spent steadily each day, yet blended return dipped slowly across three weeks without obvious changes inside targeting settings.",
      },
      {
        title: "What Growcin detected",
        body: "The 30-day diagnostic surfaced two issues together: $318.40 spent between 1 AM and 5 AM with zero conversions, and frequency climbing to 3.6x as 3-second hook hold fell 27%.",
      },
      {
        title: "Action taken",
        body: "The team scheduled down unproductive overnight hours using lifetime pacing on one ad set and queued a fresh opening hook before rotating creative.",
      },
      {
        title: "Outcome",
        body: "Budget consolidated toward the proven 6 PM–11 PM buyer window (2.46x illustrative ROAS) while leaving the rest of the account undisturbed.",
      },
    ],
  },
  "b2b-whatsapp-intent": {
    slug: "b2b-whatsapp-intent",
    category: "Local Services • WhatsApp",
    client: "Kite Dental Group",
    readTime: "3 min read",
    title: "Filtering ad inquiries on WhatsApp before front-desk calls",
    subtitle:
      "How quick automated screening helped clinic staff prioritize ready-to-book patients over out-of-area price shoppers.",
    spend: "$6,900 / mo",
    duration: "45-day test",
    baseline: "Unfiltered lead forms • Next-day manual callbacks",
    stats: [
      { label: "Out-of-Area Filtered", value: "38%", accent: "text-purple-700" },
      { label: "Booked Visits", value: "+24%", accent: "text-emerald-600" },
      { label: "Manual Calls", value: "−31%" },
    ],
    sections: [
      {
        title: "The situation",
        body: "Lead volume looked cheap inside Meta Ads Manager, but receptionists spent hours calling people outside the service radius or unavailable for appointments.",
      },
      {
        title: "What Growcin added",
        body: "New Meta inquiries entered an automated WhatsApp screening flow asking treatment interest, preferred branch, and ideal appointment window before notifying staff.",
      },
      {
        title: "Action taken",
        body: "Qualified replies routed directly into the shared team inbox with intent tags attached, while out-of-area inquiries received a polite automated note.",
      },
      {
        title: "Outcome",
        body: "Front-desk teams spent nearly a third less time chasing unqualified numbers and focused follow-ups on ready-to-book consultations.",
      },
    ],
  },
}

const SLUGS = Object.keys(CASE_STUDY_MAP)

export async function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const data = CASE_STUDY_MAP[slug]
  if (!data) return { title: "Case Study" }
  return {
    title: `${data.client} — ${data.title}`,
    description: data.subtitle,
    alternates: {
      canonical: `https://www.growcin.com/case-studies/${slug}/`,
    },
  }
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const data = CASE_STUDY_MAP[slug]
  if (!data) notFound()

  return (
    <div className="flex flex-col w-full overflow-hidden">
      <section className="relative overflow-hidden pt-32 pb-12 bg-[linear-gradient(180deg,#FBF9FF_0%,#FFFFFF_80%,#FFFFFF_100%)]">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <Link
            href="/case-studies/"
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 transition-colors mb-8 font-medium"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_back</span>
            Back to walkthroughs
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#A855F7]">
              {data.category}
            </span>
            <span className="px-3 py-1 bg-purple-50 border border-purple-100 rounded-full text-xs font-medium text-purple-800">
              {data.readTime}
            </span>
            <span className="shrink-0 whitespace-nowrap px-3 py-1 bg-white border border-slate-200 rounded-full text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Illustrative Scenario
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-5 leading-[1.1]">
            {data.title}
          </h1>
          <p className="text-base sm:text-xl text-slate-600 leading-relaxed mb-6">
            {data.subtitle}
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-slate-500 pt-2 border-t border-slate-100">
            <span>Account: {data.client}</span>
            <span>Spend: {data.spend}</span>
            <span>Window: {data.duration}</span>
            <span>Baseline: {data.baseline}</span>
          </div>
        </div>
      </section>

      <section className="py-10 bg-white border-y border-slate-100">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {data.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-purple-100 bg-[#FAF8FD] p-6 text-center"
              >
                <div className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-1">
                  {stat.label}
                </div>
                <div className={`text-3xl font-extrabold font-mono text-slate-900 ${stat.accent ?? ""}`}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center mt-4 text-xs text-slate-400">
            Illustrative diagnostic walkthrough numbers — not guaranteed customer outcomes.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 sm:px-6 bg-[#FAF8FD]">
        <div className="container mx-auto max-w-3xl space-y-10">
          {data.sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-2xl font-bold text-slate-900 mb-3">{section.title}</h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{section.body}</p>
            </div>
          ))}

          <div className="pt-6 flex flex-wrap items-center gap-4">
            <Button size="lg" asChild>
              <a href="https://forms.gle/36tzEAi9VzfcBD9EA" target="_blank" rel="noopener noreferrer">
                Run Free Read-Only Audit
              </a>
            </Button>
            <Link href="/case-studies/" className="text-sm font-bold text-[#A855F7] hover:underline">
              Browse all walkthroughs &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
