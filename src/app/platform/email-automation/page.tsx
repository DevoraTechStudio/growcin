import type { Metadata } from "next"
import Link from "next/link"
import { EmailSequenceFlow } from "@/components/marketing/VisualIllustrations"

export const metadata: Metadata = {
  title: "Email Automation for Ad Leads",
  description:
    "Follow up with qualified Meta ad leads automatically using intent-triggered emails, weekly monitoring summaries, and CRM sync.",
  alternates: {
    canonical: "https://www.growcin.com/platform/email-automation/",
  },
}

const USE_CASES = [
  { title: "Instant Lead Confirmation", desc: "Send helpful next steps and booking links immediately after a Meta form or WhatsApp conversation." },
  { title: "Weekly Monitoring Summaries", desc: "Keep founders and agency clients informed with crisp risk rankings and recommended actions." },
  { title: "No-Show & Stalled Follow-Up", desc: "Re-engage prospects who paused mid-conversation without chasing threads manually." },
  { title: "CRM Pipeline Sync", desc: "Push intent tags and conversation summaries into HubSpot, Zoho, Salesforce, or webhooks." },
]

export default function EmailAutomationPage() {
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
          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-100 bg-white/80 px-3.5 py-1.5 shadow-sm mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-purple-900">
                  Lifecycle Follow-Up
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.08] mb-6">
                Email follow-up tied to{" "}
                <span className="font-serif-accent italic font-normal text-[#A855F7]">
                  real buyer intent
                </span>
              </h1>

              <p className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-slate-600 leading-relaxed mb-8">
                Connect ad-lead qualification directly to targeted email follow-ups, internal risk notifications, and clean CRM syncing.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a
                  href="https://forms.gle/36tzEAi9VzfcBD9EA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-full shadow-lg shadow-purple-500/25 transition-all hover:-translate-y-0.5"
                >
                  <span>Enable Email Flows</span>
                  <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_forward</span>
                </a>
                <Link
                  href="/pricing/"
                  className="px-6 py-4 rounded-full border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                >
                  View Plans
                </Link>
              </div>
            </div>

            <EmailSequenceFlow />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Key email automation capabilities
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">mark_email_read</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Intent-Triggered Drips</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Send tailored resources based on answers captured in WhatsApp, Instagram DMs, or website chat.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">notifications_active</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">Risk &amp; Weekly Digests</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Receive crisp email briefings whenever campaigns drift past target CPL or enter a fatigue warning zone.
              </p>
            </div>
            <div className="p-8 rounded-3xl bg-[#FAF8FD] border border-purple-100">
              <span className="material-symbols-outlined text-3xl text-[#A855F7] mb-4" aria-hidden="true">hub</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">CRM Sync &amp; Webhooks</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Keep sales pipelines up to date across HubSpot, Zoho, Salesforce, or custom webhook endpoints.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="py-20 bg-[#FAF8FD] border-t border-purple-100/60">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Practical workflows for ad teams</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {USE_CASES.map((u) => (
              <div key={u.title} className="p-7 rounded-3xl bg-white border border-purple-100/80">
                <h3 className="text-lg font-bold text-slate-900 mb-2">{u.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
